// English Reader — self-study English reading app.
// All data lives in localStorage; no backend. Dictionary lookups use
// the free api.dictionaryapi.dev API from the reader's own browser.

const LS = {
  books: 'er_books_v1',
  vocab: 'er_vocab_v1',
  defCache: 'er_defcache_v1',
  seeded: 'er_seeded_builtin_v1',
  translateCache: 'er_translate_cache_v1',
};

// ---------- storage helpers ----------
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    console.error('Failed to parse', key, e);
    return fallback;
  }
}
function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let books = loadJSON(LS.books, []);
let vocab = loadJSON(LS.vocab, []);
let defCache = loadJSON(LS.defCache, {});
let translateCache = loadJSON(LS.translateCache, {});

function saveBooks() { saveJSON(LS.books, books); }
function saveVocab() { saveJSON(LS.vocab, vocab); }
function saveDefCache() { saveJSON(LS.defCache, defCache); }
function saveTranslateCache() { saveJSON(LS.translateCache, translateCache); }

// Seed the built-in story library into `books` the first time it's seen,
// so the app has real content immediately without any upload/paste.
// Each builtin id is only ever seeded once (tracked in LS.seeded) so a
// user who deletes a builtin book won't have it silently reappear.
const seededIds = loadJSON(LS.seeded, []);
let seededChanged = false;
(typeof BUILTIN_BOOKS !== 'undefined' ? BUILTIN_BOOKS : []).forEach(b => {
  if (seededIds.includes(b.id)) return;
  books.push({
    id: b.id,
    title: b.title,
    blurb: b.blurb,
    paragraphs: splitParagraphs(b.text),
    progressIndex: 0,
    builtin: true,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  });
  seededIds.push(b.id);
  seededChanged = true;
});
if (seededChanged) {
  saveJSON(LS.seeded, seededIds);
  saveBooks();
}

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

// ---------- toast ----------
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
}

// ---------- view switching ----------
function switchView(name) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + name).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === name));
  if (name === 'library') renderLibrary();
  if (name === 'vocab') renderVocabList();
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

// ---------- text splitting ----------
function splitParagraphs(text) {
  const lines = text.split(/\r\n|\r|\n/);
  const paras = [];
  let current = [];
  for (const line of lines) {
    if (line.trim() === '') {
      if (current.length) { paras.push(current.join(' ').trim()); current = []; }
    } else {
      current.push(line.trim());
    }
  }
  if (current.length) paras.push(current.join(' ').trim());

  // Further split overly long paragraphs into ~500-char sentence groups
  // so difficulty badges stay meaningful and paragraphs stay scannable.
  const result = [];
  for (const p of paras) {
    if (p.length <= 600) { result.push(p); continue; }
    const sentences = p.match(/[^.!?]+[.!?]+(\s+|$)|[^.!?]+$/g) || [p];
    let chunk = '';
    for (const s of sentences) {
      if (chunk.length + s.length > 500 && chunk.length > 0) {
        result.push(chunk.trim());
        chunk = '';
      }
      chunk += s;
    }
    if (chunk.trim()) result.push(chunk.trim());
  }
  return result.filter(p => p.length > 0);
}

// ---------- difficulty scoring ----------
function analyzeParagraph(text) {
  const words = text.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || [];
  const total = words.length || 1;
  const uncommon = words.filter(w => !isCommonWord(w)).length;
  const uncommonRatio = uncommon / total;
  const sentenceCount = (text.match(/[.!?]+/g) || [text]).length || 1;
  const avgWordsPerSentence = total / sentenceCount;
  const score = uncommonRatio * 60 + Math.min(avgWordsPerSentence / 25, 1) * 40;
  let level = 'easy';
  if (score > 55) level = 'hard';
  else if (score > 28) level = 'medium';
  return { level, uncommonRatio, wordCount: total };
}

const LEVEL_LABEL = { easy: '쉬움', medium: '보통', hard: '어려움' };

function bookOverallLevel(book) {
  const counts = { easy: 0, medium: 0, hard: 0 };
  book.paragraphs.forEach(p => { counts[analyzeParagraph(p).level]++; });
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

// ---------- library rendering ----------
function renderBookCard(book) {
  const pct = book.paragraphs.length ? Math.round((book.progressIndex / book.paragraphs.length) * 100) : 0;
  const level = bookOverallLevel(book);
  const card = document.createElement('div');
  card.className = 'book-card';
  card.innerHTML = `
    <span class="paragraph-meta level-${level}" style="align-self:flex-start">${LEVEL_LABEL[level]}</span>
    <h3>${escapeHtml(book.title)}</h3>
    ${book.blurb ? `<div class="meta">${escapeHtml(book.blurb)}</div>` : ''}
    <div class="meta">${book.paragraphs.length}개 문단 · ${pct}% 읽음</div>
    <div class="book-progress-outer"><div class="book-progress-inner" style="width:${pct}%"></div></div>
    <div class="book-card-actions">
      <button class="btn btn-primary btn-open">${pct > 0 ? '이어서 읽기' : '읽기 시작'}</button>
      <button class="btn btn-ghost btn-restart">처음부터</button>
    </div>
  `;
  card.querySelector('.btn-open').addEventListener('click', () => openReader(book.id));
  card.querySelector('.btn-restart').addEventListener('click', () => {
    book.progressIndex = 0;
    saveBooks();
    openReader(book.id);
  });
  return card;
}

function renderLibrary() {
  const list = document.getElementById('book-list');
  const empty = document.getElementById('library-empty');
  list.innerHTML = '';
  if (books.length === 0) {
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  const builtin = books.filter(b => b.builtin).sort((a, b) => a.createdAt - b.createdAt);
  const custom = books.filter(b => !b.builtin).sort((a, b) => (b.updatedAt || b.createdAt) - (a.updatedAt || a.createdAt));

  if (builtin.length) {
    const h = document.createElement('h3');
    h.className = 'section-title';
    h.textContent = '추천 원서 (바로 읽기)';
    list.appendChild(h);
    const grid = document.createElement('div');
    grid.className = 'book-list-grid';
    builtin.forEach(book => grid.appendChild(renderBookCard(book)));
    list.appendChild(grid);
  }
  if (custom.length) {
    const h = document.createElement('h3');
    h.className = 'section-title';
    h.textContent = '내가 추가한 원서';
    list.appendChild(h);
    const grid = document.createElement('div');
    grid.className = 'book-list-grid';
    custom.forEach(book => grid.appendChild(renderBookCard(book)));
    list.appendChild(grid);
  }
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ---------- add book modal ----------
const addBookModal = document.getElementById('add-book-modal');
document.getElementById('btn-add-book').addEventListener('click', () => {
  document.getElementById('new-book-title').value = '';
  document.getElementById('new-book-text').value = '';
  document.getElementById('new-book-file').value = '';
  addBookModal.classList.remove('hidden');
});
document.getElementById('btn-cancel-add-book').addEventListener('click', () => addBookModal.classList.add('hidden'));
document.getElementById('new-book-file').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    document.getElementById('new-book-text').value = reader.result;
    if (!document.getElementById('new-book-title').value.trim()) {
      document.getElementById('new-book-title').value = file.name.replace(/\.txt$/i, '');
    }
  };
  reader.readAsText(file);
});
document.getElementById('btn-save-book').addEventListener('click', () => {
  const title = document.getElementById('new-book-title').value.trim();
  const text = document.getElementById('new-book-text').value;
  if (!title) { showToast('제목을 입력해주세요'); return; }
  if (!text.trim()) { showToast('텍스트를 입력하거나 파일을 업로드해주세요'); return; }
  const paragraphs = splitParagraphs(text);
  const book = {
    id: uid(),
    title,
    paragraphs,
    progressIndex: 0,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  books.push(book);
  saveBooks();
  addBookModal.classList.add('hidden');
  openReader(book.id);
});

// ---------- reader ----------
let currentBookId = null;
let paragraphOffsets = [];

function openReader(bookId) {
  const book = books.find(b => b.id === bookId);
  if (!book) return;
  currentBookId = bookId;
  document.getElementById('reader-title').textContent = book.title;
  const content = document.getElementById('reader-content');
  content.innerHTML = '';

  book.paragraphs.forEach((paraText, idx) => {
    const { level, wordCount } = analyzeParagraph(paraText);
    const p = document.createElement('div');
    p.className = 'paragraph';
    p.dataset.index = idx;

    const toolbar = document.createElement('div');
    toolbar.className = 'paragraph-toolbar';

    const badge = document.createElement('span');
    badge.className = 'paragraph-meta level-' + level;
    badge.textContent = `${LEVEL_LABEL[level]} · ${wordCount}단어`;
    toolbar.appendChild(badge);

    const speakBtn = document.createElement('button');
    speakBtn.className = 'icon-btn';
    speakBtn.title = '이 문단 듣기';
    speakBtn.textContent = '🔊';
    speakBtn.addEventListener('click', () => speak(paraText));
    toolbar.appendChild(speakBtn);

    const transBtn = document.createElement('button');
    transBtn.className = 'icon-btn';
    transBtn.title = '한국어 번역 보기';
    transBtn.textContent = '🇰🇷 번역';
    toolbar.appendChild(transBtn);

    p.appendChild(toolbar);

    const textEl = document.createElement('div');
    textEl.className = 'paragraph-text';
    textEl.appendChild(renderParagraphWords(paraText, book.id));
    p.appendChild(textEl);

    const transEl = document.createElement('div');
    transEl.className = 'translation-block hidden';
    p.appendChild(transEl);

    transBtn.addEventListener('click', async () => {
      if (!transEl.classList.contains('hidden')) {
        transEl.classList.add('hidden');
        return;
      }
      if (!transEl.dataset.loaded) {
        transEl.textContent = '번역 중...';
        transEl.classList.remove('hidden');
        const ko = await translateToKorean(paraText);
        transEl.textContent = ko || '번역을 가져오지 못했어요.';
        transEl.dataset.loaded = '1';
      } else {
        transEl.classList.remove('hidden');
      }
    });

    content.appendChild(p);
  });

  switchViewOnly('reader');
  updateReaderProgressBar(book);

  // compute offsets after layout, then restore scroll position
  requestAnimationFrame(() => {
    const paraEls = content.querySelectorAll('.paragraph');
    paragraphOffsets = Array.from(paraEls).map(el => el.offsetTop);
    if (book.progressIndex > 0 && paraEls[book.progressIndex]) {
      content.scrollTop = paragraphOffsets[book.progressIndex] - 20;
    }
  });
}

function renderParagraphWords(text, bookId) {
  const frag = document.createDocumentFragment();
  const re = /[A-Za-z]+(?:'[A-Za-z]+)?/g;
  let lastIndex = 0;
  let match;
  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIndex) {
      frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }
    const word = match[0];
    const span = document.createElement('span');
    span.className = 'word';
    const norm = word.toLowerCase();
    if (!isCommonWord(norm)) span.classList.add('uncommon');
    if (vocab.some(v => v.word === norm)) span.classList.add('saved');
    span.textContent = word;
    span.dataset.word = norm;
    span.addEventListener('click', (e) => onWordClick(e, norm, text, bookId));
    frag.appendChild(span);
    lastIndex = re.lastIndex;
  }
  if (lastIndex < text.length) frag.appendChild(document.createTextNode(text.slice(lastIndex)));
  return frag;
}

function switchViewOnly(name) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + name).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
}

function updateReaderProgressBar(book) {
  const pct = book.paragraphs.length ? Math.round((book.progressIndex / book.paragraphs.length) * 100) : 0;
  document.getElementById('reader-progress-bar').style.width = pct + '%';
}

document.getElementById('btn-back-to-library').addEventListener('click', () => {
  currentBookId = null;
  stopReadingAloud();
  switchView('library');
});

document.getElementById('btn-read-aloud').addEventListener('click', () => {
  if (readAloudActive) {
    stopReadingAloud();
    return;
  }
  const book = books.find(b => b.id === currentBookId);
  if (!book) return;
  readParagraphsAloud(book.progressIndex || 0);
});

document.getElementById('btn-delete-book').addEventListener('click', () => {
  if (!currentBookId) return;
  if (!confirm('이 원서를 삭제할까요? 저장된 단어는 유지됩니다.')) return;
  stopReadingAloud();
  books = books.filter(b => b.id !== currentBookId);
  saveBooks();
  currentBookId = null;
  switchView('library');
});

// track reading progress on scroll
document.getElementById('reader-content').addEventListener('scroll', debounce((e) => {
  if (!currentBookId || paragraphOffsets.length === 0) return;
  const book = books.find(b => b.id === currentBookId);
  if (!book) return;
  const scrollTop = e.target.scrollTop + 40;
  let idx = 0;
  for (let i = 0; i < paragraphOffsets.length; i++) {
    if (paragraphOffsets[i] <= scrollTop) idx = i; else break;
  }
  if (idx !== book.progressIndex) {
    book.progressIndex = idx;
    book.updatedAt = Date.now();
    saveBooks();
    updateReaderProgressBar(book);
  }
}, 300));

function debounce(fn, wait) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

// ---------- Korean translation (MyMemory API) ----------
const POS_KO = {
  noun: '명사', verb: '동사', adjective: '형용사', adverb: '부사',
  pronoun: '대명사', preposition: '전치사', conjunction: '접속사',
  interjection: '감탄사', determiner: '한정사', article: '관사',
  exclamation: '감탄사', phrase: '구', idiom: '숙어', numeral: '수사',
};

// MyMemory is a translation-memory lookup, not a dictionary: short,
// standalone function words (was, the, of...) often match an unrelated
// stored sentence and come back with a nonsense gloss (e.g. "was" -> "바람").
// These are exactly the words a beginner is most likely to click on out
// of curiosity, so give them a hand-written gloss instead of asking MyMemory.
const BASIC_WORD_KO = {
  am: '(be동사) ~이다', is: '(be동사) ~이다', are: '(be동사) ~이다',
  was: '(be동사의 과거형) ~이었다', were: '(be동사의 과거형) ~이었다',
  be: '(be동사 원형) ~이다', been: '(be동사의 과거분사) ~이었던', being: '(be동사의 진행형) ~이고 있는',
  the: '(정관사) 그, 저', a: '(부정관사) 하나의', an: '(부정관사) 하나의',
  to: '~로, ~에게 / ~하는 것', of: '~의', in: '~ 안에', on: '~ 위에', at: '~에서',
  for: '~을 위해', with: '~와 함께', from: '~로부터', by: '~에 의해', as: '~로서, ~처럼',
  and: '그리고', or: '또는', but: '그러나', so: '그래서', if: '만약', because: '왜냐하면',
  not: '~아니다', no: '아니오, 없는',
  do: '(do동사) 하다', does: '(do동사) 하다', did: '(do동사의 과거형) 했다',
  have: '가지다 / (완료형 조동사)', has: '가지다 / (완료형 조동사)', had: '가졌다 / (완료형 조동사 과거)',
  will: '~할 것이다', would: '~할 것이다(과거·공손)', shall: '~할 것이다', should: '~해야 한다',
  can: '~할 수 있다', could: '~할 수 있었다', may: '~일지도 모른다', might: '~일지도 모른다(약한 추측)', must: '~해야 한다',
  this: '이것', that: '저것, 그것', these: '이것들', those: '저것들, 그것들',
  i: '나', you: '당신, 너', he: '그', she: '그녀', it: '그것', we: '우리', they: '그들',
  him: '그를', her: '그녀를', them: '그들을', us: '우리를', me: '나를',
  his: '그의', its: '그것의', their: '그들의', our: '우리의', your: '당신의', my: '나의',
};

function glossWord(word) {
  const hit = BASIC_WORD_KO[word.toLowerCase()];
  if (hit) return Promise.resolve(hit);
  return translateToKorean(word);
}

function translateChunk(text) {
  const key = 'w:' + text;
  if (translateCache[key]) return Promise.resolve(translateCache[key]);
  return fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|ko`)
    .then(res => res.json())
    .then(data => {
      const translated = data?.responseData?.translatedText || '';
      translateCache[key] = translated;
      saveTranslateCache();
      return translated;
    })
    .catch(() => '');
}

// MyMemory's free tier caps requests at ~500 chars, so long paragraphs
// are translated in sentence-sized pieces and stitched back together.
async function translateToKorean(text) {
  if (text.length <= 480) return translateChunk(text);
  const sentences = text.match(/[^.!?]+[.!?]+(\s+|$)|[^.!?]+$/g) || [text];
  const parts = [];
  for (const s of sentences) {
    const part = await translateChunk(s.trim());
    if (part) parts.push(part);
  }
  return parts.join(' ');
}

// ---------- text-to-speech ----------
const canSpeak = 'speechSynthesis' in window;

function speak(text, rate) {
  if (!canSpeak) { showToast('이 브라우저는 음성 읽기를 지원하지 않아요'); return; }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-US';
  utter.rate = rate || 0.9;
  window.speechSynthesis.speak(utter);
}

function stopSpeaking() {
  if (canSpeak) window.speechSynthesis.cancel();
}

let readAloudActive = false;
function readParagraphsAloud(startIndex) {
  if (!canSpeak) { showToast('이 브라우저는 음성 읽기를 지원하지 않아요'); return; }
  const content = document.getElementById('reader-content');
  const paraEls = content.querySelectorAll('.paragraph');
  readAloudActive = true;
  updatePlayAllButton();

  const speakFrom = (i) => {
    if (!readAloudActive || i >= paraEls.length) {
      readAloudActive = false;
      updatePlayAllButton();
      return;
    }
    const textEl = paraEls[i].querySelector('.paragraph-text');
    const utter = new SpeechSynthesisUtterance(textEl ? textEl.textContent : '');
    utter.lang = 'en-US';
    utter.rate = 0.9;
    utter.onend = () => { if (readAloudActive) speakFrom(i + 1); };
    utter.onerror = () => { readAloudActive = false; updatePlayAllButton(); };
    window.speechSynthesis.speak(utter);
  };
  speakFrom(startIndex);
}

function stopReadingAloud() {
  readAloudActive = false;
  stopSpeaking();
  updatePlayAllButton();
}

function updatePlayAllButton() {
  const btn = document.getElementById('btn-read-aloud');
  if (!btn) return;
  btn.textContent = readAloudActive ? '⏸ 듣기 정지' : '🔊 전체 듣기';
}

// ---------- word popover + dictionary lookup ----------
const popover = document.getElementById('word-popover');
document.getElementById('popover-close').addEventListener('click', () => popover.classList.add('hidden'));
document.addEventListener('click', (e) => {
  if (!popover.classList.contains('hidden') && !popover.contains(e.target) && !e.target.classList.contains('word')) {
    popover.classList.add('hidden');
  }
});

async function onWordClick(e, word, contextText, bookId) {
  e.stopPropagation();
  const rect = e.target.getBoundingClientRect();
  popover.classList.remove('hidden');
  positionPopover(rect);
  const body = document.getElementById('popover-body');
  body.innerHTML = `<div class="popover-word">${escapeHtml(word)}</div><div class="popover-loading">뜻을 찾는 중...</div>`;

  const entry = await fetchDefinition(word);
  renderPopoverBody(word, entry, contextText, bookId);
}

function positionPopover(rect) {
  const margin = 10;
  let top = rect.bottom + margin;
  let left = rect.left;
  const maxLeft = window.innerWidth - 340;
  if (left > maxLeft) left = Math.max(10, maxLeft);
  if (top > window.innerHeight - 200) top = Math.max(10, rect.top - 210);
  popover.style.top = top + 'px';
  popover.style.left = left + 'px';
}

// Common contractions never appear in a dictionary API on their own,
// so they get a direct answer instead of a wasted lookup + "not found".
const CONTRACTIONS = {
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
  "isn't": 'is not', "wasn't": 'was not', "aren't": 'are not', "weren't": 'were not',
  "can't": 'cannot', "couldn't": 'could not', "won't": 'will not', "wouldn't": 'would not',
  "shouldn't": 'should not', "mustn't": 'must not', "hasn't": 'has not', "haven't": 'have not',
  "hadn't": 'had not', "it's": 'it is', "that's": 'that is', "there's": 'there is',
  "here's": 'here is', "what's": 'what is', "let's": 'let us',
  "i'm": 'I am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is', "she's": 'she is',
  "i've": 'I have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
  "i'll": 'I will', "you'll": 'you will', "we'll": 'we will', "they'll": 'they will', "he'll": 'he will', "she'll": 'she will',
  "i'd": 'I would', "you'd": 'you would', "we'd": 'we would', "they'd": 'they would', "he'd": 'he would', "she'd": 'she would',
};

// Names and titles from the built-in stories, plus common titles — these
// are expected to have no dictionary entry, so we say so plainly instead
// of showing a generic "not found".
const PROPER_NOUNS = new Set([
  'mina', 'jun', 'yuna', 'sora', 'emma', 'daniel', 'bolt', 'kim', 'lee', 'park', 'mr', 'mrs',
]);

// Guesses at the base (dictionary) form of an inflected word, tried in
// order when the exact word isn't found — e.g. "walked" -> "walk",
// "cried" -> "cry", "running" -> "run".
function stemGuesses(word) {
  const guesses = [];
  if (word.endsWith("'s") && word.length > 3) guesses.push(word.slice(0, -2));
  if (/(.)\1ed$/.test(word)) guesses.push(word.slice(0, -3));
  if (word.endsWith('ied') && word.length > 4) guesses.push(word.slice(0, -3) + 'y');
  if (word.endsWith('ed') && word.length > 3) {
    guesses.push(word.slice(0, -2));
    guesses.push(word.slice(0, -1));
  }
  if (/(.)\1ing$/.test(word)) guesses.push(word.slice(0, -4));
  if (word.endsWith('ing') && word.length > 5) {
    guesses.push(word.slice(0, -3));
    guesses.push(word.slice(0, -3) + 'e');
  }
  if (word.endsWith('ies') && word.length > 4) guesses.push(word.slice(0, -3) + 'y');
  if (word.endsWith('es') && word.length > 3) guesses.push(word.slice(0, -2));
  if (word.endsWith('s') && word.length > 3) guesses.push(word.slice(0, -1));
  return [...new Set(guesses)];
}

// Tries the dictionary API for exactly one word. Distinguishes a real
// "this word doesn't exist" (404) from a transient failure (offline,
// timeout, rate limit) so only genuine misses get cached forever.
async function fetchDefinitionRaw(word) {
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
    if (res.status === 404) return { ok: false, notFound: true };
    if (!res.ok) return { ok: false, transient: true };
    const data = await res.json();
    const first = data[0];
    const phonetic = first.phonetic || (first.phonetics || []).find(p => p.text)?.text || '';
    const meanings = (first.meanings || []).slice(0, 2).map(m => ({
      partOfSpeech: m.partOfSpeech,
      definitions: (m.definitions || []).slice(0, 2).map(d => ({ definition: d.definition, example: d.example })),
    }));
    return { ok: true, entry: { found: true, phonetic, meanings } };
  } catch (err) {
    return { ok: false, transient: true };
  }
}

async function fetchDefinition(word) {
  if (defCache[word]) return defCache[word];

  if (CONTRACTIONS[word]) {
    const entry = { found: true, phonetic: '', meanings: [{ partOfSpeech: 'contraction', definitions: [{ definition: `줄임말: "${CONTRACTIONS[word]}"` }] }] };
    defCache[word] = entry;
    saveDefCache();
    return entry;
  }
  if (PROPER_NOUNS.has(word)) {
    const entry = { found: false, isProperNoun: true };
    defCache[word] = entry;
    saveDefCache();
    return entry;
  }

  const direct = await fetchDefinitionRaw(word);
  if (direct.ok) {
    defCache[word] = direct.entry;
    saveDefCache();
    return direct.entry;
  }
  if (direct.transient) {
    return { found: false, transient: true }; // not cached — retry next click
  }

  for (const guess of stemGuesses(word)) {
    const r = await fetchDefinitionRaw(guess);
    if (r.ok) {
      const entry = { ...r.entry, baseForm: guess };
      defCache[word] = entry;
      saveDefCache();
      return entry;
    }
  }

  const entry = { found: false };
  defCache[word] = entry;
  saveDefCache();
  return entry;
}

async function renderPopoverBody(word, entry, contextText, bookId) {
  const body = document.getElementById('popover-body');
  let html = `<div class="popover-word">${escapeHtml(word)} <button id="popover-speak-btn" class="icon-btn" title="발음 듣기">🔊</button></div>`;

  if (entry.isProperNoun) {
    html += `<div class="popover-loading">이 단어는 이야기 속 이름(고유명사)이라 사전에는 없어요.</div>`;
    const alreadySaved = vocab.some(v => v.word === word && v.bookId === bookId);
    html += `<div class="popover-actions">
      <button id="popover-add-btn" class="btn btn-primary" ${alreadySaved ? 'disabled' : ''}>${alreadySaved ? '단어장에 있음' : '단어장에 추가'}</button>
    </div>`;
    body.innerHTML = html;
    document.getElementById('popover-speak-btn').addEventListener('click', () => speak(word, 0.8));
    wireAddButton(word, entry, contextText, bookId, alreadySaved);
    return;
  }

  // A Korean gloss doesn't depend on the English dictionary API — show
  // it even when that lookup is down or timed out (entry.transient),
  // instead of hiding the one piece of info we can still provide.
  if (entry.found && entry.phonetic) html += `<div class="popover-phonetic">${escapeHtml(entry.phonetic)}</div>`;
  if (entry.baseForm) html += `<div class="popover-phonetic">‘${escapeHtml(word)}’의 기본형 ‘${escapeHtml(entry.baseForm)}’ 결과예요</div>`;
  html += `<div class="popover-korean" id="popover-korean">뜻(한국어) 불러오는 중...</div>`;
  if (entry.transient) {
    html += `<div class="popover-loading">영어 사전에 잠깐 연결하지 못했어요. 단어를 다시 눌러주세요.</div>`;
  } else if (entry.found) {
    entry.meanings.forEach(m => {
      html += `<div class="popover-pos">${escapeHtml(POS_KO[m.partOfSpeech] || m.partOfSpeech)}</div>`;
      m.definitions.forEach(d => {
        html += `<div class="popover-def">${escapeHtml(d.definition)}</div>`;
        if (d.example) html += `<div class="popover-example">e.g. ${escapeHtml(d.example)}</div>`;
      });
    });
  } else {
    html += `<div class="popover-loading">영어 사전에서 뜻을 찾지 못했어요.</div>`;
  }
  const alreadySaved = vocab.some(v => v.word === word && v.bookId === bookId);
  html += `<div class="popover-actions">
    <button id="popover-add-btn" class="btn btn-primary" ${alreadySaved ? 'disabled' : ''}>${alreadySaved ? '단어장에 있음' : '단어장에 추가'}</button>
  </div>`;
  body.innerHTML = html;

  document.getElementById('popover-speak-btn').addEventListener('click', () => speak(word, 0.8));
  wireAddButton(word, entry, contextText, bookId, alreadySaved);

  const koEl = document.getElementById('popover-korean');
  const koWord = await glossWord(word);
  koEl.textContent = koWord ? `뜻: ${koWord}` : '한국어 뜻을 가져오지 못했어요.';
}

function wireAddButton(word, entry, contextText, bookId, alreadySaved) {
  const addBtn = document.getElementById('popover-add-btn');
  if (addBtn && !alreadySaved) {
    addBtn.addEventListener('click', () => {
      addToVocab(word, entry, contextText, bookId);
      addBtn.disabled = true;
      addBtn.textContent = '단어장에 있음';
      document.querySelectorAll(`.word[data-word="${cssEscape(word)}"]`).forEach(el => el.classList.add('saved'));
    });
  }
}

function cssEscape(s) {
  return s.replace(/["\\]/g, '\\$&');
}

async function addToVocab(word, entry, contextText, bookId) {
  const book = books.find(b => b.id === bookId);
  const definition = entry.found && entry.meanings[0]?.definitions[0]?.definition
    ? entry.meanings[0].definitions[0].definition
    : '(뜻 없음)';
  const koDefinition = await glossWord(word);
  vocab.push({
    id: uid(),
    word,
    definition,
    koDefinition: koDefinition || '',
    context: contextText.slice(0, 200),
    bookId,
    bookTitle: book ? book.title : '',
    mastered: false,
    addedAt: Date.now(),
  });
  saveVocab();
  showToast(`"${word}" 단어장에 추가했어요`);
  if (document.getElementById('view-vocab').classList.contains('active')) renderVocabList();
}

// ---------- vocab view ----------
function renderVocabList() {
  const list = document.getElementById('vocab-list');
  const empty = document.getElementById('vocab-empty');
  const search = document.getElementById('vocab-search').value.trim().toLowerCase();
  const showMastered = document.getElementById('vocab-show-mastered').checked;

  let items = vocab.filter(v => (showMastered || !v.mastered) && v.word.includes(search));
  items = items.slice().sort((a, b) => b.addedAt - a.addedAt);

  list.innerHTML = '';
  if (items.length === 0) {
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');
  items.forEach(v => {
    const row = document.createElement('div');
    row.className = 'vocab-item' + (v.mastered ? ' mastered' : '');
    row.innerHTML = `
      <span class="vw-word">${escapeHtml(v.word)}</span>
      <span class="vw-def">${escapeHtml(v.koDefinition || v.definition)}</span>
      <span class="vw-source">${escapeHtml(v.bookTitle || '')}</span>
      <button class="icon-btn btn-speak-vocab" title="발음 듣기">🔊</button>
      <button class="btn-toggle-mastered" title="${v.mastered ? '외운 단어 해제' : '외운 단어로 표시'}">${v.mastered ? '↺' : '✓'}</button>
      <button class="btn-delete-vocab" title="삭제">🗑</button>
    `;
    row.querySelector('.btn-speak-vocab').addEventListener('click', () => speak(v.word, 0.8));
    row.querySelector('.btn-toggle-mastered').addEventListener('click', () => {
      v.mastered = !v.mastered;
      saveVocab();
      renderVocabList();
    });
    row.querySelector('.btn-delete-vocab').addEventListener('click', () => {
      vocab = vocab.filter(x => x.id !== v.id);
      saveVocab();
      renderVocabList();
    });
    list.appendChild(row);
  });
}
document.getElementById('vocab-search').addEventListener('input', renderVocabList);
document.getElementById('vocab-show-mastered').addEventListener('change', renderVocabList);

// ---------- flashcards ----------
const flashcardModal = document.getElementById('flashcard-modal');
let flashDeck = [];
let flashIndex = 0;

document.getElementById('btn-start-flashcards').addEventListener('click', () => {
  flashDeck = shuffle(vocab.filter(v => !v.mastered));
  if (flashDeck.length === 0) { showToast('학습할 단어가 없어요'); return; }
  flashIndex = 0;
  flashcardModal.classList.remove('hidden');
  renderFlashcard();
});
document.getElementById('btn-close-flashcards').addEventListener('click', () => {
  flashcardModal.classList.add('hidden');
  renderVocabList();
});

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function renderFlashcard() {
  const card = document.getElementById('flashcard');
  card.classList.remove('flipped');
  if (flashIndex >= flashDeck.length) {
    document.getElementById('flashcard-progress').textContent = '완료!';
    document.getElementById('flashcard-word').textContent = '🎉';
    document.getElementById('flashcard-def').textContent = '오늘 학습을 마쳤어요';
    document.getElementById('flashcard-source').textContent = '';
    return;
  }
  const v = flashDeck[flashIndex];
  document.getElementById('flashcard-progress').textContent = `${flashIndex + 1} / ${flashDeck.length}`;
  document.getElementById('flashcard-word').textContent = v.word;
  document.getElementById('flashcard-def').textContent = v.koDefinition || v.definition;
  document.getElementById('flashcard-source').textContent = v.bookTitle ? `출처: ${v.bookTitle}` : '';
  speak(v.word, 0.8);
}

document.getElementById('flashcard').addEventListener('click', () => {
  document.getElementById('flashcard').classList.toggle('flipped');
});

document.getElementById('btn-card-know').addEventListener('click', () => {
  const v = flashDeck[flashIndex];
  if (v) { v.mastered = true; saveVocab(); }
  flashIndex++;
  renderFlashcard();
});
document.getElementById('btn-card-again').addEventListener('click', () => {
  flashIndex++;
  renderFlashcard();
});

// ---------- in-app browser warning ----------
// KakaoTalk's built-in browser (and similar in-app browsers) often
// blocks fetch() calls to third-party APIs, breaking the dictionary
// and translation features even though the rest of the app works fine.
// KakaoTalk's WebView includes "KAKAOTALK" in its user agent, and
// supports a special URL scheme to hand the current page off to the
// device's real default browser.
(function checkInAppBrowser() {
  const ua = navigator.userAgent || '';
  if (!/KAKAOTALK/i.test(ua)) return;
  const banner = document.getElementById('inapp-browser-banner');
  const link = document.getElementById('btn-open-external');
  link.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(location.href);
  banner.classList.remove('hidden');
})();

// ---------- init ----------
renderLibrary();

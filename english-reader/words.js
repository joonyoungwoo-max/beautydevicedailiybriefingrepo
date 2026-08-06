// COMMON_WORDS: a heuristic list of ~700 high-frequency English words
// (function words + everyday vocabulary). Used only to flag words that
// are LIKELY unfamiliar to an intermediate learner while reading —
// not a dictionary, not exhaustive.
const COMMON_WORDS = new Set(`
i you he she it we they me him her us them my your his its our their
mine yours hers ours theirs myself yourself himself herself itself
ourselves yourselves themselves this that these those who whom whose
which what
a an the some any no every each all both few many much more most
other another such
and or but if then because so although though while when where as
until unless since whether nor yet
in on at by for with about against between into through during
before after above below to from up down over under again further
out off once here there why how not only own same than too very
am is are was were be been being have has had do does did will
would shall should may might must can could
go went gone going come came coming get got getting give gave given
take took taken make made making see saw seen look looked looking
want wanted use used find found tell told ask asked work worked
seem seemed feel felt try tried leave left call called need needed
become became put keep kept let begin began help helped talk talked
turn turned start started show showed hear heard play played run
ran move moved live lived believe believed bring brought happen
happened write wrote writing provide sit sat stand stood lose lost
pay paid meet met include included continue continued set learn
learned change changed lead led understand understood watch watched
follow followed stop stopped create created speak spoke read
reading grow grew open opened walk walked win won offer offered
remember remembered love loved consider considered appear appeared
buy bought wait waited serve served die died send sent expect
expected build built stay stayed fall fell cut reach reached kill
killed remain remained suggest suggested raise raised pass passed
sell sold require required report reported decide decided pull
pulled return returned explain explained hope hoped develop
developed carry carried break broke breaking receive received agree
agreed support supported hit produce produced eat ate cover covered
catch caught draw drew choose chose ready close far real best better
worse worst nothing something anything everything someone anyone
everyone nobody somebody anybody everybody
time year people way day man thing woman life child world school
state family student group country problem hand part place case
week company system program question work government number night
point home water room mother area money story fact month lot right
study book eye job word business issue side kind head house service
friend father power hour game line end member law car city community
name president team minute idea body information back parent face
others level office door health person art war history party result
change morning reason research girl guy moment air teacher force
education
good new first last long great little own other old right big high
different small large next early young important few public bad
same able sure clear free full easy hard nice happy sad angry
afraid tired hungry thirsty strong weak rich poor beautiful ugly
simple difficult heavy light warm cold hot cool wet dry clean dirty
quiet loud fast slow safe dangerous true false real fake normal
special usual common rare
up so out just now how then more also here well only very even back
there down still around too much before never really most actually
always sometimes often maybe perhaps probably certainly finally
suddenly quickly slowly carefully easily
one two three four five six seven eight nine ten eleven twelve
twenty thirty forty fifty hundred thousand million first second
third
today yesterday tomorrow morning afternoon evening night week month
year hour minute second
mother father sister brother son daughter parent child friend baby
man woman boy girl people person family
red blue green yellow black white brown gray orange pink
head hand arm leg foot eye ear nose mouth hair face body heart mind
house home room door window table chair bed kitchen garden street
road city town country world
eat drink sleep wake walk run jump sit stand talk speak listen hear
see look watch read write draw play sing dance smile laugh cry
water food bread milk fruit meat rice fish tea coffee
dog cat bird fish horse cow sheep
sun moon star sky cloud rain snow wind fire earth
book pen paper phone computer table chair door window car bus train
plane boat bag money
happy sad angry scared surprised excited bored tired
yes no maybe please thank sorry hello goodbye
`.trim().split(/\s+/));

function isCommonWord(word) {
  return COMMON_WORDS.has(word.toLowerCase());
}

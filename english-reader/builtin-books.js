// BUILTIN_BOOKS: a starter library of short, original easy-English
// stories so the app has real content to read out of the box —
// no upload or pasting required. Written for beginner ESL readers:
// short sentences, common vocabulary, familiar story shapes.
//
// These are original retellings inspired by traditional fable premises
// (public-domain story ideas), not copies of any specific copyrighted
// text or translation.
const BUILTIN_BOOKS = [
  {
    id: 'builtin-tortoise-hare',
    title: 'The Tortoise and the Hare',
    blurb: '느려도 꾸준히 하면 이긴다는 유명한 이솝 우화 (쉬운 영어 각색)',
    text: `Once upon a time, a hare lived in a green forest. The hare was very fast. He loved to run, and he loved to tell everyone how fast he was.

One day, a slow tortoise walked by. "You are so slow," said the hare, and he laughed. "I can run faster than anyone in this forest!"

"Maybe," said the tortoise calmly. "Would you like to race me and find out?"

All the animals in the forest heard about the race. On the day of the race, a fox stood at the starting line. "Ready, set, go!" he shouted.

The hare ran very fast. In just a few minutes, he was far ahead of the tortoise. He looked back and could not see the tortoise at all.

"I have so much time," the hare thought. "I will rest under this tree for a while." He lay down under a big tree and closed his eyes. Soon, he was fast asleep.

The tortoise did not stop. He walked slowly, but he did not rest. Step by step, he moved closer to the finish line.

Hours later, the hare woke up. The sun was low in the sky. He jumped up and ran as fast as he could. But when he reached the finish line, the tortoise was already there.

All the animals cheered for the tortoise. The hare felt very surprised and a little embarrassed.

"Slow and steady wins the race," said the tortoise with a smile.

From that day on, the hare never made fun of anyone again.`,
  },
  {
    id: 'builtin-boy-who-cried-wolf',
    title: 'The Boy Who Cried Wolf',
    blurb: '거짓말을 반복하면 아무도 믿어주지 않는다는 교훈을 담은 이야기 (쉬운 영어 각색)',
    text: `A young shepherd boy watched sheep on a hill near his village. Every day, he sat alone with the sheep. It was a quiet job, and the boy often felt bored.

One afternoon, the boy had an idea. He ran down the hill and shouted, "Wolf! Wolf! A wolf is attacking the sheep!"

The villagers heard him and ran up the hill with sticks and tools. But when they arrived, there was no wolf. The sheep were calm and safe.

"There is no wolf here," said an old farmer. The boy just laughed. "I fooled you!" he said. "That was funny."

A few days later, the boy played the same trick again. "Wolf! Wolf!" he cried. Once again, the villagers ran up the hill, and once again, they found no wolf. This time, they were angry.

"Do not lie to us again," they warned him, and they walked back to the village.

Then, one evening, a real wolf came out of the forest. It moved quietly toward the sheep. The boy was afraid. He ran toward the village, shouting, "Wolf! Wolf! Please, help me! This time it is real!"

But nobody came. The villagers had heard him lie twice before, so they did not believe him now. They stayed in their houses.

The wolf scared the sheep away, and the boy learned a hard lesson: when you tell a lie again and again, people stop believing you, even when you finally tell the truth.`,
  },
  {
    id: 'builtin-ant-and-grasshopper',
    title: 'The Ant and the Grasshopper',
    blurb: '여름에 미리 준비하는 개미와 놀기만 한 배짱이 이야기 (쉬운 영어 각색)',
    text: `In a sunny field, an ant worked hard all summer. Every day, she carried food back to her home under the ground. She collected seeds, small pieces of grain, and bits of leaves.

Nearby, a grasshopper spent his days playing music and singing songs. He watched the ant walk back and forth with heavy loads.

"Why do you work so hard?" the grasshopper asked. "The sun is warm, the flowers are pretty. Come and sing with me instead!"

"I am storing food for the winter," the ant answered. "Winter will come, and there will be no food in the fields."

The grasshopper laughed. "Winter is far away," he said. "Let's enjoy today." He went back to his music, and the ant went back to her work.

Weeks passed. The weather grew colder. Leaves fell from the trees, and the flowers disappeared. Soon, snow covered the field.

The grasshopper had no food and no warm place to stay. Hungry and cold, he remembered the ant's home under the ground.

He walked slowly to the ant's door and knocked. "Please," he said, "can you share some food with me?"

The ant opened her door. Inside, her home was warm, and there was plenty of food for the winter.

"I worked all summer so that I would be ready for days like this," the ant said kindly. She shared some food with the grasshopper and let him rest by the fire.

From then on, the grasshopper understood: it is wise to prepare today for what tomorrow may bring.`,
  },
  {
    id: 'builtin-fox-and-grapes',
    title: 'The Fox and the Grapes',
    blurb: '갖지 못하는 것을 하찮게 여기는 마음을 그린 짧은 이야기 (쉬운 영어 각색)',
    text: `One hot afternoon, a hungry fox walked through a quiet vineyard. Rows of green vines grew along wooden fences, heavy with fruit.

High above him, a bunch of purple grapes hung from a tall vine. The grapes looked sweet and juicy, and the fox's mouth began to water.

"Those grapes look delicious," he said to himself. "I must have them."

He jumped as high as he could, but his paws could not reach the grapes. He backed up, ran forward, and jumped again. Still, the grapes stayed just out of reach.

The fox tried again and again. He jumped from different angles. He even tried climbing the fence, but nothing worked. The grapes were simply too high.

Finally, tired and out of breath, the fox stopped trying. He looked up at the grapes one last time and then turned to walk away.

"Those grapes are probably sour anyway," he said, holding his head high. "I did not want them at all."

And with that, the fox walked back into the forest, pretending that he never wanted the grapes in the first place.`,
  },
  {
    id: 'builtin-lion-and-mouse',
    title: 'The Lion and the Mouse',
    blurb: '작은 존재도 큰 도움을 줄 수 있다는 우화 (쉬운 영어 각색)',
    text: `A big lion was sleeping under a tree when a small mouse ran across his paw. The lion woke up quickly and caught the mouse with one huge paw.

"Please, let me go," the mouse squeaked. "I did not mean to wake you. If you let me live, I promise I will help you one day."

The lion laughed loudly. "You? Help me? You are far too small to help a lion like me." Still, the lion felt a little amused, so he opened his paw and let the mouse run free.

"Thank you," said the mouse. "I will not forget this."

Some time later, hunters set a large net in the forest to catch a lion. That same lion walked into the trap without noticing it. The net closed around him, and no matter how hard he pulled, he could not break free. He roared loudly for help.

The little mouse heard the lion's roar from far away. He remembered the lion's kindness and ran quickly to find him.

When the mouse saw the lion trapped in the net, he began to chew through the ropes with his sharp little teeth. He worked quickly, cutting one rope after another.

Finally, the last rope broke, and the lion stood up, free again.

"You saved my life," the lion said, surprised. "I was wrong. Even someone very small can do something very important."

The mouse smiled. "Sometimes," he said, "the smallest friend can make the biggest difference."`,
  },
  {
    id: 'builtin-north-wind-and-sun',
    title: 'The North Wind and the Sun',
    blurb: '힘보다 따뜻함이 더 강할 수 있다는 짧은 우화 (쉬운 영어 각색)',
    text: `The North Wind and the Sun once had an argument about who was stronger. They argued for a long time, and neither one wanted to agree with the other.

Just then, a traveler walked along the road below, wearing a warm coat.

"Let's have a contest," said the Sun. "Whoever can make that man take off his coat is the stronger one."

"Agreed," said the North Wind. "Watch this."

The North Wind took a deep breath and blew as hard as he could. Cold air rushed down the road, shaking the trees and blowing dust into the sky.

But the traveler only felt colder. He pulled his coat tighter around his body and held it closed with both hands. The harder the wind blew, the tighter he held his coat.

After a while, the North Wind grew tired and stopped. "It's your turn," he said to the Sun.

The Sun smiled gently and began to shine. Warm light spread across the road. Slowly, the air grew warmer, and the traveler felt the heat on his shoulders.

He loosened his coat a little. As the Sun continued to shine warmly, the man became hot and finally took his coat off completely, carrying it over his arm as he continued walking.

"You see," said the Sun kindly, "gentleness and warmth can often accomplish more than force."

The North Wind had nothing to say.`,
  },
  {
    id: 'builtin-town-mouse-country-mouse',
    title: 'The Town Mouse and the Country Mouse',
    blurb: '도시 생활과 시골 생활을 비교하는 정겨운 우화 (쉬운 영어 각색)',
    text: `A country mouse lived happily in a small hole under an old oak tree. One day, his cousin, a town mouse, came to visit him.

The country mouse was excited. He offered his cousin simple food: beans, dry bread, and a few nuts. "This is all I have," he said, "but you are welcome to share it."

The town mouse ate politely, but he was not impressed. "This food is very plain," he said. "In the town, I eat cheese, cake, and sweet fruit every day. Why don't you come and visit me? I will show you a much better life."

The country mouse agreed, and the two mice traveled together to the town. That night, they entered a grand house through a small hole in the wall. Inside, they found a table full of wonderful food: cheese, bread, fruit, and cake.

"See?" said the town mouse proudly. "Isn't this better than beans and nuts?"

Just as the country mouse began to eat a piece of cheese, the door suddenly opened. A large dog ran into the room, barking loudly. The two mice ran as fast as they could and hid inside a small hole in the wall, their hearts pounding.

When it was quiet again, the country mouse came out, shaking. "I am going home," he said. "Your food is delicious, cousin, but I would rather eat simple beans in peace than eat cake in fear."

He said goodbye to the town mouse and walked all the way back to his quiet home under the oak tree, happy to be safe again.`,
  },
  {
    id: 'builtin-day-at-market',
    title: 'A Day at the Market',
    blurb: '시장에서 하루를 보내는 일상 이야기 (초급 학습자를 위한 쉬운 오리지널 이야기)',
    text: `Every Saturday morning, Mrs. Lee walked to the market near her house. She carried a big basket and a small list of things to buy.

The market was busy and colorful. Fruit sellers called out the names of their fruit. Apples, oranges, and bananas sat in neat rows. Vegetable sellers arranged tomatoes, onions, and potatoes in tall piles.

Mrs. Lee walked slowly from stall to stall. First, she bought five red apples and a bag of carrots. The seller smiled and said, "These apples are very sweet today."

Next, she stopped at a small shop that sold bread and eggs. She bought a loaf of warm bread and a dozen eggs. The bread smelled wonderful, fresh out of the oven.

Near the end of the market, she saw her old friend, Mr. Park, selling fish by the river. "Good morning!" he said. "The fish are fresh today. Would you like some for dinner?"

"Yes, please," said Mrs. Lee. "I will take two fish."

By the time she finished shopping, her basket was heavy and full. She had apples, carrots, bread, eggs, and fish. She felt happy and a little tired.

On her way home, she stopped at a small café for a cup of tea. She sat by the window and watched people walking by with their own baskets, full of fresh food from the market.

"What a nice morning," she thought, and she finished her tea before walking the rest of the way home.`,
  },
  {
    id: 'builtin-little-cloud',
    title: 'The Little Cloud Who Wanted to Rain',
    blurb: '작은 구름이 비를 내리고 싶어하는 마음을 그린 오리지널 동화',
    text: `High in the summer sky, a little white cloud floated slowly above a dry, quiet village. Down below, the fields were brown, and the flowers looked thirsty.

The little cloud watched the farmers looking up at the sky every day. "I want to help them," she thought. "But I am too small. I do not have enough rain inside me."

She floated toward the other clouds and asked for help. "I want to bring rain to the village below," she said. "Will you help me?"

A large gray cloud answered kindly. "Come closer," he said. "If we join together, we will become strong enough to make rain."

One by one, small clouds gathered around the little cloud. They became bigger and darker together, floating as one large cloud above the village.

The wind pushed them gently over the dry fields. Slowly, the sky grew dark, and the air felt cool and heavy.

Then, the first drop of rain fell. Then another, and another. Soon, rain poured down over the fields, filling the dry ground with water.

The farmers ran outside, laughing and holding out their hands to feel the rain. The flowers lifted their heads, and the brown fields slowly turned green again.

High above, the little cloud smiled. She had been too small to help alone, but together with her friends, she had brought life back to the whole village.`,
  },
  {
    id: 'builtin-old-fisherman',
    title: 'The Old Fisherman and the Golden Fish',
    blurb: '욕심을 부리지 않고 만족하는 법을 배우는 원작 이야기',
    text: `An old fisherman lived in a small hut by the sea with his wife. Every morning, he took his little boat out and threw his net into the water.

One day, after many hours with no luck, he pulled up his net and found a single golden fish inside it. The fish had bright, shining scales and gentle eyes.

"Please let me go," said the fish softly, "and I will grant you one wish."

The old fisherman was kind, and he did not ask for gold or riches. "We only need a new fishing net," he said. "Ours is old and full of holes."

"It is done," said the golden fish, and it swam away into the deep blue sea.

When the fisherman returned home, he found a brand-new net waiting by the door, strong and perfect. He and his wife were overjoyed.

That night, his wife said, "A new net is wonderful, but our roof still leaks when it rains. Go back and ask the fish for a new house."

The fisherman felt unsure, but he returned to the sea and called for the fish. The fish listened kindly and granted this second wish as well. A beautiful new house appeared where their old hut once stood.

For a while, the fisherman and his wife were happy. But soon, his wife wanted more: fine clothes, a larger house, and finally, more than the fisherman felt comfortable asking for.

The old fisherman thought carefully. He remembered how happy they had been with just a working net and a warm home. That evening, he sat with his wife and said, "We have everything we truly need. Let us be thankful for what we have, instead of always wishing for more."

His wife thought about his words for a long time, and slowly, she agreed. They lived the rest of their days content by the sea, grateful for their good net, their warm home, and each other.`,
  },
  {
    id: 'builtin-crow-and-pitcher',
    title: 'The Crow and the Pitcher',
    blurb: '목마른 까마귀가 지혜를 발휘하는 짧은 우화 (쉬운 영어 각색)',
    text: `On a hot summer day, a thirsty crow flew over a dry garden, looking for water. She had not had a drink all day, and her throat felt very dry.

At last, she saw a tall pitcher standing near an old house. She flew down quickly and looked inside. There was water at the bottom, but only a little.

The crow pushed her beak into the pitcher, but the water was too low. Her beak could not reach it, no matter how far she stretched her neck.

She tried to push the pitcher over, but it was too heavy to move. She thought about flying away and giving up, but she was too thirsty to leave.

Then she had an idea. Near the pitcher, small stones lay scattered on the ground. One by one, she picked up the stones with her beak and dropped them into the pitcher.

Plop. Plop. Plop. Slowly, the water began to rise as each stone sank to the bottom.

The crow kept working, dropping stone after stone into the pitcher, even though she was tired. She did not stop.

Finally, the water rose high enough for her to reach it. She drank happily, feeling the cool water at last.

"A little patience," she thought, "and a good idea, can solve even a difficult problem."`,
  },
  {
    id: 'builtin-golden-eggs',
    title: 'The Goose That Laid the Golden Eggs',
    blurb: '욕심이 부른 결과를 보여주는 짧은 우화 (쉬운 영어 각색)',
    text: `A poor farmer and his wife once owned a very special goose. Every morning, the goose laid one shining golden egg in her nest.

The farmer sold the golden eggs at the market, and slowly, he and his wife became rich. They bought a bigger house, warm clothes, and good food. Their life became comfortable and easy.

But as time passed, the farmer grew impatient. "One golden egg a day is too slow," he said to his wife. "If we had all the gold inside the goose right now, we would be rich immediately."

His wife was not sure. "The goose gives us enough," she said. "Let's be thankful for what we have."

But the farmer could not stop thinking about it. One morning, while his wife was away, he picked up a sharp knife and walked toward the goose.

"I will open her up," he said to himself, "and take all the gold at once."

He cut the goose open, but there was nothing special inside — no gold, no treasure, only the body of an ordinary goose. The goose died, and with her, the daily golden eggs disappeared forever.

The farmer sat down sadly among the empty nest. He had lost everything because he wanted too much, too quickly.

From then on, he remembered this lesson every day: being patient with what you already have is often wiser than reaching for more than you need.`,
  },
  {
    id: 'builtin-wolf-in-sheep-clothing',
    title: 'The Wolf in Sheep’s Clothing',
    blurb: '겉모습만으로 믿으면 안 된다는 교훈을 담은 우화 (쉬운 영어 각색)',
    text: `A hungry wolf lived near a large farm. Every day, he watched a flock of sheep grazing safely behind a strong fence, guarded closely by a careful shepherd.

The wolf tried many times to catch a sheep, but the shepherd and his dogs always chased him away. He grew thinner and hungrier each week.

One day, the wolf found an old sheepskin lying near a barn. He had a clever idea. He covered his body with the sheepskin, hiding his sharp teeth and gray fur underneath.

Disguised as a sheep, the wolf walked slowly into the flock. The sheep did not notice anything strange, and even the shepherd walked right past him without looking twice.

That evening, the shepherd led the flock into a small pen for the night, counting the sheep as they walked in one by one. The wolf, still wearing his disguise, walked in along with the others.

In the middle of the night, while the sheep were sleeping, the wolf quietly chose a young lamb to catch. But as he reached for it, his foot became tangled in the loose sheepskin, and he stumbled, knocking over a wooden bucket.

The loud noise woke the shepherd, who came running with a lantern. In the light, he saw gray fur peeking out from under the sheepskin.

"A wolf!" he shouted, and the dogs quickly surrounded the frightened animal.

The wolf's clever trick had finally failed him. From that night on, the shepherd checked his flock even more carefully, remembering that things are not always what they appear to be.`,
  },
  {
    id: 'builtin-dog-and-bone',
    title: 'The Dog and His Bone',
    blurb: '욕심을 부리다 가진 것마저 잃는 개 이야기 (쉬운 영어 각색)',
    text: `A dog once found a large, meaty bone near a butcher's shop. Delighted with his prize, he picked it up carefully in his mouth and trotted home along a quiet path.

On his way, he had to cross a narrow wooden bridge over a calm, clear stream. As he walked across, he happened to look down into the water below.

There, in the stream, he saw another dog looking up at him, holding what looked like an even bigger, meatier bone in its mouth.

The dog did not realize he was only looking at his own reflection. "That bone looks much better than mine," he thought. "I want it too."

Without thinking carefully, he opened his mouth to bark at the other dog and grab its bone. The moment he opened his mouth, his own bone fell out and dropped into the stream below, disappearing into the water with a small splash.

The reflection disappeared too, of course, along with the imaginary bigger bone. The dog stood on the bridge, confused and empty-mouthed, staring down at the empty water.

He had lost his real bone by wanting an imaginary one that was never really there.

Slowly, hungry and a little wiser, he walked the rest of the way home, having learned that being greedy for more can sometimes cost you what you already have.`,
  },
  {
    id: 'builtin-grandmas-garden',
    title: 'Grandma’s Garden',
    blurb: '할머니의 정원에서 배우는 따뜻한 일상 이야기 (초급 오리지널)',
    text: `Every summer, Mina visited her grandmother's house in the countryside. Behind the small house was a garden full of vegetables and flowers.

"Can I help you today?" Mina asked one morning, watching her grandmother water the tomato plants.

"Of course," said Grandma, smiling. "Every good garden needs a helper."

Grandma gave Mina a small basket and showed her how to pick ripe tomatoes gently, without hurting the plant. "Choose the red ones," she said. "The green ones need more time."

They worked together for an hour, moving slowly down each row. Mina learned to pull weeds carefully, leaving the vegetables untouched. She learned that carrots grow underground, hidden until you pull the green leaves.

At noon, they sat under a big tree with cups of cold water. "Gardening takes patience," Grandma said. "You plant a small seed, and you wait. You water it every day, even when nothing seems to happen. Then one day, there it is."

Mina looked at the rows of tall tomato plants and colorful flowers. It was hard to imagine that they had all started as tiny seeds.

Before Mina went home that evening, Grandma gave her a small bag of seeds. "Plant these at your own house," she said. "Water them, be patient, and check on them every day."

Mina held the seeds carefully in her hands, excited to start her very own garden.`,
  },
  {
    id: 'builtin-kite-too-high',
    title: 'The Kite That Flew Too High',
    blurb: '욕심부리다 소중한 것을 잃을 뻔한 소년의 이야기 (초급 오리지널)',
    text: `On a windy spring afternoon, a boy named Jun ran across an open field, holding the string of a bright red kite. The kite lifted into the air and danced happily above his head.

At first, Jun let out just a little string, and the kite flew at a comfortable height. His friends cheered as it dipped and turned in the wind.

"Let it go higher!" one friend shouted. Jun smiled and released more string. The kite climbed higher, becoming smaller and smaller against the blue sky.

"Higher! Higher!" his friends called out, excited. Jun kept releasing string until almost none was left on his spool.

The kite was now so high that it looked like a tiny red dot. Jun felt proud, but suddenly, a strong gust of wind pulled hard on the string. He gripped it tightly, but the string slipped through his fingers.

"No!" Jun shouted, chasing after the loose end of the string as it dragged across the grass. His friends ran with him, all trying to catch it.

Just before the string disappeared over a fence, Jun dove forward and grabbed it with both hands. He pulled hard, slowly bringing the kite back down, breathing heavily with relief.

"That was close," he said, holding the string firmly now, close to his body.

From that day on, Jun always kept a good length of string in his hands, enjoying the height of his kite without ever letting it go too far.`,
  },
  {
    id: 'builtin-rainy-day-school',
    title: 'A Rainy Day at School',
    blurb: '비 오는 날 교실에서 생긴 작은 소동 (초급 오리지널)',
    text: `It rained heavily on Wednesday morning, and by the time the students arrived at school, everyone's shoes were wet.

"No outdoor recess today," announced Mr. Kim, the teacher, as thunder rumbled outside the window. Several students groaned, but others smiled, already thinking of games they could play indoors.

"Let's do something different," Mr. Kim said. "Today, we will have an indoor game day."

He pushed the desks to the sides of the room, creating open space in the middle. From a cupboard, he pulled out board games, puzzles, and a box of colorful blocks.

The students split into small groups. In one corner, a group worked together on a large puzzle showing a map of the world. In another corner, students built a tall tower using wooden blocks, laughing every time it wobbled.

Near the window, two students played a quiet card game, watching the rain fall outside between turns.

At one point, the tower of blocks crashed down loudly, and everyone turned to look. The students who built it laughed and immediately began rebuilding it, even taller than before.

By lunchtime, the rain had not stopped, but nobody seemed to mind anymore. The classroom was full of laughter, chatter, and the sound of falling blocks.

"Sometimes," Mr. Kim said, smiling as he watched the class, "a rainy day can turn into a fun day, if you make the best of it."`,
  },
  {
    id: 'builtin-new-neighbor',
    title: 'The New Neighbor',
    blurb: '새로 이사 온 이웃과 친구가 되는 이야기 (초급 오리지널)',
    text: `A moving truck parked in front of the empty house next door on a Saturday morning. Sora watched from her window as boxes and furniture were carried inside all day.

That afternoon, a girl about Sora's age stepped out into the front yard, looking a little unsure. She stood alone, watching the busy street.

Sora took a deep breath, walked outside, and crossed the yard. "Hi," she said. "My name is Sora. I live next door."

"I'm Emma," the girl said quietly. "We just moved here from another city."

"Do you know anyone here yet?" Sora asked.

Emma shook her head. "Not yet. It's a little scary, starting somewhere new."

"I remember when my family moved here too," Sora said. "It felt strange at first, but I made friends quickly. Would you like to see the park down the street? It's really nice."

Emma's face brightened a little. "Sure, if it's okay with my parents."

Emma's mother agreed, and the two girls walked together to the small park at the end of the street. They sat on the swings, talking about their old schools, their favorite games, and their families.

By the time they walked home, they were both laughing about something silly Emma's little brother had done during the move.

"See you tomorrow?" Sora asked as they reached their houses.

"Definitely," Emma said, smiling for the first time that day.`,
  },
  {
    id: 'builtin-missing-umbrella',
    title: 'The Missing Umbrella',
    blurb: '잃어버린 우산을 찾는 작은 소동 이야기 (초급 오리지널)',
    text: `Daniel loved his blue umbrella with yellow stars. His grandfather had given it to him for his birthday, and he carried it everywhere, rain or shine.

One rainy Tuesday, Daniel walked to the library after school, his umbrella keeping him dry the whole way. He spent an hour reading books at a table near the window.

When it was time to leave, the rain had stopped, and the sun was peeking through the clouds. Daniel packed his bag and walked home happily, forgetting one important thing: his umbrella, still leaning against the library table.

That evening, as the sky grew dark again, Daniel searched his room. "Where is my umbrella?" he asked, looking under his bed and behind the door.

His mother helped him think back through his day. "Where did you go after school?" she asked.

"The library!" Daniel remembered suddenly. "I think I left it there."

The next morning, before school, Daniel and his mother stopped by the library. He hurried to the table where he had been sitting, and there it was, exactly where he had left it, leaning quietly against the chair.

"Thank goodness," Daniel said, hugging the umbrella like an old friend.

The librarian smiled from behind her desk. "Someone found it yesterday and brought it to me," she said. "I was hoping someone would come looking for it."

From that day on, Daniel always checked under the table before leaving any room, just to make sure his umbrella was never left behind again.`,
  },
  {
    id: 'builtin-little-robot-friend',
    title: 'The Little Robot Who Wanted a Friend',
    blurb: '친구를 찾아 나선 작은 로봇의 오리지널 동화',
    text: `In a small workshop at the edge of town, an inventor built a little robot named Bolt. Bolt had round eyes, short metal legs, and a curious mind.

Every day, the inventor worked quietly at his desk, fixing clocks and machines. Bolt watched him and helped by handing him small tools, but he often felt lonely when the workshop grew quiet.

"I wish I had a friend," Bolt said one evening, looking out the window at children playing in the street.

The next morning, the inventor sent Bolt outside to deliver a repaired clock to a neighbor. On his way, Bolt passed a park where children were flying kites, playing ball, and building sandcastles.

He stopped and watched quietly from behind a tree, too shy to walk closer. A small girl noticed him and waved. "Hello! Are you new here?" she asked, walking over.

"Yes," Bolt said nervously. "My name is Bolt. I live with the inventor in the workshop."

"I'm Yuna," the girl said. "Do you want to help us build a sandcastle? We need someone with steady hands."

Bolt's round eyes lit up. He had never built a sandcastle before, but his metal hands turned out to be perfect for shaping smooth towers and careful little windows.

By the end of the afternoon, Bolt had helped build the tallest sandcastle in the park, and he had also made three new friends who promised to see him again the next day.

Walking home that evening, Bolt no longer felt lonely. He had discovered that making a friend simply meant being brave enough to say hello.`,
  },
];

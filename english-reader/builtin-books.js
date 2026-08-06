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
];

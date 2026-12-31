const fs = require('fs');

// 丰富的短语模板，每个类别 20+ 句，随机选 5
function makePhrases(word, meaning, category) {
    const all = {
        color: [
            [`My favorite color is ${word}.`, `我最喜欢的颜色是${meaning}。`],
            [`The sky looks ${word} today.`, `今天天空看起来是${meaning}的。`],
            [`I have a ${word} pencil case.`, `我有一个${meaning}的铅笔盒。`],
            [`The ${word} flowers smell sweet.`, `${meaning}的花闻起来很香。`],
            [`Look at that ${word} car!`, `看那辆${meaning}的汽车！`],
            [`The ${word} dress is beautiful.`, `那件${meaning}的裙子很漂亮。`],
            [`I like to paint with ${word}.`, `我喜欢用${meaning}画画。`],
            [`The sunset is ${word} and orange.`, `日落是${meaning}和橙色的。`],
            [`What ${word} things do you have?`, `你有什么${meaning}的东西？`],
            [`The ${word} light means go.`, `${meaning}灯表示通行。`],
            [`She wears a ${word} hat.`, `她戴了一顶${meaning}的帽子。`],
            [`The apple is ${word} and round.`, `苹果是${meaning}的，圆圆的。`],
            [`I see a ${word} bird in the tree.`, `我看到树上有只${meaning}的鸟。`],
            [`The ${word} balloon flies high.`, `${meaning}的气球飞得很高。`],
            [`My room has ${word} walls.`, `我的房间有${meaning}的墙。`],
            [`The ${word} crayon is my favorite.`, `${meaning}的蜡笔是我的最爱。`],
            [`Autumn leaves turn ${word}.`, `秋天的叶子变成${meaning}的。`],
            [`The ${word} sea is very deep.`, `${meaning}的大海非常深。`],
            [`I want a ${word} bike.`, `我想要一辆${meaning}的自行车。`],
            [`The ${word} flag waves in the wind.`, `${meaning}的旗帜在风中飘扬。`]
        ],
        number: [
            [`I have ${word} good friend${word === 'one' ? '' : 's'}.`, `我有${meaning}个好朋友。`],
            [`There are ${word} books on the desk.`, `桌子上有${meaning}本书。`],
            [`I can count to ${word} in English.`, `我能用英语数到${meaning}。`],
            [`My brother is ${word} years older than me.`, `我哥哥比我大${meaning}岁。`],
            [`${word} birds are singing in the tree.`, `${meaning}只鸟在树上唱歌。`],
            [`I eat ${word} apples every day.`, `我每天吃${meaning}个苹果。`],
            [`The clock shows ${word} o'clock.`, `时钟显示${meaning}点。`],
            [`I have ${word} fingers on each hand.`, `每只手有${meaning}根手指。`],
            [`${word} plus ${word} equals ${parseInt(word)*2}.`, `${meaning}加${meaning}等于${parseInt(word)*2}。`],
            [`There are ${word} colors in the rainbow.`, `彩虹有${meaning}种颜色。`],
            [`I can see ${word} stars at night.`, `晚上我能看到${meaning}颗星星。`],
            [`My family has ${word} people.`, `我家有${meaning}口人。`],
            [`I run ${word} laps around the playground.`, `我绕着操场跑了${meaning}圈。`],
            [`The week has ${word} days.`, `一周有${meaning}天。`],
            [`I read ${word} stories before bed.`, `我睡前读${meaning}个故事。`],
            [`The cat has ${word} cute babies.`, `那只猫有${meaning}只可爱的宝宝。`],
            [`I found ${word} dollars on the road.`, `我在路上捡到${meaning}块钱。`],
            [`There are ${word} seasons in a year.`, `一年有${meaning}个季节。`],
            [`I have ${word} pencils in my bag.`, `我的书包里有${meaning}支铅笔。`],
            [`The teacher gave us ${word} minutes.`, `老师给了我们${meaning}分钟。`]
        ],
        animal: [
            [`The ${word} is sleeping under the tree.`, `${meaning}正在树下睡觉。`],
            [`I saw a ${word} at the zoo yesterday.`, `我昨天在动物园看到一只${meaning}。`],
            [`The baby ${word} follows its mother.`, `${meaning}宝宝跟着妈妈。`],
            [`Can you hear the ${word} singing?`, `你能听到${meaning}唱歌吗？`],
            [`The ${word} runs faster than me.`, `${meaning}跑得比我快。`],
            [`I want to feed the ${word} some bread.`, `我想喂${meaning}一些面包。`],
            [`The ${word} lives in the deep forest.`, `${meaning}住在茂密的森林里。`],
            [`Look! A ${word} is climbing the hill.`, `看！一只${meaning}正在爬山。`],
            [`The ${word} drinks water by the river.`, `${meaning}在河边喝水。`],
            [`I draw a picture of the ${word}.`, `我画了一幅${meaning}的画。`],
            [`The ${word} has beautiful fur.`, `${meaning}有漂亮的皮毛。`],
            [`Don't be afraid of the little ${word}.`, `不要害怕那只小${meaning}。`],
            [`The ${word} plays with a ball.`, `${meaning}在玩球。`],
            [`How many legs does the ${word} have?`, `${meaning}有几条腿？`],
            [`The ${word} makes a funny sound.`, `${meaning}发出有趣的声音。`],
            [`I read a book about ${word}s.`, `我读了一本关于${meaning}的书。`],
            [`The ${word} is looking for food.`, `${meaning}正在找食物。`],
            [`A ${word} can swim very well.`, `${meaning}游泳游得很好。`],
            [`The ${word} sits on the green grass.`, `${meaning}坐在绿草地上。`],
            [`I like to watch the ${word} jump.`, `我喜欢看${meaning}跳。`]
        ],
        food: [
            [`The ${word} tastes sweet and fresh.`, `${meaning}尝起来又甜又新鲜。`],
            [`Mom puts ${word} in my lunch box.`, `妈妈把${meaning}放进我的饭盒。`],
            [`I eat ${word} for breakfast every day.`, `我每天早餐吃${meaning}。`],
            [`Can I have more ${word}, please?`, `请再给我一些${meaning}好吗？`],
            [`The ${word} is good for my health.`, `${meaning}对我的健康有好处。`],
            [`I help mom wash the ${word}.`, `我帮妈妈洗${meaning}。`],
            [`The ${word} smells really good.`, `${meaning}闻起来真香。`],
            [`We grow ${word} in our garden.`, `我们在花园里种${meaning}。`],
            [`I share ${word} with my classmates.`, `我和同学分享${meaning}。`],
            [`The ${word} is my dad's favorite.`, `${meaning}是我爸爸的最爱。`],
            [`I peel the ${word} before eating.`, `我吃之前先剥${meaning}。`],
            [`The ${word} is hot, be careful!`, `${meaning}很烫，小心！`],
            [`I drink ${word} when I am thirsty.`, `我渴的时候喝${meaning}。`],
            [`The ${word} comes from the farm.`, `${meaning}来自农场。`],
            [`I want to learn cooking ${word}.`, `我想学做${meaning}。`],
            [`The ${word} is on the plate.`, `${meaning}在盘子里。`],
            [`I pick ${word} at the supermarket.`, `我在超市挑选${meaning}。`],
            [`The ${word} makes me strong.`, `${meaning}让我变强壮。`],
            [`I eat ${word} with chopsticks.`, `我用筷子吃${meaning}。`],
            [`The ${word} is ready to eat!`, `${meaning}可以吃了！`]
        ],
        family: [
            [`My ${word} cooks dinner for us.`, `我的${meaning}给我们做晚饭。`],
            [`I love to play games with my ${word}.`, `我喜欢和我的${meaning}玩游戏。`],
            [`My ${word} tells me bedtime stories.`, `我的${meaning}给我讲睡前故事。`],
            [`The ${word} buys me new books.`, `${meaning}给我买新书。`],
            [`I hug my ${word} every morning.`, `我每天早上拥抱我的${meaning}。`],
            [`My ${word} drives me to school.`, `我的${meaning}开车送我去学校。`],
            [`The ${word} helps me with homework.`, `${meaning}帮我做作业。`],
            [`I draw a picture for my ${word}.`, `我画了一幅画给我的${meaning}。`],
            [`My ${word} smiles at me kindly.`, `我的${meaning}慈祥地对我微笑。`],
            [`The ${word} works very hard every day.`, `${meaning}每天工作很努力。`],
            [`I sit next to my ${word} at dinner.`, `晚饭时我坐在我的${meaning}旁边。`],
            [`My ${word} takes me to the park.`, `我的${meaning}带我去公园。`],
            [`The ${word} gives me a big kiss.`, `${meaning}给了我一个大大的吻。`],
            [`I want to be like my ${word}.`, `我想成为像我的${meaning}一样的人。`],
            [`My ${word} is the best in the world.`, `我的${meaning}是世界上最好的。`],
            [`The ${word} reads newspapers every day.`, `${meaning}每天看报纸。`],
            [`I walk hand in hand with my ${word}.`, `我牵着${meaning}的手走路。`],
            [`My ${word} makes me feel safe.`, `我的${meaning}让我感到安全。`],
            [`The ${word} teaches me many things.`, `${meaning}教我很多东西。`],
            [`I say good night to my ${word}.`, `我跟我的${meaning}说晚安。`]
        ],
        body: [
            [`I wash my ${word}s before eating.`, `我吃饭前洗${meaning}。`],
            [`My ${word} feels tired after running.`, `跑步后我的${meaning}感到累。`],
            [`The doctor checks my ${word}.`, `医生检查我的${meaning}。`],
            [`I point with my ${word}.`, `我用${meaning}指东西。`],
            [`My ${word} grows bigger every year.`, `我的${meaning}每年都在长大。`],
            [`I cover my ${word} with a blanket.`, `我用毯子盖住我的${meaning}。`],
            [`The ${word} helps me see the world.`, `${meaning}帮助我看见世界。`],
            [`I clap my ${word}s together.`, `我拍${meaning}。`],
            [`My ${word} is cold in winter.`, `冬天我的${meaning}很冷。`],
            [`I use my ${word} to write.`, `我用${meaning}写字。`],
            [`The ${word} is an important part.`, `${meaning}是很重要的部位。`],
            [`I protect my ${word} when playing.`, `我玩耍时保护我的${meaning}。`],
            [`My ${word} can do many things.`, `我的${meaning}能做很多事情。`],
            [`The nurse looks at my ${word}.`, `护士看着我的${meaning}。`],
            [`I move my ${word} to the music.`, `我跟着音乐动${meaning}。`],
            [`My ${word} is strong because I exercise.`, `我的${meaning}很强壮，因为我锻炼。`],
            [`The ${word} tells me if something is hot.`, `${meaning}告诉我东西是不是烫。`],
            [`I put a bandage on my ${word}.`, `我给${meaning}贴了创可贴。`],
            [`My ${word} reaches for the toy.`, `我的${meaning}伸向玩具。`],
            [`The ${word} is clean after washing.`, `洗完之后${meaning}很干净。`]
        ],
        item: [
            [`I put the ${word} in my school bag.`, `我把${meaning}放进书包。`],
            [`The ${word} is on the teacher's desk.`, `${meaning}在老师的桌子上。`],
            [`Dad buys me a new ${word}.`, `爸爸给我买了一个新${meaning}。`],
            [`I share my ${word} with friends.`, `我和朋友分享我的${meaning}。`],
            [`The ${word} is very useful.`, `${meaning}非常有用。`],
            [`I clean my ${word} every week.`, `我每周清洁我的${meaning}。`],
            [`The ${word} fell on the floor.`, `${meaning}掉到了地上。`],
            [`I need a ${word} for class.`, `我上课需要${meaning}。`],
            [`The ${word} is my favorite color.`, `${meaning}是我最喜欢的颜色。`],
            [`I draw a picture with the ${word}.`, `我用${meaning}画画。`],
            [`The ${word} is broken, oh no!`, `${meaning}坏了，哎呀！`],
            [`I found the ${word} under the bed.`, `我在床底下找到了${meaning}。`],
            [`The ${word} is made of wood.`, `${meaning}是木头做的。`],
            [`I carry the ${word} to school.`, `我带着${meaning}去学校。`],
            [`The ${word} is a gift from grandma.`, `${meaning}是奶奶送的礼物。`],
            [`I use the ${word} every morning.`, `我每天早上都用${meaning}。`],
            [`The ${word} is in my pencil case.`, `${meaning}在我的铅笔盒里。`],
            [`I lend my ${word} to Tom.`, `我把${meaning}借给汤姆。`],
            [`The ${word} helps me learn.`, `${meaning}帮助我学习。`],
            [`I organize my ${word}s neatly.`, `我把${meaning}整理得整整齐齐。`]
        ],
        nature: [
            [`The ${word} rises in the east.`, `${meaning}从东方升起。`],
            [`I watch the ${word} through the window.`, `我透过窗户看${meaning}。`],
            [`The ${word} covers the ground like a blanket.`, `${meaning}像毯子一样覆盖大地。`],
            [`I listen to the sound of ${word}.`, `我听${meaning}的声音。`],
            [`The ${word} changes color in autumn.`, `${meaning}在秋天变色。`],
            [`I smell the sweet ${word} in spring.`, `我在春天闻到${meaning}的香甜。`],
            [`The ${word} makes everything wet.`, `${meaning}把所有东西都弄湿了。`],
            [`I catch ${word}flakes on my hand.`, `我用手接住${meaning}花。`],
            [`The ${word} is very tall and old.`, `${meaning}又高又古老。`],
            [`I climb the hill to see the ${word}.`, `我爬上山看${meaning}。`],
            [`The ${word} blows my hat away.`, `${meaning}把我的帽子吹走了。`],
            [`I take a photo of the beautiful ${word}.`, `我给美丽的${meaning}拍照。`],
            [`The ${word} shines through the clouds.`, `${meaning}透过云层照耀。`],
            [`I walk on the ${word} barefoot.`, `我光着脚在${meaning}上走。`],
            [`The ${word} makes a rainbow.`, `${meaning}制造了一道彩虹。`],
            [`I plant a ${word} in the garden.`, `我在花园里种了一棵${meaning}。`],
            [`The ${word} is white and soft.`, `${meaning}又白又软。`],
            [`I see my shadow in the ${word}light.`, `我在${meaning}光下看到自己的影子。`],
            [`The ${word} waves in the wind.`, `${meaning}在风中摇曳。`],
            [`I draw the ${word} in my notebook.`, `我在笔记本上画${meaning}。`]
        ],
        action: [
            [`I ${word} to school every morning.`, `我每天早上${meaning}去学校。`],
            [`The dog likes to ${word} with me.`, `狗喜欢和我一起${meaning}。`],
            [`Can you ${word} faster than me?`, `你能${meaning}得比我快吗？`],
            [`I ${word} when I am happy.`, `我开心的时候${meaning}。`],
            [`The children ${word} in the playground.`, `孩子们在操场上${meaning}。`],
            [`Please ${word} quietly in the library.`, `请在图书馆里安静地${meaning}。`],
            [`I ${word} with my best friend.`, `我和我最好的朋友一起${meaning}。`],
            [`The baby tries to ${word}.`, `小宝宝试着${meaning}。`],
            [`I ${word} before going to bed.`, `我睡觉前${meaning}。`],
            [`Let's ${word} together after class!`, `下课后让我们一起${meaning}！`],
            [`The bird ${word}s high in the sky.`, `鸟在天上高高地${meaning}。`],
            [`I ${word} because I am excited.`, `我${meaning}，因为我很兴奋。`],
            [`Don't ${word} too fast, be safe!`, `不要${meaning}得太快，注意安全！`],
            [`I ${word} to the music.`, `我跟着音乐${meaning}。`],
            [`The fish ${word} in the clear water.`, `鱼在清澈的水里${meaning}。`],
            [`I ${word} every day to stay healthy.`, `我每天${meaning}来保持健康。`],
            [`Can you teach me to ${word}?`, `你能教我${meaning}吗？`],
            [`The cat ${word}s up the tree.`, `猫${meaning}上树。`],
            [`I ${word} when I hear good news.`, `我听到好消息时${meaning}。`],
            [`Let's ${word} before dinner!`, `晚饭前让我们${meaning}吧！`]
        ],
        school: [
            [`I walk to ${word} with my friends.`, `我和朋友走路去${meaning}。`],
            [`The ${word} starts at eight o'clock.`, `${meaning}八点开始。`],
            [`I like my ${word} very much.`, `我非常喜欢我的${meaning}。`],
            [`We learn math at ${word}.`, `我们在${meaning}学数学。`],
            [`The ${word} has a big library.`, `${meaning}有一个大图书馆。`],
            [`I eat lunch at ${word}.`, `我在${meaning}吃午饭。`],
            [`The ${word} is near my home.`, `${meaning}在我家附近。`],
            [`We play sports at ${word}.`, `我们在${meaning}做运动。`],
            [`The ${word} has many teachers.`, `${meaning}有很多老师。`],
            [`I read books at ${word}.`, `我在${meaning}看书。`],
            [`The ${word} bell rings at noon.`, `${meaning}的铃声中午响起。`],
            [`We clean our ${word} every Friday.`, `我们每周五打扫${meaning}。`],
            [`The ${word} gate is very tall.`, `${meaning}的大门很高。`],
            [`I draw pictures at ${word}.`, `我在${meaning}画画。`],
            [`The ${word} has a nice garden.`, `${meaning}有一个漂亮的花园。`],
            [`We sing songs at ${word}.`, `我们在${meaning}唱歌。`],
            [`The ${word} bus takes me home.`, `${meaning}的校车送我回家。`],
            [`I meet friends at ${word}.`, `我在${meaning}见朋友。`],
            [`The ${word} has a computer room.`, `${meaning}有一间电脑室。`],
            [`I am happy at ${word}.`, `我在${meaning}很开心。`]
        ],
        transport: [
            [`The ${word} stops at the red light.`, `${meaning}在红灯前停下。`],
            [`I see a big ${word} on the road.`, `我在路上看到一辆大${meaning}。`],
            [`The ${word} is full of people.`, `${meaning}上挤满了人。`],
            [`I ride the ${word} to grandma's house.`, `我乘${meaning}去奶奶家。`],
            [`The ${word} moves very fast.`, `${meaning}开得很快。`],
            [`I like looking out of the ${word} window.`, `我喜欢看${meaning}的窗外。`],
            [`The ${word} driver is very kind.`, `${meaning}司机很和蔼。`],
            [`We wait for the ${word} at the station.`, `我们在车站等${meaning}。`],
            [`The ${word} flies above the clouds.`, `${meaning}在云层上方飞行。`],
            [`I wave goodbye to the ${word}.`, `我向${meaning}挥手告别。`],
            [`The ${word} horn is very loud.`, `${meaning}的喇叭很响。`],
            [`I sit by the ${word} window.`, `我坐在${meaning}的窗边。`],
            [`The ${word} takes us to the sea.`, `${meaning}带我们去海边。`],
            [`I draw a picture of the ${word}.`, `我画了一幅${meaning}的画。`],
            [`The ${word} arrives on time.`, `${meaning}准时到达。`],
            [`I hold the railing on the ${word}.`, `我抓着${meaning}的扶手。`],
            [`The ${word} goes through a tunnel.`, `${meaning}穿过隧道。`],
            [`I see many ${word}s on the highway.`, `我在高速公路上看到很多${meaning}。`],
            [`The ${word} ticket is in my pocket.`, `${meaning}票在我的口袋里。`],
            [`I sleep on the long ${word} ride.`, `我在长途${meaning}上睡觉。`]
        ],
        clothes: [
            [`I put on my ${word} quickly.`, `我快速穿上${meaning}。`],
            [`The ${word} is soft and warm.`, `${meaning}又软又暖和。`],
            [`Mom washes my ${word} on Sunday.`, `妈妈星期天洗我的${meaning}。`],
            [`I fold my ${word} neatly.`, `我把${meaning}叠得整整齐齐。`],
            [`The ${word} has a cute pattern.`, `${meaning}上有可爱的图案。`],
            [`I choose my ${word} every morning.`, `我每天早上挑选${meaning}。`],
            [`The ${word} is too small now.`, `${meaning}现在太小了。`],
            [`I hang the ${word} on the hook.`, `我把${meaning}挂在挂钩上。`],
            [`The ${word} keeps me warm.`, `${meaning}让我保持温暖。`],
            [`I pack my ${word} for the trip.`, `我为旅行收拾${meaning}。`],
            [`The ${word} is my favorite style.`, `${meaning}是我最喜欢的款式。`],
            [`I take off my ${word} at home.`, `我在家脱下${meaning}。`],
            [`The ${word} is made of cotton.`, `${meaning}是棉质的。`],
            [`I iron my ${word} on weekends.`, `我周末熨我的${meaning}。`],
            [`The ${word} is in the wardrobe.`, `${meaning}在衣柜里。`],
            [`I get a new ${word} for my birthday.`, `我生日得到了一件新${meaning}。`],
            [`The ${word} has a zipper.`, `${meaning}有拉链。`],
            [`I match my ${word} with shoes.`, `我把${meaning}和鞋子搭配。`],
            [`The ${word} is very comfortable.`, `${meaning}非常舒服。`],
            [`I wear the ${word} on sunny days.`, `晴天我穿${meaning}。`]
        ],
        room: [
            [`I tidy up my ${word} every day.`, `我每天整理我的${meaning}。`],
            [`The ${word} smells fresh and clean.`, `${meaning}闻起来清新干净。`],
            [`I do homework in the ${word}.`, `我在${meaning}里做作业。`],
            [`The ${word} has bright lights.`, `${meaning}有明亮的灯。`],
            [`I play toys in the ${word}.`, `我在${meaning}里玩玩具。`],
            [`The ${word} is quiet at night.`, `晚上${meaning}很安静。`],
            [`I sleep in the ${word} at nine.`, `我九点在${meaning}里睡觉。`],
            [`The ${word} has a big mirror.`, `${meaning}有一面大镜子。`],
            [`I read books in the ${word}.`, `我在${meaning}里看书。`],
            [`The ${word} is full of sunshine.`, `${meaning}充满了阳光。`],
            [`I make my bed in the ${word}.`, `我在${meaning}里整理床铺。`],
            [`The ${word} door is always open.`, `${meaning}的门总是开着。`],
            [`I put flowers in the ${word}.`, `我在${meaning}里放花。`],
            [`The ${word} is my favorite place.`, `${meaning}是我最喜欢的地方。`],
            [`I watch TV in the ${word}.`, `我在${meaning}里看电视。`],
            [`The ${word} has soft carpet.`, `${meaning}有柔软的地毯。`],
            [`I keep my toys in the ${word}.`, `我把玩具放在${meaning}里。`],
            [`The ${word} is cool in summer.`, `夏天${meaning}很凉快。`],
            [`I paint pictures in the ${word}.`, `我在${meaning}里画画。`],
            [`The ${word} is warm and cozy.`, `${meaning}温暖又舒适。`]
        ],
        time: [
            [`The sun rises in the ${word}.`, `太阳在${meaning}升起。`],
            [`I eat breakfast during the ${word}.`, `我在${meaning}吃早餐。`],
            [`The birds sing in the ${word}.`, `鸟儿在${meaning}唱歌。`],
            [`I feel sleepy in the ${word}.`, `我在${meaning}感到困倦。`],
            [`The stars shine at ${word}.`, `星星在${meaning}闪烁。`],
            [`I play outside in the ${word}.`, `我在${meaning}在外面玩。`],
            [`The moon is bright at ${word}.`, `月亮在${meaning}很亮。`],
            [`I do homework in the ${word}.`, `我在${meaning}做作业。`],
            [`The city is busy in the ${word}.`, `城市在${meaning}很繁忙。`],
            [`I wake up early in the ${word}.`, `我在${meaning}醒得很早。`],
            [`The shop closes in the ${word}.`, `商店在${meaning}关门。`],
            [`I read stories at ${word}.`, `我在${meaning}读故事。`],
            [`The rain stops in the ${word}.`, `雨在${meaning}停了。`],
            [`I take a walk in the ${word}.`, `我在${meaning}散步。`],
            [`The school bell rings at ${word}.`, `学校在${meaning}打铃。`],
            [`I drink tea in the ${word}.`, `我在${meaning}喝茶。`],
            [`The flowers open in the ${word}.`, `花在${meaning}开放。`],
            [`I have dinner with family at ${word}.`, `我在${meaning}和家人吃晚饭。`],
            [`The traffic is heavy in the ${word}.`, `${meaning}交通很拥挤。`],
            [`I go to bed early at ${word}.`, `我在${meaning}早睡。`]
        ],
        adj: [
            [`The mountain is very ${word}.`, `山非常${meaning}。`],
            [`I feel ${word} after running.`, `跑步后我感到${meaning}。`],
            [`The room is too ${word} for me.`, `房间对我来说太${meaning}了。`],
            [`The ${word} dog runs very fast.`, `${meaning}的狗跑得很快。`],
            [`My bag is not ${word} anymore.`, `我的书包不再${meaning}了。`],
            [`The water tastes ${word} today.`, `今天水尝起来${meaning}。`],
            [`The road is ${word} and straight.`, `路又${meaning}又直。`],
            [`I am ${word} when I see snow.`, `我看到雪时感到${meaning}。`],
            [`The ${word} book is hard to read.`, `${meaning}的书很难读。`],
            [`Her voice sounds very ${word}.`, `她的声音听起来很${meaning}。`],
            [`The ${word} room makes me sleepy.`, `${meaning}的房间让我想睡觉。`],
            [`The old house looks ${word}.`, `老房子看起来${meaning}。`],
            [`I am ${word} after eating lunch.`, `吃完午饭后我${meaning}。`],
            [`The ${word} wind blows my hat off.`, `${meaning}的风把我的帽子吹掉了。`],
            [`This math problem is ${word}.`, `这道数学题很${meaning}。`],
            [`The soup is too ${word} to drink.`, `汤太${meaning}了，没法喝。`],
            [`The ${word} sun hurts my eyes.`, `${meaning}的太阳刺我的眼睛。`],
            [`I wear a ${word} coat in winter.`, `冬天我穿一件${meaning}的外套。`],
            [`The baby looks ${word} and happy.`, `宝宝看起来${meaning}又开心。`],
            [`The room becomes ${word} at night.`, `晚上房间变得${meaning}。`]
        ],
        place: [
            [`I visit ${word} every Sunday.`, `我每个星期天去${meaning}。`],
            [`${word} is crowded on holidays.`, `${meaning}在假日很拥挤。`],
            [`I buy books at ${word}.`, `我在${meaning}买书。`],
            [`${word} is open until nine.`, `${meaning}营业到九点。`],
            [`I meet my friend at ${word}.`, `我在${meaning}见朋友。`],
            [`${word} has many visitors.`, `${meaning}有很多游客。`],
            [`I take photos at ${word}.`, `我在${meaning}拍照。`],
            [`${word} is far from my home.`, `${meaning}离我家很远。`],
            [`I eat noodles at ${word}.`, `我在${meaning}吃面条。`],
            [`${word} is quiet and clean.`, `${meaning}安静又干净。`],
            [`I walk around ${word}.`, `我绕着${meaning}走。`],
            [`${word} sells fresh fruit.`, `${meaning}卖新鲜水果。`],
            [`I wait for mom at ${word}.`, `我在${meaning}等妈妈。`],
            [`${word} has a nice view.`, `${meaning}有很好的景色。`],
            [`I send letters at ${word}.`, `我在${meaning}寄信。`],
            [`${word} is next to the bank.`, `${meaning}在银行旁边。`],
            [`I watch movies at ${word}.`, `我在${meaning}看电影。`],
            [`${word} is my favorite spot.`, `${meaning}是我最喜欢的地方。`],
            [`I buy medicine at ${word}.`, `我在${meaning}买药。`],
            [`${word} closes on Mondays.`, `${meaning}星期一关门。`]
        ],
        sport: [
            [`I play ${word} with my classmates.`, `我和同学打${meaning}。`],
            [`The ${word} game is very exciting.`, `${meaning}比赛非常刺激。`],
            [`I practice ${word} every weekend.`, `我每个周末练习${meaning}。`],
            [`The ${word} ball is round.`, `${meaning}球是圆的。`],
            [`I watch ${word} on TV.`, `我在电视上看${meaning}。`],
            [`The ${word} court is very big.`, `${meaning}场很大。`],
            [`I wear special shoes for ${word}.`, `我穿专门的鞋子打${meaning}。`],
            [`The ${word} team wins the game.`, `${meaning}队赢了比赛。`],
            [`I learn ${word} at school.`, `我在学校学${meaning}。`],
            [`The ${word} match starts at three.`, `${meaning}比赛三点开始。`],
            [`I run fast when I play ${word}.`, `我打${meaning}时跑得很快。`],
            [`The ${word} net is very high.`, `${meaning}网很高。`],
            [`I drink water after ${word}.`, `打完${meaning}后我喝水。`],
            [`The ${word} coach teaches us well.`, `${meaning}教练教得很好。`],
            [`I jump high in ${word}.`, `我打${meaning}时跳得很高。`],
            [`The ${word} field is green.`, `${meaning}场地是绿色的。`],
            [`I like winter ${word} best.`, `我最喜欢冬季${meaning}。`],
            [`The ${word} racket is light.`, `${meaning}球拍很轻。`],
            [`I score a goal in ${word}.`, `我在${meaning}中进了一个球。`],
            [`The ${word} pool is very clean.`, `${meaning}池很干净。`]
        ],
        job: [
            [`The ${word} helps sick people.`, `${meaning}帮助生病的人。`],
            [`I want to be a ${word} when I grow up.`, `我长大后想成为一名${meaning}。`],
            [`The ${word} wears a white coat.`, `${meaning}穿白大褂。`],
            [`I see the ${word} every day.`, `我每天看到${meaning}。`],
            [`The ${word} works very hard.`, `${meaning}工作很努力。`],
            [`I thank the ${word} for helping me.`, `我感谢${meaning}帮助我。`],
            [`The ${word} drives a big car.`, `${meaning}开一辆大汽车。`],
            [`I talk to the ${word} politely.`, `我礼貌地和${meaning}说话。`],
            [`The ${word} cooks yummy food.`, `${meaning}做好吃的食物。`],
            [`I want to thank the ${word}.`, `我想感谢${meaning}。`],
            [`The ${word} uses special tools.`, `${meaning}使用特殊的工具。`],
            [`I meet the ${word} at the hospital.`, `我在医院见到${meaning}。`],
            [`The ${word} protects our city.`, `${meaning}保护我们的城市。`],
            [`I read about the ${word} in books.`, `我在书上读到关于${meaning}的事。`],
            [`The ${word} wakes up very early.`, `${meaning}起得很早。`],
            [`I draw a picture of the ${word}.`, `我画了一幅${meaning}的画。`],
            [`The ${word} teaches us many things.`, `${meaning}教我们很多东西。`],
            [`I want to give flowers to the ${word}.`, `我想给${meaning}送花。`],
            [`The ${word} wears a uniform.`, `${meaning}穿制服。`],
            [`I say hello to the ${word}.`, `我向${meaning}问好。`]
        ],
        weather: [
            [`The sky is ${word} and clear.`, `天空${meaning}又晴朗。`],
            [`I wear a coat when it is ${word}.`, `天气${meaning}时我穿外套。`],
            [`The children play outside in ${word} weather.`, `孩子们在${meaning}的天气里在外面玩。`],
            [`I like to sleep when it is ${word}.`, `天气${meaning}时我喜欢睡觉。`],
            [`The flowers look beautiful in ${word} days.`, `花在${meaning}的日子里看起来很美。`],
            [`We stay home when it is ${word}.`, `天气${meaning}时我们待在家里。`],
            [`The road is wet because it is ${word}.`, `路湿了因为天气${meaning}。`],
            [`I take an umbrella when it is ${word}.`, `天气${meaning}时我带伞。`],
            [`The birds sing loudly on ${word} days.`, `鸟儿在${meaning}的日子里大声唱歌。`],
            [`I feel happy when the weather is ${word}.`, `天气${meaning}时我感到开心。`],
            [`The ${word} wind blows the leaves away.`, `${meaning}的风把树叶吹走了。`],
            [`I drink hot tea on ${word} mornings.`, `${meaning}的早晨我喝热茶。`],
            [`The grass is green after ${word} rain.`, `${meaning}雨后草是绿色的。`],
            [`I can see a rainbow after the ${word} stops.`, `${meaning}停后我能看到彩虹。`],
            [`The ${word} snow covers the ground.`, `${meaning}的雪覆盖大地。`],
            [`I build a snowman on ${word} days.`, `${meaning}的日子我堆雪人。`],
            [`The ${word} clouds move fast.`, `${meaning}的云移动得很快。`],
            [`I wear boots when it is ${word}.`, `天气${meaning}时我穿靴子。`],
            [`The ${word} sun makes me warm.`, `${meaning}的阳光让我暖和。`],
            [`I love the fresh air on ${word} days.`, `我喜欢${meaning}日子的新鲜空气。`]
        ],
        feeling: [
            [`I feel ${word} when I get a gift.`, `收到礼物时我感到${meaning}。`],
            [`The movie makes me feel ${word}.`, `这部电影让我感到${meaning}。`],
            [`I look ${word} because I am tired.`, `我看起来${meaning}，因为我很累。`],
            [`The ${word} boy sits in the corner.`, `${meaning}的男孩坐在角落里。`],
            [`I am too ${word} to finish homework.`, `我太${meaning}了，做不完作业。`],
            [`The good news makes everyone ${word}.`, `好消息让每个人都${meaning}。`],
            [`I feel ${word} before the exam.`, `考试前我感到${meaning}。`],
            [`The story has a ${word} ending.`, `故事有一个${meaning}的结局。`],
            [`I am ${word} about the trip tomorrow.`, `我对明天的旅行感到${meaning}。`],
            [`The loud noise makes me ${word}.`, `巨大的噪音让我感到${meaning}。`],
            [`I feel ${word} when it rains all day.`, `整天下雨时我感到${meaning}。`],
            [`The baby looks ${word} and sleepy.`, `宝宝看起来${meaning}又困。`],
            [`I am ${word} to see my old friend.`, `见到老朋友我很${meaning}。`],
            [`The dark room makes me ${word}.`, `黑暗的房间让我感到${meaning}。`],
            [`I feel ${word} after winning the game.`, `赢了比赛后我感到${meaning}。`],
            [`The long walk makes me ${word}.`, `长途步行让我感到${meaning}。`],
            [`I am ${word} that you are here.`, `你在这里我很${meaning}。`],
            [`The scary movie makes her ${word}.`, `恐怖片让她${meaning}。`],
            [`I feel ${word} when I help others.`, `帮助别人时我感到${meaning}。`],
            [`The surprise party makes mom ${word}.`, `惊喜派对让妈妈${meaning}。`]
        ],
        verb: [
            [`I ${word} carefully on the road.`, `我在路上小心地${meaning}。`],
            [`Please ${word} before you leave.`, `离开前请${meaning}。`],
            [`I like to ${word} after school.`, `我喜欢放学后${meaning}。`],
            [`The dog ${word}s faster than me.`, `狗${meaning}得比我快。`],
            [`I ${word} to the music happily.`, `我开心地跟着音乐${meaning}。`],
            [`Don't ${word} too loudly, please.`, `请不要${meaning}得太大声。`],
            [`I ${word} every day to keep healthy.`, `我每天${meaning}来保持健康。`],
            [`The teacher asks us to ${word}.`, `老师让我们${meaning}。`],
            [`I ${word} when I am excited.`, `我兴奋时${meaning}。`],
            [`Let's ${word} before dinner time.`, `晚饭前让我们${meaning}吧。`],
            [`The bird ${word}s in the blue sky.`, `鸟在蓝天上${meaning}。`],
            [`I ${word} to help my mom cook.`, `我${meaning}帮妈妈做饭。`],
            [`The baby tries to ${word} alone.`, `宝宝试着独自${meaning}。`],
            [`I ${word} because I am very happy.`, `我${meaning}，因为我很开心。`],
            [`Please ${word} to the teacher politely.`, `请礼貌地${meaning}老师。`],
            [`I ${word} when the bell rings.`, `铃响时我${meaning}。`],
            [`The cat ${word}s up the tall tree.`, `猫${meaning}上高高的树。`],
            [`I ${word} with my best friend daily.`, `我每天和最好的朋友一起${meaning}。`],
            [`The fish ${word} in the cold water.`, `鱼在冷水里${meaning}。`],
            [`I ${word} before going to bed.`, `睡觉前我${meaning}。`]
        ],
        abstract: [
            [`${word} is very important in life.`, `${meaning}在生活中非常重要。`],
            [`I learn about ${word} at school.`, `我在学校学习关于${meaning}。`],
            [`We need more ${word} in the world.`, `世界上需要更多${meaning}。`],
            [`The ${word} helps us grow.`, `${meaning}帮助我们成长。`],
            [`I understand the ${word} of hard work.`, `我理解努力${meaning}。`],
            [`${word} makes people happy.`, `${meaning}让人开心。`],
            [`I have a lot of ${word}.`, `我有很多${meaning}。`],
            [`The ${word} of this story is clear.`, `这个故事的${meaning}很清楚。`],
            [`We share ${word} with each other.`, `我们互相分享${meaning}。`],
            [`I feel the ${word} of friendship.`, `我感受到友谊的${meaning}。`],
            [`${word} changes everything around us.`, `${meaning}改变了我们周围的一切。`],
            [`The teacher explains the ${word} to us.`, `老师向我们解释${meaning}。`],
            [`I believe in the power of ${word}.`, `我相信${meaning}的力量。`],
            [`${word} brings us together.`, `${meaning}让我们团结在一起。`],
            [`I read a book about ${word}.`, `我读了一本关于${meaning}的书。`],
            [`The ${word} of nature is amazing.`, `大自然的${meaning}令人惊叹。`],
            [`We should respect every ${word}.`, `我们应该尊重每一个${meaning}。`],
            [`I discover the ${word} of learning.`, `我发现学习的${meaning}。`],
            [`${word} gives me hope.`, `${meaning}给我希望。`],
            [`The ${word} of love is everywhere.`, `爱的${meaning}无处不在。`]
        ]
    };

    // 随机打乱后选取 5 句
    const list = all[category] || all.abstract;
    const shuffled = [...list].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 5).map(([en, cn]) => ({ en, cn }));
}

const grades = {
    grade1: [
        // 颜色 10
        ['red','/red/','红色','🔴','color'], ['blue','/bluː/','蓝色','🔵','color'],
        ['green','/ɡriːn/','绿色','🟢','color'], ['yellow','/ˈjel.əʊ/','黄色','🟡','color'],
        ['black','/blæk/','黑色','⚫','color'], ['white','/waɪt/','白色','⚪','color'],
        ['pink','/pɪŋk/','粉色','🩷','color'], ['purple','/ˈpɜː.pəl/','紫色','🟣','color'],
        ['orange','/ˈɒr.ɪndʒ/','橙色','🟠','color'], ['brown','/braʊn/','棕色','🟤','color'],
        // 数字 10
        ['one','/wʌn/','一','1️⃣','number'], ['two','/tuː/','二','2️⃣','number'],
        ['three','/θriː/','三','3️⃣','number'], ['four','/fɔːr/','四','4️⃣','number'],
        ['five','/faɪv/','五','5️⃣','number'], ['six','/sɪks/','六','6️⃣','number'],
        ['seven','/ˈsev.ən/','七','7️⃣','number'], ['eight','/eɪt/','八','8️⃣','number'],
        ['nine','/naɪn/','九','9️⃣','number'], ['ten','/ten/','十','🔟','number'],
        // 动物 15
        ['cat','/kæt/','猫','🐱','animal'], ['dog','/dɒɡ/','狗','🐕','animal'],
        ['bird','/bɜːd/','鸟','🐦','animal'], ['fish','/fɪʃ/','鱼','🐟','animal'],
        ['rabbit','/ˈræb.ɪt/','兔子','🐰','animal'], ['duck','/dʌk/','鸭子','🦆','animal'],
        ['pig','/pɪɡ/','猪','🐷','animal'], ['cow','/kaʊ/','牛','🐮','animal'],
        ['horse','/hɔːs/','马','🐴','animal'], ['sheep','/ʃiːp/','羊','🐑','animal'],
        ['chicken','/ˈtʃɪk.ɪn/','鸡','🐔','animal'], ['mouse','/maʊs/','老鼠','🐭','animal'],
        ['frog','/frɒɡ/','青蛙','🐸','animal'], ['bee','/biː/','蜜蜂','🐝','animal'],
        ['butterfly','/ˈbʌt.ə.flaɪ/','蝴蝶','🦋','animal'],
        // 食物 15
        ['apple','/ˈæp.əl/','苹果','🍎','food'], ['banana','/bəˈnɑː.nə/','香蕉','🍌','food'],
        ['grape','/ɡreɪp/','葡萄','🍇','food'], ['watermelon','/ˈwɔː.təˌmel.ən/','西瓜','🍉','food'],
        ['strawberry','/ˈstrɔː.bər.i/','草莓','🍓','food'], ['egg','/eɡ/','鸡蛋','🥚','food'],
        ['bread','/bred/','面包','🍞','food'], ['milk','/mɪlk/','牛奶','🥛','food'],
        ['rice','/raɪs/','米饭','🍚','food'], ['cake','/keɪk/','蛋糕','🎂','food'],
        ['candy','/ˈkæn.di/','糖果','🍬','food'], ['ice cream','/ˌaɪs ˈkriːm/','冰淇淋','🍦','food'],
        ['noodle','/ˈnuː.dəl/','面条','🍜','food'], ['meat','/miːt/','肉','🍖','food'],
        ['juice','/dʒuːs/','果汁','🧃','food'],
        // 家庭 8
        ['mother','/ˈmʌð.ər/','妈妈','👩','family'], ['father','/ˈfɑː.ðər/','爸爸','👨','family'],
        ['brother','/ˈbrʌð.ər/','兄弟','👦','family'], ['sister','/ˈsɪs.tər/','姐妹','👧','family'],
        ['grandma','/ˈɡræn.mɑː/','奶奶','👵','family'], ['grandpa','/ˈɡræn.pɑː/','爷爷','👴','family'],
        ['baby','/ˈbeɪ.bi/','宝宝','👶','family'], ['family','/ˈfæm.əl.i/','家庭','👨‍👩‍👧‍👦','family'],
        // 身体 10
        ['head','/hed/','头','👤','body'], ['eye','/aɪ/','眼睛','👁️','body'],
        ['ear','/ɪər/','耳朵','👂','body'], ['nose','/nəʊz/','鼻子','👃','body'],
        ['mouth','/maʊθ/','嘴巴','👄','body'], ['face','/feɪs/','脸','😊','body'],
        ['hand','/hænd/','手','✋','body'], ['arm','/ɑːm/','手臂','💪','body'],
        ['leg','/leɡ/','腿','🦵','body'], ['foot','/fʊt/','脚','🦶','body'],
        // 物品 12
        ['book','/bʊk/','书','📖','item'], ['pen','/pen/','钢笔','🖊️','item'],
        ['pencil','/ˈpen.səl/','铅笔','✏️','item'], ['bag','/bæɡ/','书包','🎒','item'],
        ['chair','/tʃeər/','椅子','🪑','item'], ['table','/ˈteɪ.bəl/','桌子','🪑','item'],
        ['bed','/bed/','床','🛏️','item'], ['door','/dɔːr/','门','🚪','item'],
        ['window','/ˈwɪn.dəʊ/','窗户','🪟','item'], ['clock','/klɒk/','时钟','⏰','item'],
        ['toy','/tɔɪ/','玩具','🧸','item'], ['ball','/bɔːl/','球','⚽','item'],
        // 自然 10
        ['sun','/sʌn/','太阳','☀️','nature'], ['moon','/muːn/','月亮','🌙','nature'],
        ['star','/stɑːr/','星星','⭐','nature'], ['cloud','/klaʊd/','云','☁️','nature'],
        ['rain','/reɪn/','雨','🌧️','nature'], ['snow','/snəʊ/','雪','❄️','nature'],
        ['tree','/triː/','树','🌳','nature'], ['flower','/ˈflaʊ.ər/','花','🌸','nature'],
        ['grass','/ɡrɑːs/','草','🌱','nature'], ['sky','/skaɪ/','天空','🌤️','nature'],
        // 动作 10
        ['run','/rʌn/','跑','🏃','action'], ['jump','/dʒʌmp/','跳','🦘','action'],
        ['walk','/wɔːk/','走','🚶','action'], ['eat','/iːt/','吃','🍽️','action'],
        ['drink','/drɪŋk/','喝','🥤','action'], ['sleep','/sliːp/','睡觉','😴','action'],
        ['play','/pleɪ/','玩','🎮','action'], ['sing','/sɪŋ/','唱歌','🎤','action'],
        ['dance','/dɑːns/','跳舞','💃','action'], ['swim','/swɪm/','游泳','🏊','action']
    ],

    grade2: [
        // 学校 12
        ['school','/skuːl/','学校','🏫','school'], ['classroom','/ˈklɑːs.ruːm/','教室','🏫','room'],
        ['teacher','/ˈtiː.tʃər/','老师','👨‍🏫','job'], ['student','/ˈstjuː.dənt/','学生','🧑‍🎓','job'],
        ['desk','/desk/','书桌','🪑','item'], ['blackboard','/ˈblæk.bɔːd/','黑板','⬛','item'],
        ['eraser','/ɪˈreɪ.zər/','橡皮','🧼','item'], ['ruler','/ˈruː.lər/','尺子','📏','item'],
        ['crayon','/ˈkreɪ.ən/','蜡笔','🖍️','item'], ['scissors','/ˈsɪz.əz/','剪刀','✂️','item'],
        ['paper','/ˈpeɪ.pər/','纸','📄','item'], ['lesson','/ˈles.ən/','课','📚','school'],
        // 交通 10
        ['bus','/bʌs/','公交车','🚌','transport'], ['car','/kɑːr/','汽车','🚗','transport'],
        ['bike','/baɪk/','自行车','🚲','transport'], ['train','/treɪn/','火车','🚂','transport'],
        ['plane','/pleɪn/','飞机','✈️','transport'], ['boat','/bəʊt/','小船','🚤','transport'],
        ['ship','/ʃɪp/','轮船','🚢','transport'], ['truck','/trʌk/','卡车','🚚','transport'],
        ['taxi','/ˈtæk.si/','出租车','🚕','transport'], ['subway','/ˈsʌb.weɪ/','地铁','🚇','transport'],
        // 食物进阶 10
        ['breakfast','/ˈbrek.fəst/','早餐','🍳','food'], ['lunch','/lʌntʃ/','午餐','🍱','food'],
        ['dinner','/ˈdɪn.ər/','晚餐','🍽️','food'], ['vegetable','/ˈvedʒ.tə.bəl/','蔬菜','🥬','food'],
        ['fruit','/fruːt/','水果','🍎','food'], ['soup','/suːp/','汤','🥣','food'],
        ['hamburger','/ˈhæm.bɜː.ɡər/','汉堡包','🍔','food'], ['sandwich','/ˈsæn.wɪdʒ/','三明治','🥪','food'],
        ['pizza','/ˈpiːt.sə/','披萨','🍕','food'], ['noodle','/ˈnuː.dəl/','面条','🍜','food'],
        // 动物进阶 10
        ['elephant','/ˈel.ɪ.fənt/','大象','🐘','animal'], ['tiger','/ˈtaɪ.ɡər/','老虎','🐯','animal'],
        ['lion','/ˈlaɪ.ən/','狮子','🦁','animal'], ['bear','/beər/','熊','🐻','animal'],
        ['monkey','/ˈmʌŋ.ki/','猴子','🐵','animal'], ['panda','/ˈpæn.də/','熊猫','🐼','animal'],
        ['giraffe','/dʒɪˈrɑːf/','长颈鹿','🦒','animal'], ['zebra','/ˈziː.brə/','斑马','🦓','animal'],
        ['snake','/sneɪk/','蛇','🐍','animal'], ['fox','/fɒks/','狐狸','🦊','animal'],
        // 衣物 10
        ['shirt','/ʃɜːt/','衬衫','👕','clothes'], ['pants','/pænts/','裤子','👖','clothes'],
        ['dress','/dres/','连衣裙','👗','clothes'], ['skirt','/skɜːt/','裙子','👗','clothes'],
        ['coat','/kəʊt/','外套','🧥','clothes'], ['hat','/hæt/','帽子','🎩','clothes'],
        ['shoe','/ʃuː/','鞋子','👟','clothes'], ['sock','/sɒk/','袜子','🧦','clothes'],
        ['jacket','/ˈdʒæk.ɪt/','夹克','🧥','clothes'], ['sweater','/ˈswet.ər/','毛衣','🧶','clothes'],
        // 家居 10
        ['room','/ruːm/','房间','🚪','room'], ['kitchen','/ˈkɪtʃ.ɪn/','厨房','🍳','room'],
        ['bathroom','/ˈbæθ.ruːm/','浴室','🛁','room'], ['bedroom','/ˈbed.ruːm/','卧室','🛏️','room'],
        ['garden','/ˈɡɑː.dən/','花园','🌻','nature'], ['wall','/wɔːl/','墙','','room'],
        ['floor','/flɔːr/','地板','🏠','room'], ['TV','/ˌtiː ˈviː/','电视','📺','item'],
        ['phone','/fəʊn/','电话','📱','item'], ['computer','/kəmˈpjuː.tər/','电脑','💻','item'],
        // 自然进阶 8
        ['mountain','/ˈmaʊn.tɪn/','山','⛰️','nature'], ['river','/ˈrɪv.ər/','河流','🏞️','nature'],
        ['lake','/leɪk/','湖','🏞️','nature'], ['sea','/siː/','大海','🌊','nature'],
        ['beach','/biːtʃ/','海滩','🏖️','nature'], ['forest','/ˈfɒr.ɪst/','森林','🌲','nature'],
        ['wind','/wɪnd/','风','💨','nature'], ['fire','/ˈfaɪ.ər/','火','🔥','nature'],
        // 时间 7
        ['morning','/ˈmɔː.nɪŋ/','早上','🌅','time'], ['afternoon','/ˌɑːf.təˈnuːn/','下午','🌤️','time'],
        ['evening','/ˈiːv.nɪŋ/','晚上','🌆','time'], ['night','/naɪt/','夜晚','🌃','time'],
        ['today','/təˈdeɪ/','今天','📅','time'], ['tomorrow','/təˈmɒr.əʊ/','明天','📅','time'],
        ['week','/wiːk/','星期','📆','time'],
        // 形容词 12
        ['big','/bɪɡ/','大的','⬜','adj'], ['small','/smɔːl/','小的','⬜','adj'],
        ['long','/lɒŋ/','长的','📏','adj'], ['short','/ʃɔːt/','短的','📏','adj'],
        ['tall','/tɔːl/','高的','📏','adj'], ['fat','/fæt/','胖的','⬜','adj'],
        ['thin','/θɪn/','瘦的','⬜','adj'], ['hot','/hɒt/','热的','🌡️','adj'],
        ['cold','/kəʊld/','冷的','🧊','adj'], ['new','/njuː/','新的','✨','adj'],
        ['old','/əʊld/','旧的','⬜','adj'], ['good','/ɡʊd/','好的','👍','adj'],
        // 其他 11
        ['friend','/frend/','朋友','👫','family'], ['neighbor','/ˈneɪ.bər/','邻居','🏠','family'],
        ['gift','/ɡɪft/','礼物','🎁','item'], ['money','/ˈmʌn.i/','钱','💰','item'],
        ['photo','/ˈfəʊ.təʊ/','照片','📷','item'], ['music','/ˈmjuː.zɪk/','音乐','🎵','item'],
        ['story','/ˈstɔː.ri/','故事','📖','item'], ['game','/ɡeɪm/','游戏','🎮','item'],
        ['sport','/spɔːt/','运动','⚽','item'], ['art','/ɑːt/','美术','🎨','item'],
        ['map','/mæp/','地图','🗺️','item']
    ],

    grade3: [
        // 学科 8
        ['Chinese','/ˌtʃaɪˈniːz/','语文','🇨🇳','school'], ['English','/ˈɪŋ.ɡlɪʃ/','英语','🇬🇧','school'],
        ['math','/mæθ/','数学','🔢','school'], ['science','/ˈsaɪ.əns/','科学','🔬','school'],
        ['art','/ɑːt/','美术','🎨','school'], ['music','/ˈmjuː.zɪk/','音乐','🎵','school'],
        ['PE','/ˌpiː ˈiː/','体育','🏃','school'], ['history','/ˈhɪs.tər.i/','历史','📜','school'],
        // 运动 12
        ['football','/ˈfʊt.bɔːl/','足球','⚽','sport'], ['basketball','/ˈbɑː.skɪt.bɔːl/','篮球','🏀','sport'],
        ['volleyball','/ˈvɒl.i.bɔːl/','排球','🏐','sport'], ['tennis','/ˈten.ɪs/','网球','🎾','sport'],
        ['badminton','/ˈbæd.mɪn.tən/','羽毛球','🏸','sport'], ['ping-pong','/ˈpɪŋ.pɒŋ/','乒乓球','🏓','sport'],
        ['baseball','/ˈbeɪs.bɔːl/','棒球','⚾','sport'], ['swimming','/ˈswɪm.ɪŋ/','游泳','🏊','sport'],
        ['running','/ˈrʌn.ɪŋ/','跑步','🏃','sport'], ['jumping','/ˈdʒʌm.pɪŋ/','跳跃','🦘','sport'],
        ['skating','/ˈskeɪ.tɪŋ/','滑冰','⛸️','sport'], ['skiing','/ˈskiː.ɪŋ/','滑雪','🎿','sport'],
        // 职业 10
        ['doctor','/ˈdɒk.tər/','医生','👨‍⚕️','job'], ['nurse','/nɜːs/','护士','👩‍⚕️','job'],
        ['driver','/ˈdraɪ.vər/','司机','🚕','job'], ['farmer','/ˈfɑː.mər/','农民','👨‍🌾','job'],
        ['cook','/kʊk/','厨师','👨‍🍳','job'], ['worker','/ˈwɜː.kər/','工人','👷','job'],
        ['police','/pəˈliːs/','警察','👮','job'], ['fireman','/ˈfaɪə.mən/','消防员','👨‍🚒','job'],
        ['scientist','/ˈsaɪ.ən.tɪst/','科学家','👨‍🔬','job'], ['artist','/ˈɑː.tɪst/','艺术家','👨‍🎨','job'],
        // 地点 12
        ['hospital','/ˈhɒs.pɪ.təl/','医院','🏥','place'], ['supermarket','/ˈsuː.pəˌmɑː.kɪt/','超市','🛒','place'],
        ['restaurant','/ˈres.tər.ɒnt/','餐厅','🍽️','place'], ['library','/ˈlaɪ.brer.i/','图书馆','📚','place'],
        ['cinema','/ˈsɪn.ə.mə/','电影院','🎬','place'], ['park','/pɑːk/','公园','🌳','place'],
        ['zoo','/zuː/','动物园','🦁','place'], ['museum','/mjuːˈziː.əm/','博物馆','🏛️','place'],
        ['bank','/bæŋk/','银行','🏦','place'], ['post office','/ˈpəʊst ˌɒf.ɪs/','邮局','📮','place'],
        ['hotel','/həʊˈtel/','酒店','🏨','place'], ['station','/ˈsteɪ.ʃən/','车站','🚉','place'],
        // 天气季节 8
        ['weather','/ˈweð.ər/','天气','🌤️','weather'], ['season','/ˈsiː.zən/','季节','🍂','weather'],
        ['spring','/sprɪŋ/','春天','🌸','weather'], ['summer','/ˈsʌm.ər/','夏天','☀️','weather'],
        ['autumn','/ˈɔː.təm/','秋天','🍁','weather'], ['winter','/ˈwɪn.tər/','冬天','❄️','weather'],
        ['sunny','/ˈsʌn.i/','晴朗的','☀️','weather'], ['rainy','/ˈreɪ.ni/','下雨的','🌧️','weather'],
        // 情绪 10
        ['happy','/ˈhæp.i/','开心的','😊','feeling'], ['sad','/sæd/','难过的','😢','feeling'],
        ['angry','/ˈæŋ.ɡri/','生气的','😠','feeling'], ['tired','/ˈtaɪəd/','累的','😴','feeling'],
        ['hungry','/ˈhʌŋ.ɡri/','饿的','🤤','feeling'], ['thirsty','/ˈθɜː.sti/','渴的','🥤','feeling'],
        ['bored','/bɔːd/','无聊的','😐','feeling'], ['excited','/ɪkˈsaɪ.tɪd/','兴奋的','🤩','feeling'],
        ['worried','/ˈwʌr.id/','担心的','😟','feeling'], ['surprised','/səˈpraɪzd/','惊讶的','😲','feeling'],
        // 形容词进阶 12
        ['beautiful','/ˈbjuː.tɪ.fəl/','美丽的','🌺','adj'], ['ugly','/ˈʌɡ.li/','丑陋的','🤢','adj'],
        ['clean','/kliːn/','干净的','✨','adj'], ['dirty','/ˈdɜː.ti/','脏的','🦠','adj'],
        ['easy','/ˈiː.zi/','容易的','👍','adj'], ['difficult','/ˈdɪf.ɪ.kəlt/','困难的','🤯','adj'],
        ['fast','/fɑːst/','快的','💨','adj'], ['slow','/sləʊ/','慢的','🐢','adj'],
        ['early','/ˈɜː.li/','早的','🌅','adj'], ['late','/leɪt/','晚的','🌃','adj'],
        ['quiet','/ˈkwaɪ.ət/','安静的','🤫','adj'], ['noisy','/ˈnɔɪ.zi/','吵闹的','📢','adj'],
        // 动词进阶 15
        ['read','/riːd/','阅读','📖','verb'], ['write','/raɪt/','写','✍️','verb'],
        ['draw','/drɔː/','画','🎨','verb'], ['speak','/spiːk/','说','🗣️','verb'],
        ['listen','/ˈlɪs.ən/','听','👂','verb'], ['watch','/wɒtʃ/','看','👀','verb'],
        ['open','/ˈəʊ.pən/','打开','📂','verb'], ['close','/kləʊz/','关闭','📁','verb'],
        ['turn','/tɜːn/','转动','🔄','verb'], ['put','/pʊt/','放','📥','verb'],
        ['take','/teɪk/','拿','🤲','verb'], ['give','/ɡɪv/','给','🎁','verb'],
        ['help','/help/','帮助','🤝','verb'], ['clean','/kliːn/','打扫','🧹','verb'],
        ['wash','/wɒʃ/','洗','🧼','verb'],
        // 其他 13
        ['holiday','/ˈhɒl.ɪ.deɪ/','假期','🏖️','time'], ['birthday','/ˈbɜːθ.deɪ/','生日','🎂','time'],
        ['party','/ˈpɑː.ti/','派对','🎉','item'], ['ticket','/ˈtɪk.ɪt/','票','🎫','item'],
        ['dictionary','/ˈdɪk.ʃən.ər.i/','字典','📖','item'], ['diary','/ˈdaɪ.ər.i/','日记','📓','item'],
        ['email','/ˈiː.meɪl/','电子邮件','📧','item'], ['message','/ˈmes.ɪdʒ/','消息','💬','item'],
        ['hobby','/ˈhɒb.i/','爱好','🎯','item'], ['week','/wiːk/','星期','📆','time'],
        ['month','/mʌnθ/','月份','📅','time'], ['year','/jɪər/','年','📆','time'],
        ['minute','/ˈmɪn.ɪt/','分钟','⏱️','time']
    ],

    grade4: [
        // 国家 8
        ['China','/ˈtʃaɪ.nə/','中国','🇨🇳','place'], ['America','/əˈmer.ɪ.kə/','美国','🇺🇸','place'],
        ['England','/ˈɪŋ.ɡlənd/','英国','🇬🇧','place'], ['Japan','/dʒəˈpæn/','日本','🇯🇵','place'],
        ['France','/frɑːns/','法国','🇫🇷','place'], ['Canada','/ˈkæn.ə.də/','加拿大','🇨🇦','place'],
        ['Australia','/ɒsˈtreɪ.li.ə/','澳大利亚','🇦🇺','place'], ['India','/ˈɪn.di.ə/','印度','🇮🇳','place'],
        // 语言 2
        ['language','/ˈlæŋ.ɡwɪdʒ/','语言','🗣️','abstract'], ['English','/ˈɪŋ.ɡlɪʃ/','英语','🇬🇧','school'],
        // 城市地点 8
        ['city','/ˈsɪt.i/','城市','🏙️','place'], ['village','/ˈvɪl.ɪdʒ/','村庄','🏘️','place'],
        ['town','/taʊn/','城镇','🏘️','place'], ['street','/striːt/','街道','🛣️','place'],
        ['bridge','/brɪdʒ/','桥','🌉','place'], ['building','/ˈbɪl.dɪŋ/','建筑物','🏢','place'],
        ['tower','/ˈtaʊ.ər/','塔','🗼','place'], ['palace','/ˈpæl.ɪs/','宫殿','🏰','place'],
        // 植物 6
        ['plant','/plɑːnt/','植物','🌱','nature'], ['seed','/siːd/','种子','🌰','nature'],
        ['leaf','/liːf/','叶子','🍃','nature'], ['rose','/rəʊz/','玫瑰','🌹','nature'],
        ['bamboo','/bæmˈbuː/','竹子','🎋','nature'], ['forest','/ˈfɒr.ɪst/','森林','🌲','nature'],
        // 健康 10
        ['health','/helθ/','健康','💪','abstract'], ['medicine','/ˈmed.ɪ.sən/','药','💊','item'],
        ['fever','/ˈfiː.vər/','发烧','🤒','feeling'], ['cough','/kɒf/','咳嗽','😷','feeling'],
        ['headache','/ˈhed.eɪk/','头痛','🤕','feeling'], ['toothache','/ˈtuːθ.eɪk/','牙痛','🦷','feeling'],
        ['exercise','/ˈek.sə.saɪz/','锻炼','🏃','sport'], ['diet','/ˈdaɪ.ət/','饮食','🥗','food'],
        ['sleep','/sliːp/','睡眠','😴','action'], ['rest','/rest/','休息','🛋️','action'],
        // 科技 8
        ['Internet','/ˈɪn.tə.net/','互联网','🌐','item'], ['website','/ˈweb.saɪt/','网站','🌐','item'],
        ['password','/ˈpɑːs.wɜːd/','密码','🔑','item'], ['screen','/skriːn/','屏幕','🖥️','item'],
        ['keyboard','/ˈkiː.bɔːd/','键盘','⌨️','item'], ['robot','/ˈrəʊ.bɒt/','机器人','🤖','item'],
        ['machine','/məˈʃiːn/','机器','⚙️','item'], ['technology','/tekˈnɒl.ə.dʒi/','科技','💡','abstract'],
        // 环境 8
        ['pollution','/pəˈluː.ʃən/','污染','🏭','abstract'], ['rubbish','/ˈrʌb.ɪʃ/','垃圾','🗑️','item'],
        ['recycle','/ˌriːˈsaɪ.kəl/','回收','♻️','verb'], ['protect','/prəˈtekt/','保护','🛡️','verb'],
        ['save','/seɪv/','节约','💾','verb'], ['earth','/ɜːθ/','地球','🌍','nature'],
        ['world','/wɜːld/','世界','🌎','nature'], ['ocean','/ˈəʊ.ʃən/','海洋','🌊','nature'],
        // 社交 10
        ['smile','/smaɪl/','微笑','😊','feeling'], ['laugh','/lɑːf/','笑','😂','feeling'],
        ['cry','/kraɪ/','哭','😭','feeling'], ['hug','/hʌɡ/','拥抱','🤗','action'],
        ['thank','/θæŋk/','感谢','🙏','verb'], ['sorry','/ˈsɒr.i/','对不起','😔','feeling'],
        ['welcome','/ˈwel.kəm/','欢迎','👋','verb'], ['hello','/həˈləʊ/','你好','👋','verb'],
        ['goodbye','/ɡʊdˈbaɪ/','再见','👋','verb'], ['please','/pliːz/','请','🙏','verb'],
        // 动词进阶 12
        ['arrive','/əˈraɪv/','到达','📍','verb'], ['leave','/liːv/','离开','🚪','verb'],
        ['return','/rɪˈtɜːn/','返回','🔙','verb'], ['stay','/steɪ/','停留','🛋️','verb'],
        ['travel','/ˈtræv.əl/','旅行','✈️','verb'], ['visit','/ˈvɪz.ɪt/','拜访','🏠','verb'],
        ['invite','/ɪnˈvaɪt/','邀请','📩','verb'], ['join','/dʒɔɪn/','加入','➕','verb'],
        ['share','/ʃeər/','分享','🤝','verb'], ['discuss','/dɪˈskʌs/','讨论','💬','verb'],
        ['agree','/əˈɡriː/','同意','👍','verb'], ['disagree','/ˌdɪs.əˈɡriː/','不同意','👎','verb'],
        // 形容词进阶 12
        ['brave','/breɪv/','勇敢的','🦁','adj'], ['careful','/ˈkeə.fəl/','小心的','⚠️','adj'],
        ['clever','/ˈklev.ər/','聪明的','🧠','adj'], ['foolish','/ˈfuː.lɪʃ/','愚蠢的','🤪','adj'],
        ['honest','/ˈɒn.ɪst/','诚实的','🤝','adj'], ['lazy','/ˈleɪ.zi/','懒惰的','🦥','adj'],
        ['polite','/pəˈlaɪt/','有礼貌的','🙇','adj'], ['rude','/ruːd/','粗鲁的','😤','adj'],
        ['kind','/kaɪnd/','善良的','💝','adj'], ['friendly','/ˈfrend.li/','友好的','🤗','adj'],
        ['busy','/ˈbɪz.i/','忙碌的','💼','adj'], ['free','/friː/','空闲的','🆓','adj'],
        // 其他 12
        ['hobby','/ˈhɒb.i/','爱好','🎯','abstract'], ['interest','/ˈɪn.trəst/','兴趣','💡','abstract'],
        ['dream','/driːm/','梦想','💭','abstract'], ['goal','/ɡəʊl/','目标','🎯','abstract'],
        ['plan','/plæn/','计划','📋','abstract'], ['schedule','/ˈʃedʒ.uːl/','日程表','📅','abstract'],
        ['guest','/ɡest/','客人','🧑','family'], ['host','/həʊst/','主人','👨','family'],
        ['passenger','/ˈpæs.ɪn.dʒər/','乘客','🚌','job'], ['customer','/ˈkʌs.tə.mər/','顾客','🛒','job'],
        ['stranger','/ˈstreɪn.dʒər/','陌生人','🧍','family'], ['temperature','/ˈtem.prə.tʃər/','温度','🌡️','weather']
    ],

    grade5: [
        // 抽象概念 15
        ['freedom','/ˈfriː.dəm/','自由','🕊️','abstract'], ['peace','/piːs/','和平','☮️','abstract'],
        ['love','/lʌv/','爱','❤️','abstract'], ['friendship','/ˈfrend.ʃɪp/','友谊','🤝','abstract'],
        ['trust','/trʌst/','信任','🤝','abstract'], ['respect','/rɪˈspekt/','尊重','🙏','abstract'],
        ['responsibility','/rɪˌspɒn.sɪˈbɪl.ə.ti/','责任','📋','abstract'], ['courage','/ˈkʌr.ɪdʒ/','勇气','🦁','abstract'],
        ['patience','/ˈpeɪ.ʃəns/','耐心','🧘','abstract'], ['hope','/həʊp/','希望','🌈','abstract'],
        ['dream','/driːm/','梦想','💭','abstract'], ['success','/səkˈses/','成功','🏆','abstract'],
        ['failure','/ˈfeɪ.ljər/','失败','😞','abstract'], ['chance','/tʃɑːns/','机会','🎲','abstract'],
        ['choice','/tʃɔɪs/','选择','🔀','abstract'],
        // 形容词进阶 15
        ['amazing','/əˈmeɪ.zɪŋ/','令人惊奇的','🤩','adj'], ['boring','/ˈbɔː.rɪŋ/','无聊的','😴','adj'],
        ['comfortable','/ˈkʌm.fə.tə.bəl/','舒适的','🛋️','adj'], ['dangerous','/ˈdeɪn.dʒər.əs/','危险的','⚠️','adj'],
        ['delicious','/dɪˈlɪʃ.əs/','美味的','😋','adj'], ['excellent','/ˈek.sə.lənt/','极好的','⭐','adj'],
        ['famous','/ˈfeɪ.məs/','著名的','🌟','adj'], ['gentle','/ˈdʒen.təl/','温柔的','🕊️','adj'],
        ['horrible','/ˈhɒr.ə.bəl/','可怕的','😱','adj'], ['incredible','/ɪnˈkred.ə.bəl/','难以置信的','🤯','adj'],
        ['lonely','/ˈləʊn.li/','孤独的','😔','adj'], ['modern','/ˈmɒd.ən/','现代的','🏙️','adj'],
        ['nervous','/ˈnɜː.vəs/','紧张的','😰','adj'], ['ordinary','/ˈɔː.dən.ər.i/','普通的','⬜','adj'],
        ['perfect','/ˈpɜː.fɪkt/','完美的','💯','adj'],
        // 动词进阶 15
        ['admire','/ədˈmaɪər/','钦佩','👏','verb'], ['avoid','/əˈvɔɪd/','避免','🚫','verb'],
        ['celebrate','/ˈsel.ɪ.breɪt/','庆祝','🎉','verb'], ['communicate','/kəˈmjuː.nɪ.keɪt/','交流','💬','verb'],
        ['compare','/kəmˈpeər/','比较','⚖️','verb'], ['complain','/kəmˈpleɪn/','抱怨','😤','verb'],
        ['create','/kriˈeɪt/','创造','✨','verb'], ['damage','/ˈdæm.ɪdʒ/','损坏','💔','verb'],
        ['defend','/dɪˈfend/','保卫','🛡️','verb'], ['describe','/dɪˈskraɪb/','描述','📝','verb'],
        ['discover','/dɪˈskʌv.ər/','发现','🔍','verb'], ['encourage','/ɪnˈkʌr.ɪdʒ/','鼓励','👏','verb'],
        ['explain','/ɪkˈspleɪn/','解释','💡','verb'], ['imagine','/ɪˈmædʒ.ɪn/','想象','🌈','verb'],
        ['suggest','/səˈdʒest/','建议','💡','verb'],
        // 社会文化 10
        ['culture','/ˈkʌl.tʃər/','文化','🎭','abstract'], ['tradition','/trəˈdɪʃ.ən/','传统','🏮','abstract'],
        ['custom','/ˈkʌs.təm/','习俗','🎎','abstract'], ['festival','/ˈfes.tɪ.vəl/','节日','🎊','abstract'],
        ['ceremony','/ˈser.ɪ.mə.ni/','仪式','🎎','abstract'], ['government','/ˈɡʌv.ən.mənt/','政府','🏛️','abstract'],
        ['society','/səˈsaɪ.ə.ti/','社会','🏙️','abstract'], ['community','/kəˈmjuː.nɪ.ti/','社区','🏘️','abstract'],
        ['population','/ˌpɒp.juˈleɪ.ʃən/','人口','👥','abstract'], ['law','/lɔː/','法律','⚖️','abstract'],
        // 自然科学 10
        ['energy','/ˈen.ə.dʒi/','能量','⚡','abstract'], ['gravity','/ˈɡræv.ə.ti/','重力','🍎','abstract'],
        ['magnet','/ˈmæɡ.nət/','磁铁','🧲','item'], ['electricity','/ɪ.lekˈtrɪs.ə.ti/','电','⚡','abstract'],
        ['experiment','/ɪkˈsper.ɪ.mənt/','实验','🧪','abstract'], ['chemical','/ˈkem.ɪ.kəl/','化学品','⚗️','item'],
        ['biology','/baɪˈɒl.ə.dʒi/','生物学','🧬','school'], ['geography','/dʒiˈɒɡ.rə.fi/','地理','🌍','school'],
        ['physics','/ˈfɪz.ɪks/','物理','⚛️','school'], ['chemistry','/ˈkem.ɪs.tri/','化学','⚗️','school'],
        // 其他 25
        ['advantage','/ədˈvɑːn.tɪdʒ/','优势','👍','abstract'], ['disadvantage','/ˌdɪs.ədˈvɑːn.tɪdʒ/','劣势','👎','abstract'],
        ['experience','/ɪkˈspɪə.ri.əns/','经验','💡','abstract'], ['knowledge','/ˈnɒl.ɪdʒ/','知识','📚','abstract'],
        ['skill','/skɪl/','技能','🎯','abstract'], ['ability','/əˈbɪl.ə.ti/','能力','💪','abstract'],
        ['effort','/ˈef.ət/','努力','💦','abstract'], ['progress','/ˈprəʊ.ɡres/','进步','📈','abstract'],
        ['result','/rɪˈzʌlt/','结果','📊','abstract'], ['effect','/ɪˈfekt/','影响','🌊','abstract'],
        ['influence','/ˈɪn.flu.əns/','影响力','👥','abstract'], ['opinion','/əˈpɪn.jən/','意见','💭','abstract'],
        ['attitude','/ˈæt.ɪ.tjuːd/','态度','🧘','abstract'], ['behavior','/bɪˈheɪ.vjər/','行为','🚶','abstract'],
        ['character','/ˈkær.ək.tər/','性格','🎭','abstract'], ['memory','/ˈmem.ər.i/','记忆','🧠','abstract'],
        ['imagination','/ɪˌmædʒ.ɪˈneɪ.ʃən/','想象力','🌈','abstract'], ['wisdom','/ˈwɪz.dəm/','智慧','🦉','abstract'],
        ['confidence','/ˈkɒn.fɪ.dəns/','信心','💪','abstract'], ['pressure','/ˈpreʃ.ər/','压力','😰','abstract'],
        ['stress','/stres/','压力','😫','abstract'], ['challenge','/ˈtʃæl.ɪndʒ/','挑战','🏆','abstract'],
        ['opportunity','/ˌɒp.əˈtʃuː.nɪ.ti/','机会','🚪','abstract'], ['adventure','/ədˈven.tʃər/','冒险','🗺️','abstract'],
        ['journey','/ˈdʒɜː.ni/','旅程','🧳','abstract']
    ],

    grade6: [
        // 学术思维 15
        ['analysis','/əˈnæl.ə.sɪs/','分析','📊','abstract'], ['conclusion','/kənˈkluː.ʒən/','结论','✅','abstract'],
        ['evidence','/ˈev.ɪ.dəns/','证据','🔍','abstract'], ['fact','/fækt/','事实','📋','abstract'],
        ['theory','/ˈθɪə.ri/','理论','📖','abstract'], ['hypothesis','/haɪˈpɒθ.ə.sɪs/','假设','🤔','abstract'],
        ['method','/ˈmeθ.əd/','方法','📋','abstract'], ['process','/ˈprəʊ.ses/','过程','🔄','abstract'],
        ['procedure','/prəˈsiː.dʒər/','程序','📋','abstract'], ['system','/ˈsɪs.təm/','系统','⚙️','abstract'],
        ['structure','/ˈstrʌk.tʃər/','结构','🏗️','abstract'], ['function','/ˈfʌŋk.ʃən/','功能','⚙️','abstract'],
        ['purpose','/ˈpɜː.pəs/','目的','🎯','abstract'], ['reason','/ˈriː.zən/','原因','🤔','abstract'],
        ['result','/rɪˈzʌlt/','结果','📊','abstract'],
        // 形容词进阶 15
        ['accurate','/ˈæk.jʊ.rət/','精确的','🎯','adj'], ['ancient','/ˈeɪn.ʃənt/','古代的','🏛️','adj'],
        ['artificial','/ˌɑː.tɪˈfɪʃ.əl/','人造的','🤖','adj'], ['automatic','/ˌɔː.təˈmæt.ɪk/','自动的','🤖','adj'],
        ['basic','/ˈbeɪ.sɪk/','基础的','📚','adj'], ['complex','/ˈkɒm.pleks/','复杂的','🧩','adj'],
        ['concrete','/ˈkɒŋ.kriːt/','具体的','🧱','adj'], ['creative','/kriˈeɪ.tɪv/','有创造力的','🎨','adj'],
        ['curious','/ˈkjʊə.ri.əs/','好奇的','🤔','adj'], ['elastic','/ɪˈlæs.tɪk/','有弹性的','🎾','adj'],
        ['eternal','/ɪˈtɜː.nəl/','永恒的','♾️','adj'], ['extinct','/ɪkˈstɪŋkt/','灭绝的','🦕','adj'],
        ['fierce','/fɪəs/','凶猛的','🐯','adj'], ['flexible','/ˈflek.sə.bəl/','灵活的','🤸','adj'],
        ['generous','/ˈdʒen.ər.əs/','慷慨的','🎁','adj'],
        // 动词进阶 15
        ['analyze','/ˈæn.əl.aɪz/','分析','📊','verb'], ['apply','/əˈplaɪ/','应用','📋','verb'],
        ['assume','/əˈsjuːm/','假设','🤔','verb'], ['calculate','/ˈkæl.kjə.leɪt/','计算','🔢','verb'],
        ['conclude','/kənˈkluːd/','得出结论','✅','verb'], ['demonstrate','/ˈdem.ən.streɪt/','演示','📺','verb'],
        ['determine','/dɪˈtɜː.mɪn/','决定','🎯','verb'], ['evaluate','/ɪˈvæl.ju.eɪt/','评估','📊','verb'],
        ['illustrate','/ˈɪl.ə.streɪt/','说明','🖼️','verb'], ['indicate','/ˈɪn.dɪ.keɪt/','表明','👉','verb'],
        ['obtain','/əbˈteɪn/','获得','🎁','verb'], ['persuade','/pəˈsweɪd/','说服','🗣️','verb'],
        ['predict','/prɪˈdɪkt/','预测','🔮','verb'], ['prove','/pruːv/','证明','✅','verb'],
        ['summarize','/ˈsʌm.ər.aɪz/','总结','📝','verb'],
        // 社会政治 10
        ['policy','/ˈpɒl.ə.si/','政策','📜','abstract'], ['law','/lɔː/','法律','⚖️','abstract'],
        ['right','/raɪt/','权利','✊','abstract'], ['duty','/ˈdjuː.ti/','义务','📋','abstract'],
        ['vote','/vəʊt/','投票','🗳️','verb'], ['election','/ɪˈlek.ʃən/','选举','🗳️','abstract'],
        ['leader','/ˈliː.dər/','领导者','👑','job'], ['citizen','/ˈsɪt.ɪ.zən/','公民','🧑','abstract'],
        ['army','/ˈɑː.mi/','军队','🎖️','abstract'], ['war','/wɔːr/','战争','⚔️','abstract'],
        // 经济商业 10
        ['economy','/iˈkɒn.ə.mi/','经济','💹','abstract'], ['business','/ˈbɪz.nəs/','商业','💼','abstract'],
        ['company','/ˈkʌm.pə.ni/','公司','🏢','abstract'], ['industry','/ˈɪn.də.stri/','工业','🏭','abstract'],
        ['product','/ˈprɒd.ʌkt/','产品','📦','abstract'], ['service','/ˈsɜː.vɪs/','服务','🛎️','abstract'],
        ['market','/ˈmɑː.kɪt/','市场','🛒','abstract'], ['price','/praɪs/','价格','💰','abstract'],
        ['salary','/ˈsæl.ər.i/','薪水','💵','abstract'], ['tax','/tæks/','税','💸','abstract'],
        // 文学艺术 10
        ['literature','/ˈlɪt.ər.ə.tʃər/','文学','📚','abstract'], ['poetry','/ˈpəʊ.ɪ.tri/','诗歌','📜','abstract'],
        ['novel','/ˈnɒv.əl/','小说','📖','abstract'], ['drama','/ˈdrɑː.mə/','戏剧','🎭','abstract'],
        ['fiction','/ˈfɪk.ʃən/','小说','📚','abstract'], ['chapter','/ˈtʃæp.tər/','章节','📑','abstract'],
        ['paragraph','/ˈpær.ə.ɡrɑːf/','段落','📄','abstract'], ['sentence','/ˈsen.təns/','句子','📝','abstract'],
        ['grammar','/ˈɡræm.ər/','语法','📐','abstract'], ['vocabulary','/vəˈkæb.jʊ.lər.i/','词汇','📖','abstract'],
        // 其他 25
        ['attitude','/ˈæt.ɪ.tjuːd/','态度','🧘','abstract'], ['benefit','/ˈben.ɪ.fɪt/','益处','👍','abstract'],
        ['consequence','/ˈkɒn.sɪ.kwəns/','后果','⚠️','abstract'], ['donation','/dəʊˈneɪ.ʃən/','捐赠','💝','abstract'],
        ['emergency','/ɪˈmɜː.dʒən.si/','紧急情况','🚨','abstract'], ['generation','/ˌdʒen.əˈreɪ.ʃən/','一代人','👨‍👩‍👧‍👦','abstract'],
        ['honor','/ˈɒn.ər/','荣誉','🏅','abstract'], ['identity','/aɪˈden.tɪ.ti/','身份','🆔','abstract'],
        ['image','/ˈɪm.ɪdʒ/','形象','🖼️','abstract'], ['independence','/ˌɪn.dɪˈpen.dəns/','独立','🦅','abstract'],
        ['individual','/ˌɪn.dɪˈvɪdʒ.u.əl/','个人','🧍','abstract'], ['inspiration','/ˌɪn.spəˈreɪ.ʃən/','灵感','💡','abstract'],
        ['justice','/ˈdʒʌs.tɪs/','正义','⚖️','abstract'], ['liberty','/ˈlɪb.ə.ti/','自由','🗽','abstract'],
        ['limit','/ˈlɪm.ɪt/','限制','🚧','abstract'], ['miracle','/ˈmɪr.ə.kəl/','奇迹','✨','abstract'],
        ['mystery','/ˈmɪs.tər.i/','谜团','🔮','abstract'], ['opportunity','/ˌɒp.əˈtʃuː.nɪ.ti/','机会','🚪','abstract'],
        ['potential','/pəˈten.ʃəl/','潜力','💎','abstract'], ['resource','/rɪˈzɔːs/','资源','💧','abstract'],
        ['source','/sɔːs/','来源','📍','abstract'], ['spirit','/ˈspɪr.ɪt/','精神','🔥','abstract'],
        ['strength','/streŋθ/','力量','💪','abstract'], ['target','/ˈtɑː.ɡɪt/','目标','🎯','abstract'],
        ['value','/ˈvæl.juː/','价值','💎','abstract']
    ]
};

// 公共词汇（所有年级通用）
const COMMON_WORDS = [
    {
        word: "hello",
        phonetic: "/həˈləʊ/",
        meaning: "你好",
        emoji: "👋",
        phrases: [
            { en: "Hello, how are you?", cn: "你好，你好吗？" },
            { en: "Say hello to your teacher.", cn: "向你的老师问好。" },
            { en: "Hello, nice to meet you!", cn: "你好，很高兴见到你！" },
            { en: "I wave and say hello.", cn: "我挥手说你好。" },
            { en: "Hello everyone, let's begin!", cn: "大家好，让我们开始吧！" }
        ]
    },
    {
        word: "thank you",
        phonetic: "/θæŋk juː/",
        meaning: "谢谢你",
        emoji: "🙏",
        phrases: [
            { en: "Thank you for your help.", cn: "谢谢你的帮助。" },
            { en: "I say thank you to my mom.", cn: "我向妈妈说谢谢。" },
            { en: "Thank you very much!", cn: "非常感谢你！" },
            { en: "A smile and thank you go a long way.", cn: "一个微笑和一句谢谢大有帮助。" },
            { en: "Thank you for being my friend.", cn: "谢谢你做我的朋友。" }
        ]
    },
    {
        word: "goodbye",
        phonetic: "/ɡʊdˈbaɪ/",
        meaning: "再见",
        emoji: "👋",
        phrases: [
            { en: "Goodbye, see you tomorrow!", cn: "再见，明天见！" },
            { en: "I wave goodbye to my friends.", cn: "我向朋友们挥手告别。" },
            { en: "It's time to say goodbye.", cn: "是时候说再见了。" },
            { en: "Goodbye and take care!", cn: "再见，保重！" },
            { en: "We said goodbye at the school gate.", cn: "我们在校门口说了再见。" }
        ]
    }
];

// 将简写数据转换为完整格式
function buildDatabase() {
    const db = {};
    for (const [gradeKey, wordList] of Object.entries(grades)) {
        db[gradeKey] = [];
        for (const [word, phonetic, meaning, emoji, category] of wordList) {
            try {
                db[gradeKey].push({
                    word,
                    phonetic,
                    meaning,
                    emoji,
                    phrases: makePhrases(word, meaning, category)
                });
            } catch (e) {
                console.error('【buildDatabase】构建单词失败:', word, e.message);
            }
        }
    }
    return db;
}

var WORD_DATABASE = buildDatabase();

// 辅助函数：获取指定年级的单词列表
function getWordsByGrade(grade) {
    if (!WORD_DATABASE) {
        console.error('WORD_DATABASE is undefined');
        return [];
    }
    const key = 'grade' + grade;
    const words = WORD_DATABASE[key] || [];
    // 添加公共词汇（随机选取部分）
    const shuffledCommon = [...COMMON_WORDS].sort(() => Math.random() - 0.5);
    return [...words, ...shuffledCommon.slice(0, 2)];
}

// 辅助函数：打乱数组
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// 导出（如果支持模块）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { WORD_DATABASE, COMMON_WORDS, getWordsByGrade, shuffleArray };
}

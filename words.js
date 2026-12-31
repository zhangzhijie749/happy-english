// 辅助：为单词生成5句常用短语
function makePhrases(word, meaning, category) {
    const templates = {
        color: [
            [`My favorite color is ${word}.`, `我最喜欢的颜色是${meaning}。`],
            [`The ${word} paint is beautiful.`, `${meaning}的颜料很漂亮。`],
            [`I have a ${word} crayon.`, `我有一支${meaning}的蜡笔。`],
            [`The flower is ${word}.`, `这朵花是${meaning}的。`],
            [`${word.charAt(0).toUpperCase() + word.slice(1)} is a nice color.`, `${meaning}是一种好看的颜色。`]
        ],
        number: [
            [`I have ${word} apple${word === 'one' ? '' : 's'}.`, `我有${meaning}个苹果。`],
            [`I am ${word} years old.`, `我${meaning}岁了。`],
            [`There are ${word} birds.`, `有${meaning}只鸟。`],
            [`I can count to ${word}.`, `我能数到${meaning}。`],
            [`${word.charAt(0).toUpperCase() + word.slice(1)} plus two is ${['three','four','five','six','seven','eight','nine','ten','eleven','twelve'][parseInt(word)-1] || '?'}.`, `${meaning}加二等于${parseInt(word)+2}。`]
        ],
        animal: [
            [`The ${word} is cute.`, `${meaning}很可爱。`],
            [`I see a ${word}.`, `我看到一只${meaning}。`],
            [`The ${word} lives on the farm.`, `${meaning}住在农场里。`],
            [`I like the ${word}.`, `我喜欢这只${meaning}。`],
            [`The ${word} is eating food.`, `${meaning}正在吃东西。`]
        ],
        food: [
            [`I like to eat ${word}.`, `我喜欢吃${meaning}。`],
            [`The ${word} is delicious.`, `${meaning}很美味。`],
            [`My mom cooks ${word}.`, `妈妈做${meaning}。`],
            [`I want some ${word}.`, `我想要一些${meaning}。`],
            [`We buy ${word} at the store.`, `我们在商店买${meaning}。`]
        ],
        family: [
            [`I love my ${word}.`, `我爱我的${meaning}。`],
            [`My ${word} is kind.`, `我的${meaning}很和蔼。`],
            [`I play with my ${word}.`, `我和我的${meaning}一起玩。`],
            [`My ${word} helps me.`, `我的${meaning}帮助我。`],
            [`I hug my ${word}.`, `我拥抱我的${meaning}。`]
        ],
        body: [
            [`I have two ${word}s.`, `我有两个${meaning}。`],
            [`My ${word} is clean.`, `我的${meaning}很干净。`],
            [`Wash your ${word}.`, `洗洗你的${meaning}。`],
            [`The ${word} is important.`, `${meaning}很重要。`],
            [`I hurt my ${word}.`, `我伤到了${meaning}。`]
        ],
        item: [
            [`I have a ${word}.`, `我有一个${meaning}。`],
            [`The ${word} is on the table.`, `${meaning}在桌子上。`],
            [`I use the ${word} every day.`, `我每天都用${meaning}。`],
            [`Please pass me the ${word}.`, `请把${meaning}递给我。`],
            [`My ${word} is new.`, `我的${meaning}是新的。`]
        ],
        nature: [
            [`The ${word} is beautiful.`, `${meaning}很美丽。`],
            [`I see the ${word}.`, `我看到${meaning}。`],
            [`The ${word} is in the sky.`, `${meaning}在天上。`],
            [`I like the ${word}.`, `我喜欢${meaning}。`],
            [`The ${word} makes me happy.`, `${meaning}让我开心。`]
        ],
        action: [
            [`I can ${word}.`, `我会${meaning}。`],
            [`I like to ${word}.`, `我喜欢${meaning}。`],
            [`Please ${word} with me.`, `请和我一起${meaning}。`],
            [`The dog can ${word}.`, `狗会${meaning}。`],
            [`I ${word} every day.`, `我每天${meaning}。`]
        ],
        school: [
            [`I go to ${word}.`, `我去${meaning}。`],
            [`The ${word} is big.`, `${meaning}很大。`],
            [`I like my ${word}.`, `我喜欢我的${meaning}。`],
            [`We study at ${word}.`, `我们在${meaning}学习。`],
            [`My ${word} is nice.`, `我的${meaning}很好。`]
        ],
        transport: [
            [`I see a ${word}.`, `我看到一辆${meaning}。`],
            [`The ${word} is fast.`, `${meaning}很快。`],
            [`I ride the ${word}.`, `我乘坐${meaning}。`],
            [`The ${word} is red.`, `${meaning}是红色的。`],
            [`I like the ${word}.`, `我喜欢这辆${meaning}。`]
        ],
        clothes: [
            [`I wear a ${word}.`, `我穿${meaning}。`],
            [`The ${word} is clean.`, `${meaning}很干净。`],
            [`My ${word} is new.`, `我的${meaning}是新的。`],
            [`I like this ${word}.`, `我喜欢这件${meaning}。`],
            [`The ${word} fits me.`, `这件${meaning}适合我。`]
        ],
        room: [
            [`The ${word} is tidy.`, `${meaning}很整洁。`],
            [`I am in the ${word}.`, `我在${meaning}里。`],
            [`The ${word} has a window.`, `${meaning}有一扇窗户。`],
            [`I like the ${word}.`, `我喜欢${meaning}。`],
            [`We clean the ${word}.`, `我们打扫${meaning}。`]
        ],
        time: [
            [`It is ${word}.`, `现在是${meaning}。`],
            [`I eat at ${word}.`, `我在${meaning}吃饭。`],
            [`${word.charAt(0).toUpperCase() + word.slice(1)} is nice.`, `${meaning}很美好。`],
            [`I play in the ${word}.`, `我在${meaning}玩耍。`],
            [`The sun shines in the ${word}.`, `太阳在${meaning}照耀。`]
        ],
        adj: [
            [`The dog is ${word}.`, `狗是${meaning}的。`],
            [`I am ${word}.`, `我是${meaning}的。`],
            [`The book is ${word}.`, `书是${meaning}的。`],
            [`My room is ${word}.`, `我的房间是${meaning}的。`],
            [`That is a ${word} tree.`, `那是一棵${meaning}的树。`]
        ],
        place: [
            [`I go to the ${word}.`, `我去${meaning}。`],
            [`The ${word} is near here.`, `${meaning}在这附近。`],
            [`I like the ${word}.`, `我喜欢${meaning}。`],
            [`We meet at the ${word}.`, `我们在${meaning}见面。`],
            [`The ${word} is big.`, `${meaning}很大。`]
        ],
        sport: [
            [`I play ${word}.`, `我打${meaning}。`],
            [`${word.charAt(0).toUpperCase() + word.slice(1)} is fun.`, `${meaning}很有趣。`],
            [`I like ${word}.`, `我喜欢${meaning}。`],
            [`We play ${word} at school.`, `我们在学校打${meaning}。`],
            [`My brother plays ${word}.`, `我哥哥打${meaning}。`]
        ],
        job: [
            [`My dad is a ${word}.`, `我爸爸是一名${meaning}。`],
            [`A ${word} helps people.`, `${meaning}帮助人们。`],
            [`I want to be a ${word}.`, `我想成为一名${meaning}。`],
            [`The ${word} works hard.`, `${meaning}工作很努力。`],
            [`I see a ${word}.`, `我看到一名${meaning}。`]
        ],
        weather: [
            [`The weather is ${word}.`, `天气是${meaning}的。`],
            [`I like ${word} days.`, `我喜欢${meaning}的日子。`],
            [`It is ${word} today.`, `今天是${meaning}的。`],
            [`The ${word} makes me happy.`, `${meaning}让我开心。`],
            [`We play outside when it is ${word}.`, `${meaning}的时候我们在外面玩。`]
        ],
        feeling: [
            [`I am ${word}.`, `我感到${meaning}。`],
            [`She looks ${word}.`, `她看起来${meaning}。`],
            [`The movie makes me ${word}.`, `这部电影让我感到${meaning}。`],
            [`I feel ${word} today.`, `我今天感到${meaning}。`],
            [`Are you ${word}?`, `你${meaning}吗？`]
        ],
        verb: [
            [`I can ${word}.`, `我会${meaning}。`],
            [`Please ${word} the door.`, `请${meaning}门。`],
            [`I ${word} every day.`, `我每天${meaning}。`],
            [`Let's ${word} together.`, `让我们一起${meaning}。`],
            [`I like to ${word}.`, `我喜欢${meaning}。`]
        ],
        abstract: [
            [`${word.charAt(0).toUpperCase() + word.slice(1)} is important.`, `${meaning}很重要。`],
            [`I have ${word}.`, `我有${meaning}。`],
            [`We need ${word}.`, `我们需要${meaning}。`],
            [`${word.charAt(0).toUpperCase() + word.slice(1)} makes life better.`, `${meaning}让生活更美好。`],
            [`I learn about ${word}.`, `我学习关于${meaning}。`]
        ]
    };

    const list = templates[category] || templates.item;
    return list.map(([en, cn]) => ({ en, cn }));
}

// 定义各年级单词数据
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
        db[gradeKey] = wordList.map(([word, phonetic, meaning, emoji, category]) => ({
            word,
            phonetic,
            meaning,
            emoji,
            phrases: makePhrases(word, meaning, category)
        }));
    }
    return db;
}

var WORD_DATABASE = buildDatabase();

// 辅助函数：获取指定年级的单词列表
function getWordsByGrade(grade) {
    if (!WORD_DATABASE) {
        console.warn('WORD_DATABASE not ready');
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

// 浏览器全局可用
if (typeof window !== 'undefined') {
    window.WORD_DATABASE = WORD_DATABASE;
    window.COMMON_WORDS = COMMON_WORDS;
    window.getWordsByGrade = getWordsByGrade;
    window.shuffleArray = shuffleArray;
}

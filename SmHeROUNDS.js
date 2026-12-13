window.sizeRounds=[
 [
  {
   emoji:'🐘',name:'слон',targetSize:'big',
   choices:[
    {emoji:'🐘',name:'слон',size:'big',correct:true},
    {emoji:'🐭',name:'мышка',size:'small',correct:false}
   ],
   instruction:'Кто больше: слон или мышка?',
   voice:'Посмотри на слона и мышку. Кто больше?',
   praise:'Правильно! Слон больше мышки!',
   hint:'Выбери слона. Слон больше.'
  },
  {
   emoji:'🐭',name:'мышка',targetSize:'small',
   choices:[
    {emoji:'🐘',name:'слон',size:'big',correct:false},
    {emoji:'🐭',name:'мышка',size:'small',correct:true}
   ],
   instruction:'Кто меньше: слон или мышка?',
   voice:'Посмотри на слона и мышку. Кто меньше?',
   praise:'Верно! Мышка меньше слона!',
   hint:'Выбери мышку. Мышка меньше.'
  },
  {
   emoji:'🐻',name:'медведь',targetSize:'big',
   choices:[
    {emoji:'🐇',name:'заяц',size:'small',correct:false},
    {emoji:'🐻',name:'медведь',size:'big',correct:true}
   ],
   instruction:'Кто больше: заяц или медведь?',
   voice:'Посмотри на зайца и медведя. Кто больше?',
   praise:'Молодец! Медведь больше зайца!',
   hint:'Выбери медведя. Медведь больше.'
  },
  {
   emoji:'🐇',name:'заяц',targetSize:'small',
   choices:[
    {emoji:'🐇',name:'заяц',size:'small',correct:true},
    {emoji:'🐻',name:'медведь',size:'big',correct:false}
   ],
   instruction:'Кто меньше: заяц или медведь?',
   voice:'Посмотри на зайца и медведя. Кто меньше?',
   praise:'Отлично! Заяц меньше медведя!',
   hint:'Выбери зайца. Заяц меньше.'
  },
  {
   emoji:'🐕',name:'собака',targetSize:'big',
   choices:[
    {emoji:'🐈',name:'кошка',size:'small',correct:false},
    {emoji:'🐕',name:'собака',size:'big',correct:true}
   ],
   instruction:'Кто больше: кошка или собака?',
   voice:'Посмотри на кошку и собаку. Кто больше?',
   praise:'Правильно! Собака больше кошки!',
   hint:'Выбери собаку. Собака больше.'
  },
  {
   emoji:'🐈',name:'кошка',targetSize:'small',
   choices:[
    {emoji:'🐈',name:'кошка',size:'small',correct:true},
    {emoji:'🐕',name:'собака',size:'big',correct:false}
   ],
   instruction:'Кто меньше: кошка или собака?',
   voice:'Посмотри на кошку и собаку. Кто меньше?',
   praise:'Ура! Кошка меньше собаки!',
   hint:'Выбери кошку. Кошка меньше.'
  }
 ],
 [
  {
   emoji:'🐘',name:'слон',targetSize:'big',
   choices:[
    {emoji:'🐈',name:'кошка',size:'small',correct:false},
    {emoji:'🐘',name:'слон',size:'small',correct:true},
    {emoji:'🐕',name:'собака',size:'small',correct:false},
    {emoji:'🐘',name:'слон',size:'big',correct:false}
   ],
   instruction:'Найди маленького слона.',
   voice:'Это большой слон. Найди такого же слона, только маленького.',
   praise:'Молодец! Это маленький слон!',
   hint:'Ищи такого же слона, только маленького.'
  },
  {
   emoji:'🐭',name:'мышка',targetSize:'small',
   choices:[
    {emoji:'🐘',name:'слон',size:'big',correct:false},
    {emoji:'🐭',name:'мышка',size:'big',correct:true},
    {emoji:'🐻',name:'медведь',size:'big',correct:false},
    {emoji:'🐭',name:'мышка',size:'small',correct:false}
   ],
   instruction:'Найди большую мышку.',
   voice:'Это маленькая мышка. Найди такую же мышку, только большую.',
   praise:'Верно! Это большая мышка!',
   hint:'Ищи такую же мышку, только большую.'
  },
  {
   emoji:'🐻',name:'медведь',targetSize:'big',
   choices:[
    {emoji:'🐻',name:'медведь',size:'small',correct:true},
    {emoji:'🐇',name:'заяц',size:'small',correct:false},
    {emoji:'🦊',name:'лиса',size:'small',correct:false},
    {emoji:'🐻',name:'медведь',size:'big',correct:false}
   ],
   instruction:'Найди маленького медведя.',
   voice:'Это большой медведь. Найди такого же медведя, только маленького.',
   praise:'Отлично! Это маленький медведь!',
   hint:'Ищи такого же медведя, только маленького.'
  },
  {
   emoji:'🐇',name:'заяц',targetSize:'small',
   choices:[
    {emoji:'🐻',name:'медведь',size:'big',correct:false},
    {emoji:'🐇',name:'заяц',size:'small',correct:false},
    {emoji:'🐇',name:'заяц',size:'big',correct:true},
    {emoji:'🦊',name:'лиса',size:'big',correct:false}
   ],
   instruction:'Найди большого зайца.',
   voice:'Это маленький заяц. Найди такого же зайца, только большого.',
   praise:'Молодец! Это большой заяц!',
   hint:'Ищи такого же зайца, только большого.'
  },
  {
   emoji:'🐕',name:'собака',targetSize:'big',
   choices:[
    {emoji:'🐈',name:'кошка',size:'small',correct:false},
    {emoji:'🐕',name:'собака',size:'big',correct:false},
    {emoji:'🐕',name:'собака',size:'small',correct:true},
    {emoji:'🐖',name:'свинья',size:'small',correct:false}
   ],
   instruction:'Найди маленькую собаку.',
   voice:'Это большая собака. Найди такую же собаку, только маленькую.',
   praise:'Правильно! Это маленькая собака!',
   hint:'Ищи такую же собаку, только маленькую.'
  },
  {
   emoji:'🐈',name:'кошка',targetSize:'small',
   choices:[
    {emoji:'🐕',name:'собака',size:'big',correct:false},
    {emoji:'🐈',name:'кошка',size:'small',correct:false},
    {emoji:'🦁',name:'лев',size:'big',correct:false},
    {emoji:'🐈',name:'кошка',size:'big',correct:true}
   ],
   instruction:'Найди большую кошку.',
   voice:'Это маленькая кошка. Найди такую же кошку, только большую.',
   praise:'Ура! Это большая кошка!',
   hint:'Ищи такую же кошку, только большую.'
  }
 ],
 [
  {
   emoji:'🐕',name:'собака',targetSize:'big',
   choices:[
    {emoji:'🐈',name:'кошка',size:'small',correct:false},
    {emoji:'🐕',name:'собака',size:'big',correct:true},
    {emoji:'🐇',name:'заяц',size:'small',correct:false},
    {emoji:'🦊',name:'лиса',size:'small',correct:false}
   ],
   instruction:'Кто самый большой?',
   voice:'Посмотри на кошку, собаку, зайца и лису. Выбери самого большого.',
   praise:'Верно! Собака самая большая!',
   hint:'Найди самую большую картинку.'
  },
  {
   emoji:'🐈',name:'кошка',targetSize:'small',
   choices:[
    {emoji:'🐕',name:'собака',size:'big',correct:false},
    {emoji:'🐇',name:'заяц',size:'big',correct:false},
    {emoji:'🐈',name:'кошка',size:'small',correct:true},
    {emoji:'🦊',name:'лиса',size:'big',correct:false}
   ],
   instruction:'Кто самый маленький?',
   voice:'Посмотри на собаку, зайца, кошку и лису. Выбери самого маленького.',
   praise:'Молодец! Кошка самая маленькая!',
   hint:'Найди самую маленькую картинку.'
  },
  {
   emoji:'🐎',name:'лошадь',targetSize:'big',
   choices:[
    {emoji:'🐄',name:'корова',size:'small',correct:false},
    {emoji:'🐐',name:'коза',size:'small',correct:false},
    {emoji:'🐖',name:'свинья',size:'small',correct:false},
    {emoji:'🐎',name:'лошадь',size:'big',correct:true}
   ],
   instruction:'Кто самый большой?',
   voice:'Среди коровы, козы, свиньи и лошади найди самого большого.',
   praise:'Отлично! Лошадь самая большая!',
   hint:'Сравни все картинки и выбери самую большую.'
  },
  {
   emoji:'🐔',name:'курица',targetSize:'small',
   choices:[
    {emoji:'🦆',name:'утка',size:'big',correct:false},
    {emoji:'🐔',name:'курица',size:'small',correct:true},
    {emoji:'🐧',name:'пингвин',size:'big',correct:false},
    {emoji:'🦉',name:'сова',size:'big',correct:false}
   ],
   instruction:'Кто самый маленький?',
   voice:'Среди утки, курицы, пингвина и совы найди самого маленького.',
   praise:'Правильно! Курица самая маленькая!',
   hint:'Сравни всех птиц и выбери самую маленькую.'
  },
  {
   emoji:'🐬',name:'дельфин',targetSize:'big',
   choices:[
    {emoji:'🐟',name:'рыбка',size:'small',correct:false},
    {emoji:'🐢',name:'черепаха',size:'small',correct:false},
    {emoji:'🐬',name:'дельфин',size:'big',correct:true},
    {emoji:'🦀',name:'краб',size:'small',correct:false}
   ],
   instruction:'Кто самый большой?',
   voice:'Посмотри на рыбку, черепаху, дельфина и краба. Кто самый большой?',
   praise:'Ура! Дельфин самый большой!',
   hint:'Выбери самую большую картинку.'
  },
  {
   emoji:'🦀',name:'краб',targetSize:'small',
   choices:[
    {emoji:'🐟',name:'рыбка',size:'big',correct:false},
    {emoji:'🐢',name:'черепаха',size:'big',correct:false},
    {emoji:'🐙',name:'осьминог',size:'big',correct:false},
    {emoji:'🦀',name:'краб',size:'small',correct:true}
   ],
   instruction:'Кто самый маленький?',
   voice:'Посмотри на рыбку, черепаху, осьминога и краба. Кто самый маленький?',
   praise:'Молодец! Краб самый маленький!',
   hint:'Выбери самую маленькую картинку.'
  }
 ],
 [
  {
   emoji:'🐘',name:'слон',targetSize:'big',
   correctIndexes:[0,2],
   choices:[
    {emoji:'🐘',name:'большой слон',size:'big',correct:true},
    {emoji:'🐭',name:'мышка',size:'small',correct:false},
    {emoji:'🐘',name:'маленький слон',size:'small',correct:true},
    {emoji:'🐻',name:'медведь',size:'big',correct:false}
   ],
   instruction:'Найди пару: большого и маленького слона.',
   voice:'Нужно выбрать двух слонов. Сначала или потом — неважно. Найди большого и маленького слона.',
   praise:'Отлично! Ты нашёл большого и маленького слона!',
   hint:'Нужны два слона: один большой и один маленький.'
  },
  {
   emoji:'🐭',name:'мышка',targetSize:'small',
   correctIndexes:[1,3],
   choices:[
    {emoji:'🐻',name:'медведь',size:'small',correct:false},
    {emoji:'🐭',name:'большая мышка',size:'big',correct:true},
    {emoji:'🐈',name:'кошка',size:'small',correct:false},
    {emoji:'🐭',name:'маленькая мышка',size:'small',correct:true}
   ],
   instruction:'Найди пару: большую и маленькую мышку.',
   voice:'Выбери две мышки: большую и маленькую. Нужно сделать два правильных выбора.',
   praise:'Молодец! Ты нашёл обе мышки!',
   hint:'Ищи две мышки разного размера.'
  },
  {
   emoji:'🐻',name:'медведь',targetSize:'big',
   correctIndexes:[0,3],
   choices:[
    {emoji:'🐻',name:'большой медведь',size:'big',correct:true},
    {emoji:'🦊',name:'лиса',size:'small',correct:false},
    {emoji:'🐇',name:'заяц',size:'big',correct:false},
    {emoji:'🐻',name:'маленький медведь',size:'small',correct:true}
   ],
   instruction:'Найди пару: большого и маленького медведя.',
   voice:'Выбери двух медведей. Один должен быть большим, а другой маленьким.',
   praise:'Правильно! Пара медведей найдена!',
   hint:'Нужны большой медведь и маленький медведь.'
  },
  {
   emoji:'🐇',name:'заяц',targetSize:'small',
   correctIndexes:[1,2],
   choices:[
    {emoji:'🐕',name:'собака',size:'small',correct:false},
    {emoji:'🐇',name:'большой заяц',size:'big',correct:true},
    {emoji:'🐇',name:'маленький заяц',size:'small',correct:true},
    {emoji:'🐈',name:'кошка',size:'big',correct:false}
   ],
   instruction:'Найди пару: большого и маленького зайца.',
   voice:'Найди двух зайцев разного размера. Выбери большого и маленького.',
   praise:'Ура! Оба зайца найдены!',
   hint:'Выбери двух зайцев: большого и маленького.'
  },
  {
   emoji:'🐕',name:'собака',targetSize:'big',
   correctIndexes:[0,2],
   choices:[
    {emoji:'🐕',name:'большая собака',size:'big',correct:true},
    {emoji:'🐈',name:'кошка',size:'small',correct:false},
    {emoji:'🐕',name:'маленькая собака',size:'small',correct:true},
    {emoji:'🐄',name:'корова',size:'big',correct:false}
   ],
   instruction:'Найди пару: большую и маленькую собаку.',
   voice:'Выбери двух собак. Нужно найти большую собаку и маленькую собаку.',
   praise:'Отлично! Ты нашёл обеих собак!',
   hint:'Нужны две собаки разного размера.'
  },
  {
   emoji:'🐈',name:'кошка',targetSize:'small',
   correctIndexes:[1,3],
   choices:[
    {emoji:'🐇',name:'заяц',size:'small',correct:false},
    {emoji:'🐈',name:'большая кошка',size:'big',correct:true},
    {emoji:'🐕',name:'собака',size:'big',correct:false},
    {emoji:'🐈',name:'маленькая кошка',size:'small',correct:true}
   ],
   instruction:'Найди пару: большую и маленькую кошку.',
   voice:'Найди двух кошек. Одна большая, а другая маленькая. Выбери обеих.',
   praise:'Молодец! Пара кошек найдена!',
   hint:'Выбери большую кошку и маленькую кошку.'
  }
 ],
 [
  {
   emoji:'🐋',name:'кит',targetSize:'big',
   choices:[
    {emoji:'🐬',name:'дельфин',size:'small',correct:false},
    {emoji:'🐟',name:'рыбка',size:'small',correct:false},
    {emoji:'🐋',name:'кит',size:'big',correct:true},
    {emoji:'🐢',name:'черепаха',size:'small',correct:false}
   ],
   instruction:'Выбери самого большого среди всех.',
   voice:'Здесь разные животные. Не ищи одинаковых. Выбери самого большого среди всех.',
   praise:'Правильно! Кит самый большой!',
   hint:'Сравни разных животных и выбери самого большого.'
  },
  {
   emoji:'🐟',name:'рыбка',targetSize:'small',
   choices:[
    {emoji:'🐋',name:'кит',size:'big',correct:false},
    {emoji:'🐟',name:'рыбка',size:'small',correct:true},
    {emoji:'🐬',name:'дельфин',size:'big',correct:false},
    {emoji:'🦈',name:'акула',size:'big',correct:false}
   ],
   instruction:'Выбери самого маленького среди всех.',
   voice:'Среди кита, рыбки, дельфина и акулы найди самого маленького.',
   praise:'Верно! Рыбка самая маленькая!',
   hint:'Ищи самую маленькую картинку среди всех.'
  },
  {
   emoji:'🐘',name:'слон',targetSize:'big',
   choices:[
    {emoji:'🐻',name:'медведь',size:'small',correct:false},
    {emoji:'🦁',name:'лев',size:'small',correct:false},
    {emoji:'🦓',name:'зебра',size:'small',correct:false},
    {emoji:'🐘',name:'слон',size:'big',correct:true}
   ],
   instruction:'Кто самый большой среди всех?',
   voice:'Посмотри на медведя, льва, зебру и слона. Выбери самого большого.',
   praise:'Молодец! Слон самый большой!',
   hint:'Сравни всех животных между собой.'
  },
  {
   emoji:'🐭',name:'мышка',targetSize:'small',
   choices:[
    {emoji:'🐭',name:'мышка',size:'small',correct:true},
    {emoji:'🐘',name:'слон',size:'big',correct:false},
    {emoji:'🐻',name:'медведь',size:'big',correct:false},
    {emoji:'🐎',name:'лошадь',size:'big',correct:false}
   ],
   instruction:'Кто самый маленький среди всех?',
   voice:'Посмотри на мышку, слона, медведя и лошадь. Выбери самого маленького.',
   praise:'Отлично! Мышка самая маленькая!',
   hint:'Выбери одну самую маленькую картинку.'
  },
  {
   emoji:'🦒',name:'жираф',targetSize:'big',
   choices:[
    {emoji:'🦓',name:'зебра',size:'small',correct:false},
    {emoji:'🦒',name:'жираф',size:'big',correct:true},
    {emoji:'🦌',name:'олень',size:'small',correct:false},
    {emoji:'🐒',name:'обезьяна',size:'small',correct:false}
   ],
   instruction:'Найди самого большого.',
   voice:'Среди зебры, жирафа, оленя и обезьяны выбери самого большого.',
   praise:'Ура! Жираф самый большой!',
   hint:'Самый большой изображён на самой крупной картинке.'
  },
  {
   emoji:'🦋',name:'бабочка',targetSize:'small',
   choices:[
    {emoji:'🐝',name:'пчёлка',size:'big',correct:false},
    {emoji:'🐌',name:'улитка',size:'big',correct:false},
    {emoji:'🐞',name:'божья коровка',size:'big',correct:false},
    {emoji:'🦋',name:'бабочка',size:'small',correct:true}
   ],
   instruction:'Найди самого маленького.',
   voice:'Среди пчёлки, улитки, божьей коровки и бабочки выбери самую маленькую.',
   praise:'Правильно! Бабочка самая маленькая!',
   hint:'Найди самую маленькую картинку.'
  }
 ],
 [
  {
   emoji:'🍎',name:'красное яблоко',targetSize:'big',targetColor:'red',
   choices:[
    {emoji:'🍎',name:'маленькое красное яблоко',size:'small',color:'red',correct:false},
    {emoji:'🍏',name:'большое зелёное яблоко',size:'big',color:'green',correct:false},
    {emoji:'🍎',name:'большое красное яблоко',size:'big',color:'red',correct:true},
    {emoji:'🍏',name:'маленькое зелёное яблоко',size:'small',color:'green',correct:false}
   ],
   instruction:'Выбери большое красное яблоко.',
   voice:'Нужно выполнить два условия. Яблоко должно быть большим и красным.',
   praise:'Молодец! Это большое красное яблоко!',
   hint:'Проверь и размер, и цвет. Нужно большое красное яблоко.'
  },
  {
   emoji:'🍏',name:'зелёное яблоко',targetSize:'small',targetColor:'green',
   choices:[
    {emoji:'🍎',name:'большое красное яблоко',size:'big',color:'red',correct:false},
    {emoji:'🍏',name:'маленькое зелёное яблоко',size:'small',color:'green',correct:true},
    {emoji:'🍎',name:'маленькое красное яблоко',size:'small',color:'red',correct:false},
    {emoji:'🍏',name:'большое зелёное яблоко',size:'big',color:'green',correct:false}
   ],
   instruction:'Выбери маленькое зелёное яблоко.',
   voice:'Запомни два условия: маленькое и зелёное. Найди подходящее яблоко.',
   praise:'Верно! Это маленькое зелёное яблоко!',
   hint:'Нужен одновременно маленький размер и зелёный цвет.'
  },
  {
   emoji:'🍏',name:'зелёное яблоко',targetSize:'big',targetColor:'green',
   choices:[
    {emoji:'🍏',name:'маленькое зелёное яблоко',size:'small',color:'green',correct:false},
    {emoji:'🍎',name:'большое красное яблоко',size:'big',color:'red',correct:false},
    {emoji:'🍎',name:'маленькое красное яблоко',size:'small',color:'red',correct:false},
    {emoji:'🍏',name:'большое зелёное яблоко',size:'big',color:'green',correct:true}
   ],
   instruction:'Выбери большое зелёное яблоко.',
   voice:'Выбери яблоко, которое одновременно большое и зелёное.',
   praise:'Отлично! Оба условия выполнены!',
   hint:'Большое красное не подходит. Нужно большое зелёное.'
  },
  {
   emoji:'🍎',name:'красное яблоко',targetSize:'small',targetColor:'red',
   choices:[
    {emoji:'🍎',name:'маленькое красное яблоко',size:'small',color:'red',correct:true},
    {emoji:'🍏',name:'большое зелёное яблоко',size:'big',color:'green',correct:false},
    {emoji:'🍏',name:'маленькое зелёное яблоко',size:'small',color:'green',correct:false},
    {emoji:'🍎',name:'большое красное яблоко',size:'big',color:'red',correct:false}
   ],
   instruction:'Выбери маленькое красное яблоко.',
   voice:'Нужно маленькое яблоко красного цвета. Проверь оба признака.',
   praise:'Правильно! Оно маленькое и красное!',
   hint:'Маленькое зелёное не подходит. Нужно маленькое красное.'
  },
  {
   emoji:'🍎',name:'красное яблоко',targetSize:'big',targetColor:'red',
   choices:[
    {emoji:'🍏',name:'большое зелёное яблоко',size:'big',color:'green',correct:false},
    {emoji:'🍎',name:'маленькое красное яблоко',size:'small',color:'red',correct:false},
    {emoji:'🍏',name:'маленькое зелёное яблоко',size:'small',color:'green',correct:false},
    {emoji:'🍎',name:'большое красное яблоко',size:'big',color:'red',correct:true}
   ],
   instruction:'Найди яблоко: большое и красное.',
   voice:'У яблока должно быть сразу два признака: большой размер и красный цвет.',
   praise:'Ура! Ты учёл и размер, и цвет!',
   hint:'Сначала найди красные яблоки, затем выбери большое.'
  },
  {
   emoji:'🍏',name:'зелёное яблоко',targetSize:'small',targetColor:'green',
   choices:[
    {emoji:'🍎',name:'маленькое красное яблоко',size:'small',color:'red',correct:false},
    {emoji:'🍏',name:'большое зелёное яблоко',size:'big',color:'green',correct:false},
    {emoji:'🍎',name:'большое красное яблоко',size:'big',color:'red',correct:false},
    {emoji:'🍏',name:'маленькое зелёное яблоко',size:'small',color:'green',correct:true}
   ],
   instruction:'Найди яблоко: маленькое и зелёное.',
   voice:'Последнее задание. Выбери яблоко, которое одновременно маленькое и зелёное.',
   praise:'Прекрасно! Ты нашёл маленькое зелёное яблоко!',
   hint:'Сначала найди зелёные яблоки, затем выбери маленькое.'
  }
 ]
];
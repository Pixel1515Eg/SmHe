function buildFeedingTask(item){
 const [animal,name,correctEmoji,correctName,...wrongFoods]=item;
 const foods=[
  {emoji:correctEmoji,name:correctName,correct:true},
  ...wrongFoods.map(([emoji,foodName])=>({emoji,name:foodName,correct:false}))
 ];
 for(let i=foods.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [foods[i],foods[j]]=[foods[j],foods[i]];
 }
 return {
  animal,name,
  instruction:`Чем угостим?`,
  voice:`${name} хочет есть. Посмотри на картинки и выбери подходящую еду.`,
  foods,
  praise:`Правильно! Молодец!`,
  hint:'Попробуй ещё раз! Посмотри на картинки внимательнее.'
 };
}

const feedingTasks=feedingRounds.flatMap(round=>round.map(buildFeedingTask));


/* =====================================
   ДАННЫЕ ДЛЯ ОСТАЛЬНЫХ ИГР
   В каждой игре: 6 раундов.
===================================== */

const visualItems = [
 ['🐶','Собака'],['🐱','Кошка'],['🐰','Заяц'],['🐻','Медведь'],['🦊','Лиса'],['🐸','Лягушка'],
 ['🐘','Слон'],['🦁','Лев'],['🐼','Панда'],['🐵','Обезьяна'],['🐧','Пингвин'],['🦒','Жираф'],
 ['🐮','Корова'],['🐷','Свинья'],['🐔','Курица'],['🦆','Утка'],['🐴','Лошадь'],['🐑','Овечка'],
 ['🦋','Бабочка'],['🐝','Пчела'],['🐞','Божья коровка'],['🐢','Черепаха'],['🐙','Осьминог'],['🐬','Дельфин'],
 ['🍎','Яблоко'],['🍐','Груша'],['🍌','Банан'],['🍓','Клубника'],['🍇','Виноград'],['🍉','Арбуз'],
 ['🚗','Машина'],['🚲','Велосипед'],['🚂','Поезд'],['✈️','Самолёт'],['🚀','Ракета'],['🚁','Вертолёт']
].map(([emoji,name])=>({emoji,name}));

const colorItems = [
 ['🍓','Клубника','красный'],['🍎','Яблоко','красный'],['🚒','Пожарная машина','красный'],['❤️','Сердце','красный'],['🍅','Помидор','красный'],['🌹','Роза','красный'],
 ['🍊','Апельсин','оранжевый'],['🥕','Морковка','оранжевый'],['🎃','Тыква','оранжевый'],['🦊','Лиса','оранжевый'],['🍑','Персик','оранжевый'],['🧡','Сердце','оранжевый'],
 ['🍋','Лимон','жёлтый'],['🌞','Солнышко','жёлтый'],['🌽','Кукуруза','жёлтый'],['⭐','Звезда','жёлтый'],['🍌','Банан','жёлтый'],['🐥','Цыплёнок','жёлтый'],
 ['🥦','Брокколи','зелёный'],['🥒','Огурец','зелёный'],['🐸','Лягушка','зелёный'],['🍏','Яблоко','зелёный'],['🌳','Дерево','зелёный'],['🫑','Перец','зелёный'],
 ['🫐','Черника','синий'],['🐳','Кит','синий'],['💧','Капля','синий'],['🦋','Бабочка','синий'],['🔵','Круг','синий'],['🧢','Кепка','синий'],
 ['🍇','Виноград','фиолетовый'],['🍆','Баклажан','фиолетовый'],['💜','Сердце','фиолетовый'],['🪻','Цветок','фиолетовый'],['🦄','Единорог','фиолетовый'],['🔮','Шар','фиолетовый']
].map(([emoji,name,color])=>({emoji,name,color}));

const oddGroups = [
 [
  ['🐶','Собака'],['🐱','Кошка'],['🐰','Заяц'],['🐹','Хомяк'],['🐭','Мышка'],['🐕','Щенок']
 ],
 [
  ['🍎','Яблоко'],['🍐','Груша'],['🍌','Банан'],['🍊','Апельсин'],['🍇','Виноград'],['🍓','Клубника']
 ],
 [
  ['🚗','Машина'],['🚌','Автобус'],['🚕','Такси'],['🚓','Полицейская машина'],['🚑','Скорая помощь'],['🚒','Пожарная машина']
 ],
 [
  ['🥕','Морковка'],['🥔','Картошка'],['🥒','Огурец'],['🍅','Помидор'],['🧅','Лук'],['🥬','Капуста']
 ],
 [
  ['🐟','Рыба'],['🐬','Дельфин'],['🦈','Акула'],['🐳','Кит'],['🦭','Тюлень'],['🐙','Осьминог']
 ],
 [
  ['✏️','Карандаш'],['🖍️','Мелок'],['🖊️','Ручка'],['📏','Линейка'],['📐','Угольник'],['🖌️','Кисточка']
 ]
];

/* Игра «Найди пару»: в каждом раунде 4 пары (поле 3 × 3, в центре — ёжик-помощник) */
const memoryRounds = [
 [['🐶','Собака'],['🐱','Кошка'],['🐰','Заяц'],['🐻','Медведь']],
 [['🦊','Лиса'],['🐸','Лягушка'],['🐘','Слон'],['🦁','Лев']],
 [['🍎','Яблоко'],['🍌','Банан'],['🥕','Морковка'],['🍓','Клубника']],
 [['🍞','Хлеб'],['🥛','Молоко'],['🧀','Сыр'],['🍉','Арбуз']],
 [['⚽','Мяч'],['🚗','Машина'],['🧸','Игрушечный мишка'],['🚲','Велосипед']],
 [['🐼','Панда'],['🍇','Виноград'],['✈️','Самолёт'],['🎈','Шарик']]
];

function shuffleArray(array){
 const result=array.slice();
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [result[i],result[j]]=[result[j],result[i]];
 }
 return result;
}

function makeChoice(correct, distractors){
 return shuffleArray([
  {...correct,correct:true},
  ...distractors.map(item=>({...item,correct:false}))
 ]);
}

function makeGenericRounds(gameIndex){
 const rounds=[];
 for(let round=0;round<6;round++){
  const tasks=[];
  // Для игры «Посчитай предметы»: в каждом раунде числа 1–6 идут в случайном порядке
  const countOrder=shuffleArray([1,2,3,4,5,6]);
  for(let pos=0;pos<6;pos++){
   const index=round*6+pos;
   if(gameIndex===1 || gameIndex===2){
    const target=visualItems[index];
    const distractors=[
     visualItems[(index+7)%36],
     visualItems[(index+13)%36],
     visualItems[(index+21)%36]
    ];
    const choices=makeChoice(target,distractors);
    tasks.push({
     kind:gameIndex===1?'shadow':'pair',
     target,
     choices,
     instruction:gameIndex===1?'Найди такую же тень.':'Запомни картинку и найди её среди закрытых карточек.',
     voice:gameIndex===1
      ? 'Посмотри на картинку. Найди среди вариантов её тень.'
      : `Посмотри внимательно на картинку и запомни её. Она скоро спрячется. Потом открой карточки и найди такую же: ${target.name.toLowerCase()}.`,
     praise:'Правильно! Ты нашёл нужную картинку! Молодец!',
     hint:'Не торопись. Сравни картинки ещё раз.'
    });
   }else if(gameIndex===3){
    const target=colorItems[index];
    const otherColors=colorItems.filter(item=>item.color!==target.color);
    const distractors=[
     otherColors[(index*3)%otherColors.length],
     otherColors[(index*3+9)%otherColors.length],
     otherColors[(index*3+18)%otherColors.length]
    ];
    const uniqueDistractors=[...new Map(distractors.map(item=>[item.emoji,item])).values()];
    for(let k=0;uniqueDistractors.length<3;k++){
     const candidate=otherColors[(index*3+25+k)%otherColors.length];
     if(!uniqueDistractors.some(item=>item.emoji===candidate.emoji))uniqueDistractors.push(candidate);
    }
    tasks.push({
     kind:'color',
     target,
     color:target.color,
     choices:makeChoice(target,uniqueDistractors.slice(0,3)),
     instruction:`Найди предмет ${target.color} цвета.`,
     voice:`Найди предмет ${target.color} цвета. Посмотри на картинки и выбери правильную.`,
     praise:`Верно! ${target.name} ${target.color} цвета! Отлично!`,
     hint:'Посмотри на цвет каждого предмета. Попробуй ещё раз.'
    });
   }else if(gameIndex===4){
    const target=visualItems[(index*5+3)%36];
    const count=countOrder[pos];
    const numberChoices=shuffleArray([count,...shuffleArray([1,2,3,4,5,6].filter(n=>n!==count)).slice(0,3)])
     .map(number=>({emoji:String(number),name:String(number),correct:number===count}));
    tasks.push({
     kind:'count',
     target,
     count,
     choices:numberChoices,
     instruction:`Сколько здесь ${target.name.toLowerCase()}?`,
     voice:`Посчитай внимательно. Сколько здесь ${target.name.toLowerCase()}?`,
     praise:`Правильно! Здесь ${count}! Ты отлично считаешь!`,
     hint:'Посчитай каждый предмет по одному. Попробуй ещё раз.'
    });
   }else if(gameIndex===5){
    const groupIndex=Math.floor(index/6);
    const start=pos%6;
    const group=oddGroups[groupIndex];
    const nextGroup=oddGroups[(groupIndex+1)%oddGroups.length];
    const same=[
     group[start],
     group[(start+1)%6],
     group[(start+2)%6]
    ];
    const odd=nextGroup[(start+3)%6];
    const all=shuffleArray([
     ...same.map(([emoji,name])=>({emoji,name,correct:false})),
     {emoji:odd[0],name:odd[1],correct:true}
    ]);
    tasks.push({
     kind:'odd',
     target:null,
     choices:all,
     instruction:'Найди лишнюю картинку.',
     voice:'Посмотри на четыре картинки. Три из них подходят друг к другу, а одна лишняя. Найди её.',
     praise:`Верно! ${odd[1]} здесь лишний. Молодец!`,
     hint:'Подумай, какие три картинки похожи друг на друга.'
    });
   }
  }
  rounds.push(tasks);
 }
 return rounds;
}

/* Игра 2 («Найди пару») работает отдельно — см. раздел ниже */
const genericRounds={
 1:makeGenericRounds(1),
 3:makeGenericRounds(3),
 4:makeGenericRounds(4),
 5:makeGenericRounds(5)
};


/* =====================================
   ПЕРЕМЕННЫЕ
===================================== */

const grid=document.getElementById('gameGrid');

let activeFilter='all';
let currentTask=0;
let taskCompleted=false;
let speechVoice=null;
let speechRunId=0;
let taskViewId=0;
let currentTaskViewId=0;
let autoAdvanceTimer=null;

/* =====================================
   ОЗВУЧКА
===================================== */

function chooseRussianVoice(){
 if(!('speechSynthesis' in window))return;

 const voices=speechSynthesis.getVoices();

 speechVoice=
  voices.find(v=>
   /^ru/i.test(v.lang) &&
   /female|жен|milena|алёна|alena|irina|svetlana/i.test(v.name)
  ) ||
  voices.find(v=>/^ru/i.test(v.lang)) ||
  null;
}

if('speechSynthesis' in window){
 chooseRussianVoice();
 speechSynthesis.onvoiceschanged=chooseRussianVoice;
}

function stopSpeech(){
 speechRunId++;
 if('speechSynthesis' in window){
  speechSynthesis.cancel();
 }
}

// Озвучка возвращает Promise: можно дождаться окончания фразы перед переходом.
function speakText(text){
 if(!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance==='undefined'){
  toast('Озвучка не поддерживается этим браузером');
  return Promise.resolve(false);
 }
 if(!text)return Promise.resolve(false);

 const runId=++speechRunId;
 speechSynthesis.cancel();

 return new Promise(resolve=>{
  const utterance=new SpeechSynthesisUtterance(String(text));
  let finished=false;
  let fallbackTimer=null;
  const finish=()=>{
   if(finished)return;
   finished=true;
   if(fallbackTimer)clearTimeout(fallbackTimer);
   resolve(true);
  };

  utterance.lang='ru-RU';
  utterance.rate=0.88;
  utterance.pitch=1.08;
  if(speechVoice)utterance.voice=speechVoice;
  utterance.onend=finish;
  utterance.onerror=finish;

  // Запасной таймер нужен для браузеров, которые иногда не вызывают onend.
  fallbackTimer=setTimeout(finish,Math.max(3500,String(text).length*115));
  // Небольшая пауза после cancel помогает Chrome корректно начать следующую фразу.
  setTimeout(()=>{
   if(runId!==speechRunId){finish();return;}
   try{speechSynthesis.speak(utterance);}catch(error){finish();}
  },80);
 });
}

/* =====================================
   КАРТОЧКИ ИГР
===================================== */

function renderGames(){
 grid.innerHTML='';

 games.forEach((g,i)=>{
  const visible=
   activeFilter==='all' ||
   (activeFilter==='free'&&g.free) ||
   (activeFilter==='paid'&&!g.free) ||
   activeFilter===g.cat;

  if(!visible)return;

  const card=document.createElement('article');

  card.className='game-card'+(!g.free?' locked-card':'');

  card.innerHTML=`
   ${!g.free?'<span class="locked-label">⭐ Доп. набор</span>':''}

   <div class="game-visual ${g.color}">
    <span>${g.emoji}</span>
   </div>

   <h3>${g.name}</h3>

   <p>${g.desc}</p>

   <div class="card-bottom">
    <span class="${g.free?'tag':'tag paid'}">
     ${g.free?'Бесплатно':'В наборе'}
    </span>

    <span class="meta">
     ${g.meta?g.meta:g.rounds?`${g.rounds} раундов · ${g.rounds*6} заданий`:g.skill}
    </span>

    <button class="card-open">
     ${g.free?'Открыть':'Подробнее'} →
    </button>
   </div>
  `;

  card.querySelector('button').addEventListener('click',()=>{
   openGameModal(i);
  });

  grid.appendChild(card);
 });
}

/* =====================================
   МОДАЛЬНОЕ ОКНО
===================================== */

function openModal(){
 document.getElementById('modal').classList.add('show');
 document.body.style.overflow='hidden';
}

function closeModal(){
 taskViewId++;
 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 stopSpeech();
 document.getElementById('modal').classList.remove('show');
 document.body.style.overflow='';
}

function setModalContent(emoji,title,text){
 document.getElementById('modalEmoji').textContent=emoji;
 document.getElementById('modalTitle').textContent=title;
 document.getElementById('modalText').textContent=text;
}

function openGameModal(i){
 const g=games[i];
 const playable = g.free || i===6;
 setModalContent(g.emoji,g.name,g.desc);
 const extra=document.getElementById('modalExtra');
 const actions=document.getElementById('modalActions');
 extra.innerHTML='';
 actions.innerHTML='';

 if(playable){
  const start=document.createElement('button');
  start.className='btn btn-yellow';
  start.textContent='🎮 Выбрать раунд';
  start.onclick=()=>{
   if(i===0)startFeedingGame();
   else if(i===2)startMemoryGame();
   else if(i===6)startSizeGame();
   else startGenericGame(i);
  };
  actions.appendChild(start);
 }else{
  const b=document.createElement('button');
  b.className='btn btn-yellow';
  b.textContent='Посмотреть дополнительный набор';
  b.onclick=()=>{
   closeModal();
   document.getElementById('about').scrollIntoView();
  };
  actions.appendChild(b);
 }

 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;
 actions.appendChild(close);
 openModal();
 const tail=!g.free
  ? ''
  : i===2
   ? ' В игре шесть раундов, в каждом нужно найти четыре пары.'
   : ' В игре шесть раундов, в каждом по шесть заданий.';
   if(i===6)tail+=' В игре шесть раундов, в каждом по шесть заданий на сравнение размеров.';
 speakText(g.name+'. '+g.desc+tail);
}

/* =====================================
   ОБЩАЯ СИСТЕМА ДЛЯ ИГР 2–6
===================================== */

let genericGameIndex=1;
let genericTaskIndex=0;
let genericTaskCompleted=false;

function startGenericGame(gameIndex){
 genericGameIndex=gameIndex;
 // Каждый новый запуск игры — новые случайные задания
 genericRounds[gameIndex]=makeGenericRounds(gameIndex);
 showGenericRoundPicker();
}

function showGenericRoundPicker(){
 const game=games[genericGameIndex];
 const rounds=genericRounds[genericGameIndex];
 setModalContent(game.emoji,'Выбери раунд','В каждом раунде — 6 заданий');
 const extra=document.getElementById('modalExtra');
 const actions=document.getElementById('modalActions');
 extra.innerHTML=`
  <div class="round-grid">
   ${rounds.map((round,i)=>{
    const previews=round.slice(0,6).map(task=>{
     if(task.kind==='count')return `<span>${task.target.emoji}</span>`;
     if(task.kind==='odd')return `<span>${task.choices[0].emoji}</span>`;
     return `<span>${task.target.emoji}</span>`;
    }).join('');
    return `<button class="round-card" type="button" data-round="${i}">
     <span class="round-number">${i+1}</span>
     <strong>Раунд ${i+1}</strong>
     <small>6 заданий</small>
     <span class="round-animals">${previews}</span>
    </button>`;
   }).join('')}
  </div>`;
 extra.querySelectorAll('.round-card').forEach(button=>{
  button.addEventListener('click',()=>{
   currentRound=Number(button.dataset.round);
   genericTaskIndex=0;
   showGenericTask();
  });
 });
 actions.innerHTML='';
 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;
 actions.appendChild(close);
 openModal();
 speakText('Выбери раунд. В каждом раунде шесть заданий.');
}

function genericStageMarkup(task){
 if(task.kind==='count'){
  return `<div class="animal-stage">
   <div class="task-animal" aria-hidden="true" style="font-size:42px;letter-spacing:-5px;white-space:nowrap">${Array(task.count).fill(task.target.emoji).join(' ')}</div>
   <div class="animal-speech">Посчитай предметы!</div>
  </div>`;
 }
 if(task.kind==='odd'){
  return `<div class="animal-stage">
   <div class="animal-speech">Посмотри на картинки ниже. Три картинки подходят друг к другу, а одна — нет.</div>
  </div>`;
 }
 if(task.kind==='color'){
  const colorMap={красный:'#ef5350',оранжевый:'#ff9b36',жёлтый:'#ffd447',зелёный:'#55b978',синий:'#4b9fe5',фиолетовый:'#9b72cf'};
  return `<div class="animal-stage">
   <div class="task-animal" aria-hidden="true"><span style="display:block;width:68px;height:68px;border-radius:50%;background:${colorMap[task.color]};border:5px solid #fff;box-shadow:0 4px 10px #00000018"></span></div>
   <div class="animal-speech">Найди предмет такого же цвета: <b>${task.color}</b>.</div>
  </div>`;
 }
 if(task.kind==='pair'){
  return `<div class="animal-stage">
   <div class="task-animal" id="pairTarget">${task.target.emoji}</div>
   <div class="animal-speech" id="pairPrompt">Запомни картинку! Через мгновение она спрячется.</div>
  </div>`;
 }
 return `<div class="animal-stage">
  <div class="task-animal">${task.target.emoji}</div>
  <div class="animal-speech">Найди тень этой картинки.</div>
 </div>`;
}

function showGenericTask(){
 taskViewId++;
 const thisViewId=taskViewId;
 currentTaskViewId=thisViewId;
 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 stopSpeech();
 genericTaskCompleted=false;

 const game=games[genericGameIndex];
 const task=genericRounds[genericGameIndex][currentRound][genericTaskIndex];
 const extra=document.getElementById('modalExtra');
 const actions=document.getElementById('modalActions');
 const dots=Array.from({length:6},(_,i)=>`
  <span class="progress-dot ${i<genericTaskIndex?'done':i===genericTaskIndex?'current':''}"></span>
 `).join('');

 const isShadow=task.kind==='shadow';
 const isPair=task.kind==='pair';

 // В игре «Найди тень» у вариантов нет ни названий, ни озвучки:
 // ребёнок сам догадывается, чей это силуэт.
 const choices=task.choices.map((choice,i)=>`
  <div class="food-card ${isShadow?'shadow-choice':''} ${isPair?'memory-card':''}" data-index="${i}" role="button" tabindex="0" aria-label="${isPair?'Закрытая карточка':isShadow?'Тень':choice.name}">
   <span class="food-picture">${isPair?'❔':choice.emoji}</span>
   ${isShadow?'':`<span class="food-name">${isPair?'Открой':choice.name}</span>`}
   ${(isPair||isShadow)?'':`<button class="food-speak" type="button" data-speak="${choice.name}" aria-label="Послушать: ${choice.name}">🔊</button>`}
  </div>
 `).join('');

 setModalContent(game.emoji,game.name,`Раунд ${currentRound+1} · задание ${genericTaskIndex+1} из 6`);
 extra.innerHTML=`
  <div class="game-progress">
   <span>Раунд ${currentRound+1} · задание ${genericTaskIndex+1} из 6</span>
   <div class="progress-dots">${dots}</div>
  </div>
  ${genericStageMarkup(task)}
  <div class="task-instruction">
   <strong>${task.instruction}</strong>
   <button class="speech-btn" id="repeatGenericTask" type="button">🔊 Озвучить</button>
  </div>
  <div class="food-title">${task.kind==='odd'?'Нажми на лишнюю картинку:':task.kind==='count'?'Выбери правильное число:':isPair?'Открой карточки и найди пару:':'Выбери один вариант:'}</div>
  <div class="food-grid">${choices}</div>
  <div class="feedback neutral" id="feedback">Послушай задание и выбери ответ.</div>
 `;
 actions.innerHTML='';
 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;
 actions.appendChild(close);

 document.getElementById('repeatGenericTask').onclick=()=>{
  if(isPair){
   const sample=document.getElementById('pairTarget');
   const prompt=document.getElementById('pairPrompt');
   if(sample)sample.textContent=task.target.emoji;
   if(prompt)prompt.textContent='Запомни картинку! Через мгновение она спрячется.';
   setTimeout(()=>{
    if(currentTaskViewId===thisViewId&&taskViewId===thisViewId){
     if(sample)sample.textContent='❔';
     if(prompt)prompt.textContent='Теперь открой карточки и найди такую же!';
    }
   },2500);
  }
  speakText(task.voice);
 };
 extra.querySelectorAll('.food-speak').forEach(button=>{
  button.addEventListener('click',event=>{
   event.stopPropagation();
   speakText(button.dataset.speak);
  });
 });
 extra.querySelectorAll('.food-card').forEach(card=>{
  card.addEventListener('click',event=>{
   if(event.target.closest('.food-speak'))return;
   chooseGenericOption(card);
  });
  card.addEventListener('keydown',event=>{
   if((event.key==='Enter'||event.key===' ')&&!event.target.closest('.food-speak')){
    event.preventDefault();
    chooseGenericOption(card);
   }
  });
 });
 openModal();
 setTimeout(()=>{
  if(currentTaskViewId===thisViewId&&taskViewId===thisViewId&&
     document.getElementById('modal').classList.contains('show')){
   speakText(task.voice);
  }
 },250);
 if(isPair){
  setTimeout(()=>{
   if(currentTaskViewId===thisViewId&&taskViewId===thisViewId&&
      document.getElementById('modal').classList.contains('show')){
    const sample=document.getElementById('pairTarget');
    const prompt=document.getElementById('pairPrompt');
    if(sample)sample.textContent='❔';
    if(prompt)prompt.textContent='Теперь открой карточки и найди такую же!';
   }
  },2500);
 }
}
function genericTaskStillVisible(taskIndex,viewId){
 return genericTaskIndex===taskIndex&&currentTaskViewId===viewId&&taskViewId===viewId&&
  document.getElementById('modal').classList.contains('show');
}

function chooseGenericOption(card){
 if(genericTaskCompleted)return;
 const task=genericRounds[genericGameIndex][currentRound][genericTaskIndex];
 const choice=task.choices[Number(card.dataset.index)];
 const feedback=document.getElementById('feedback');

 if(task.kind==='pair'&&!card.classList.contains('memory-revealed')){
  card.classList.add('memory-revealed');
  card.querySelector('.food-picture').textContent=choice.emoji;
  card.querySelector('.food-name').textContent=choice.name;
 }

 if(choice.correct){
  genericTaskCompleted=true;
  card.classList.add('selected-correct');
  // После верного ответа тень «оживает» и становится цветной картинкой
  if(task.kind==='shadow')card.classList.add('revealed');
  feedback.className='feedback good';
  feedback.textContent='🌟 Правильно! Молодец! Сейчас будет следующее задание.';
  document.querySelectorAll('#modalExtra .food-card').forEach(item=>item.style.pointerEvents='none');
  document.querySelectorAll('#modalExtra .food-speak').forEach(button=>button.disabled=true);
  const repeat=document.getElementById('repeatGenericTask');
  if(repeat)repeat.disabled=true;
  const answeredIndex=genericTaskIndex;
  const answeredView=currentTaskViewId;
  speakText(task.praise).then(()=>{
   if(genericTaskStillVisible(answeredIndex,answeredView)){
    autoAdvanceTimer=setTimeout(()=>{
     autoAdvanceTimer=null;
     if(!genericTaskStillVisible(answeredIndex,answeredView))return;
     if(genericTaskIndex<5){
      genericTaskIndex++;
      showGenericTask();
     }else if(currentRound<5){
      showGenericRoundFinished();
     }else{
      showGenericGameFinished();
     }
    },650);
   }
  });
 }else{
  card.classList.add('selected-wrong');
  feedback.className='feedback bad';
  feedback.textContent='Почти! Попробуй ещё раз 💚';
  speakText(task.hint);
  setTimeout(()=>{
   if(card.isConnected&&!genericTaskCompleted){
    card.classList.remove('selected-wrong');
    if(task.kind==='pair'&&!choice.correct){
     card.classList.remove('memory-revealed');
     card.querySelector('.food-picture').textContent='❔';
     card.querySelector('.food-name').textContent='Открой';
    }
   }
  },1100);
 }
}

function showGenericRoundFinished(){
 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 taskViewId++;
 stopSpeech();
 setModalContent('🌟','Раунд пройден!','Ты справился со всеми шестью заданиями!');
 document.getElementById('modalExtra').innerHTML=`
  <div class="animal-stage">
   <div class="task-animal">🏅</div>
   <div class="animal-speech">Отличная работа! Можно перейти дальше или выбрать другой раунд.</div>
  </div>
  <div class="feedback good">Раунд ${currentRound+1} из 6 завершён!</div>`;
 const actions=document.getElementById('modalActions');
 actions.innerHTML='';
 const next=document.createElement('button');
 next.className='btn btn-yellow';
 next.textContent='Следующий раунд →';
 next.onclick=()=>{currentRound++;genericTaskIndex=0;showGenericTask();};
 const choose=document.createElement('button');
 choose.className='btn btn-white';
 choose.textContent='Выбрать раунд';
 choose.onclick=showGenericRoundPicker;
 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;
 actions.append(next,choose,close);
 speakText('Ура! Раунд пройден! Ты выполнил все шесть заданий.');
}

function showGenericGameFinished(){
 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 taskViewId++;
 stopSpeech();
 setModalContent('🏆','Ты молодец!','Ты прошёл все 36 заданий!');
 document.getElementById('modalExtra').innerHTML=`
  <div class="animal-stage">
   <div class="task-animal">🎉⭐🏆</div>
   <div class="animal-speech">Ты справился со всеми раундами! УмноЁж тобой гордится!</div>
  </div>
  <div class="feedback good">⭐ 6 раундов · 36 заданий пройдено!</div>`;
 const actions=document.getElementById('modalActions');
 actions.innerHTML='';
 const again=document.createElement('button');
 again.className='btn btn-yellow';
 again.textContent='Играть ещё раз';
 again.onclick=()=>startGenericGame(genericGameIndex);
 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;
 actions.append(again,close);
 speakText('Ура! Ты прошёл все шесть раундов! Ты настоящий молодец!');
}

/* =====================================
   ИГРА «НАЙДИ ПАРУ» (поле 3 × 3, 4 пары)
   Открываешь первую карточку, потом вторую.
   Одинаковые — убираются. Разные — обе закрываются.
===================================== */

let memFirst=null;
let memBusy=false;
let memFound=0;

function memVisible(viewId){
 return currentTaskViewId===viewId && taskViewId===viewId &&
  document.getElementById('modal').classList.contains('show');
}

function startMemoryGame(){
 showMemoryRoundPicker();
}

function showMemoryRoundPicker(){
 setModalContent('🧠','Выбери раунд','В каждом раунде нужно найти 4 пары');
 const extra=document.getElementById('modalExtra');
 const actions=document.getElementById('modalActions');
 extra.innerHTML=`
  <div class="round-grid">
   ${memoryRounds.map((round,i)=>`
    <button class="round-card" type="button" data-round="${i}">
     <span class="round-number">${i+1}</span>
     <strong>Раунд ${i+1}</strong>
     <small>4 пары</small>
     <span class="round-animals two">${round.map(item=>`<span>${item[0]}</span>`).join('')}</span>
    </button>
   `).join('')}
  </div>`;
 extra.querySelectorAll('.round-card').forEach(button=>{
  button.addEventListener('click',()=>{
   currentRound=Number(button.dataset.round);
   showMemoryBoard();
  });
 });
 actions.innerHTML='';
 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;
 actions.appendChild(close);
 openModal();
 speakText('Выбери раунд. В каждом раунде нужно найти четыре пары.');
}

function showMemoryBoard(){
 taskViewId++;
 const viewId=taskViewId;
 currentTaskViewId=viewId;
 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 stopSpeech();

 memFirst=null;
 memBusy=false;
 memFound=0;

 const items=memoryRounds[currentRound];
 const cards=shuffleArray([...items,...items]);
 const cells=[];
 let k=0;

 for(let pos=0;pos<9;pos++){
  if(pos===4){
   cells.push('<div class="memory-free" aria-hidden="true">🦔</div>');
   continue;
  }
  const card=cards[k++];
  cells.push(`
   <button class="memory-tile" type="button" data-emoji="${card[0]}" data-name="${card[1]}" aria-label="Закрытая карточка">
    <span class="mt-pic">?</span>
    <span class="mt-name"></span>
   </button>
  `);
 }

 const dots=Array.from({length:4},()=>`<span class="progress-dot"></span>`).join('');

 setModalContent('🧠','Найди пару','Раунд '+(currentRound+1)+' из 6');

 const extra=document.getElementById('modalExtra');
 const actions=document.getElementById('modalActions');

 extra.innerHTML=`
  <div class="game-progress">
   <span>Раунд ${currentRound+1} · найди 4 пары</span>
   <div class="progress-dots" id="memDots">${dots}</div>
  </div>
  <div class="task-instruction memory-instruction">
   <strong>Открой две одинаковые картинки.</strong>
   <button class="speech-btn" id="repeatMemory" type="button">🔊 Озвучить</button>
  </div>
  <div class="memory-board" id="memoryBoard">${cells.join('')}</div>
  <div class="feedback neutral" id="feedback">Открой первую карточку.</div>
 `;

 actions.innerHTML='';
 const choose=document.createElement('button');
 choose.className='btn btn-white';
 choose.textContent='Выбрать раунд';
 choose.onclick=showMemoryRoundPicker;
 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;
 actions.append(choose,close);

 const voice='Открой две карточки. Если картинки одинаковые, они уберутся. Если разные, карточки закроются. Найди все четыре пары.';

 document.getElementById('repeatMemory').onclick=()=>{
  speakText(voice);
 };

 extra.querySelectorAll('.memory-tile').forEach(tile=>{
  tile.addEventListener('click',()=>flipMemoryTile(tile,viewId));
 });

 openModal();

 setTimeout(()=>{
  if(memVisible(viewId)){
   speakText(voice);
  }
 },250);
}

function closeMemoryTile(tile){
 tile.classList.remove('open','wrong');
 tile.querySelector('.mt-pic').textContent='?';
 tile.querySelector('.mt-name').textContent='';
 tile.setAttribute('aria-label','Закрытая карточка');
}

function flipMemoryTile(tile,viewId){
 if(!memVisible(viewId))return;
 if(memBusy)return;
 if(tile.classList.contains('open')||tile.classList.contains('removed'))return;

 const feedback=document.getElementById('feedback');

 tile.classList.add('open');
 tile.querySelector('.mt-pic').textContent=tile.dataset.emoji;
 tile.querySelector('.mt-name').textContent=tile.dataset.name;
 tile.setAttribute('aria-label',tile.dataset.name);

 speakText(tile.dataset.name);

 // Первая карточка — просто запоминаем
 if(!memFirst){
  memFirst=tile;
  feedback.className='feedback neutral';
  feedback.textContent='Теперь открой вторую карточку.';
  return;
 }

 // Вторая карточка — сравниваем
 const first=memFirst;
 memFirst=null;
 memBusy=true;

 if(first.dataset.emoji===tile.dataset.emoji){
  feedback.className='feedback good';
  feedback.textContent='🌟 Это пара! Молодец!';

  setTimeout(()=>{
   if(!memVisible(viewId))return;

   first.classList.add('removed');
   tile.classList.add('removed');
   memFound++;

   const dots=document.querySelectorAll('#memDots .progress-dot');
   dots.forEach((dot,i)=>{
    if(i<memFound)dot.classList.add('done');
   });

   memBusy=false;

   if(memFound===4){
    feedback.className='feedback good';
    feedback.textContent='🏅 Все пары найдены!';

    speakText('Ура! Все пары найдены! Молодец!').then(()=>{
     if(memVisible(viewId)){
      autoAdvanceTimer=setTimeout(()=>{
       autoAdvanceTimer=null;
       if(!memVisible(viewId))return;
       if(currentRound<5){
        showMemoryRoundFinished();
       }else{
        showMemoryGameFinished();
       }
      },650);
     }
    });
   }else{
    feedback.className='feedback neutral';
    feedback.textContent='Открой следующую карточку.';
    speakText('Есть пара!');
   }
  },900);

 }else{
  feedback.className='feedback bad';
  feedback.textContent='Не пара. Карточки закроются.';

  first.classList.add('wrong');
  tile.classList.add('wrong');

  setTimeout(()=>{
   if(!memVisible(viewId))return;

   closeMemoryTile(first);
   closeMemoryTile(tile);

   memBusy=false;

   feedback.className='feedback neutral';
   feedback.textContent='Попробуй ещё раз. Открой первую карточку.';
  },1100);
 }
}

function showMemoryRoundFinished(){
 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 taskViewId++;
 stopSpeech();
 setModalContent('🌟','Раунд пройден!','Ты нашёл все четыре пары!');
 document.getElementById('modalExtra').innerHTML=`
  <div class="animal-stage">
   <div class="task-animal">🏅</div>
   <div class="animal-speech">Отличная работа! Можно перейти дальше или выбрать другой раунд.</div>
  </div>
  <div class="feedback good">Раунд ${currentRound+1} из 6 завершён!</div>`;
 const actions=document.getElementById('modalActions');
 actions.innerHTML='';
 const next=document.createElement('button');
 next.className='btn btn-yellow';
 next.textContent='Следующий раунд →';
 next.onclick=()=>{currentRound++;showMemoryBoard();};
 const choose=document.createElement('button');
 choose.className='btn btn-white';
 choose.textContent='Выбрать раунд';
 choose.onclick=showMemoryRoundPicker;
 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;
 actions.append(next,choose,close);
 speakText('Ура! Раунд пройден! Ты нашёл все четыре пары.');
}

function showMemoryGameFinished(){
 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 taskViewId++;
 stopSpeech();
 setModalContent('🏆','Ты молодец!','Ты прошёл все 6 раундов!');
 document.getElementById('modalExtra').innerHTML=`
  <div class="animal-stage">
   <div class="task-animal">🎉⭐🏆</div>
   <div class="animal-speech">Ты нашёл все пары во всех раундах! УмноЁж тобой гордится!</div>
  </div>
  <div class="feedback good">⭐ 6 раундов · 24 пары найдено!</div>`;
 const actions=document.getElementById('modalActions');
 actions.innerHTML='';
 const again=document.createElement('button');
 again.className='btn btn-yellow';
 again.textContent='Играть ещё раз';
 again.onclick=startMemoryGame;
 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;
 actions.append(again,close);
 speakText('Ура! Ты прошёл все шесть раундов! Ты настоящий молодец!');
}

/* =====================================
   ИГРА «ПОКОРМИ ЗВЕРЯТ»
===================================== */

let currentRound=0;

function startFeedingGame(){
 showRoundPicker();
}

function showRoundPicker(){
 setModalContent('🐾','Выбери раунд','В каждом раунде — 6 новых животных');
 const extra=document.getElementById('modalExtra');
 const actions=document.getElementById('modalActions');
 extra.innerHTML=`
  <div class="round-grid">
   ${feedingRounds.map((round,i)=>`
    <button class="round-card" type="button" data-round="${i}">
     <span class="round-number">${i+1}</span>
     <strong>Раунд ${i+1}</strong>
     <small>6 заданий</small>
     <span class="round-animals">${round.map(item=>`<span>${item[0]}</span>`).join('')}</span>
    </button>
   `).join('')}
  </div>`;
 extra.querySelectorAll('.round-card').forEach(button=>{
  button.addEventListener('click',()=>{
   currentRound=Number(button.dataset.round);
   currentTask=currentRound*6;
   showFeedingTask();
  });
 });
 actions.innerHTML='';
 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;
 actions.appendChild(close);
 openModal();
 speakText('Выбери раунд. В каждом раунде тебя ждут шесть животных.');
}

/* =====================================
   ПРОВЕРКА ОТВЕТА
===================================== */

function thisTaskStillVisible(taskIndex, viewId){
 return currentTask===taskIndex && currentTaskViewId===viewId && taskViewId===viewId &&
  document.getElementById('modal').classList.contains('show');
}

function chooseFood(card){
 if(taskCompleted)return;

 const task=feedingTasks[currentTask];
 const index=Number(card.dataset.index);
 const food=task.foods[index];

 const feedback=document.getElementById('feedback');

 if(food.correct){
  taskCompleted=true;

  card.classList.add('selected-correct');

  feedback.className='feedback good';
  feedback.textContent='🌟 '+task.praise+' Сейчас будет следующее задание.';

  // После верного ответа блокируем варианты, озвучиваем похвалу и
  // автоматически открываем следующее животное после окончания фразы.
  document.querySelectorAll('#modalExtra .food-card').forEach(item=>{
   item.style.pointerEvents='none';
  });
  document.querySelectorAll('#modalExtra .food-speak').forEach(button=>{
   button.disabled=true;
  });
  const repeatButton=document.getElementById('repeatTask');
  if(repeatButton)repeatButton.disabled=true;

  const answeredTask=currentTask;
  const answeredViewId=currentTaskViewId;
  speakText(task.praise).then(()=>{
   if(thisTaskStillVisible(answeredTask, answeredViewId)){
    autoAdvanceTimer=setTimeout(()=>{
     autoAdvanceTimer=null;
     if(!thisTaskStillVisible(answeredTask, answeredViewId))return;
     if(currentTask<currentRound*6+5){
      currentTask++;
      showFeedingTask();
     }else if(currentRound<5){
      showRoundFinished();
     }else{
      showGameFinished();
     }
    },650);
   }
  });

 }else{
  card.classList.add('selected-wrong');

  feedback.className='feedback bad';
  feedback.textContent='Попробуй ещё раз! 💚';

  speakText(task.hint);

  setTimeout(()=>{
   if(card.isConnected && !taskCompleted){
    card.classList.remove('selected-wrong');
   }
  },1100);
 }
}

/* =====================================
   ЗАВЕРШЕНИЕ
===================================== */

function showRoundFinished(){
 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 taskViewId++;
 stopSpeech();
 setModalContent('🌟','Раунд пройден!','Ты справился со всеми шестью заданиями!');
 document.getElementById('modalExtra').innerHTML=`
  <div class="animal-stage">
   <div class="task-animal">🐾</div>
   <div class="animal-speech">Отличная работа! Можно выбрать следующий раунд или повторить этот.</div>
  </div>
  <div class="feedback good">🏅 Раунд ${currentRound+1} из 6 завершён!</div>`;
 const actions=document.getElementById('modalActions');
 actions.innerHTML='';
 const next=document.createElement('button');
 next.className='btn btn-yellow';
 next.textContent='Следующий раунд →';
 next.onclick=()=>{currentRound++;currentTask=currentRound*6;showFeedingTask();};
 const rounds=document.createElement('button');
 rounds.className='btn btn-white';
 rounds.textContent='Выбрать раунд';
 rounds.onclick=showRoundPicker;
 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;
 actions.append(next,rounds,close);
 speakText('Ура! Раунд пройден! Ты выполнил шесть заданий.');
}

function showGameFinished(){
 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 taskViewId++;
 stopSpeech();
 setModalContent(
  '🏆',
  'Ты молодец!',
  'Ты помог 36 животным найти подходящую еду!'
 );

 const extra=document.getElementById('modalExtra');
 const actions=document.getElementById('modalActions');

 extra.innerHTML=`
  <div class="animal-stage">
   <div class="animal-grid">
    <span>🐰</span><span>🐘</span><span>🐱</span>
    <span>🐻</span><span>🐼</span><span>🐴</span>
   </div>
   <div class="animal-speech">
    Все животные сыты и очень тебе благодарны!
    Ты настоящий помощник!
   </div>
  </div>

  <div class="feedback good">
   ⭐ Ты прошёл все 36 заданий!
  </div>
 `;

 actions.innerHTML='';

 const again=document.createElement('button');

 again.className='btn btn-yellow';
 again.textContent='Играть ещё раз';
 again.onclick=startFeedingGame;

 const close=document.createElement('button');

 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;

 actions.append(again,close);

 speakText('Ура! Ты помог всем зверятам! Ты настоящий молодец!');
}

/* =====================================
   УВЕДОМЛЕНИЯ
===================================== */

function toast(text){
 const el=document.getElementById('toast');

 el.textContent=text;
 el.classList.add('show');

 setTimeout(()=>{
  el.classList.remove('show');
 },2200);
}

/* =====================================
   ФИЛЬТРЫ
===================================== */

document.querySelectorAll('.filter').forEach(button=>{
 button.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(x=>{
   x.classList.remove('active');
  });

  button.classList.add('active');

  activeFilter=button.dataset.filter;

  renderGames();
 });
});

/* =====================================
   ОБРАБОТЧИКИ
===================================== */

document.getElementById('modalClose').onclick=closeModal;

document.getElementById('modal').addEventListener('click',event=>{
 if(event.target.id==='modal'){
  closeModal();
 }
});

document.addEventListener('keydown',event=>{
 if(event.key==='Escape'){
  closeModal();
 }
});

document.getElementById('bundleBtn').onclick=()=>{
 setModalContent(
  '🎁',
  'Дополнительный набор УмноЁжа',
  'В наборе 12 новых игр. В этом прототипе кнопка покупки демонстрационная: платёжная система ещё не подключена.'
 );

 document.getElementById('modalExtra').innerHTML=`
  <p style="font-weight:900;color:#d78b1e">
   Стартовая цена в концепции: 99 ₽
  </p>
 `;

 const actions=document.getElementById('modalActions');

 actions.innerHTML='';

 const button=document.createElement('button');

 button.className='btn btn-yellow';
 button.textContent='Понятно';

 button.onclick=()=>{
  closeModal();
  toast('Демонстрация: оплата пока не подключена');
 };

 actions.appendChild(button);

 openModal();

 speakText(
  'Дополнительный набор УмноЁжа. В наборе 12 новых игр. Оплата пока не подключена.'
 );
};

document.getElementById('menuToggle').onclick=()=>{
 document.getElementById('navlinks').classList.toggle('open');
};

document.querySelectorAll('.navlinks a').forEach(a=>{
 a.addEventListener('click',()=>{
  document.getElementById('navlinks').classList.remove('open');
 });
});

/* =====================================
   ЗАПУСК
===================================== */



let sizeRound=0;
let sizeTaskIndex=0;
let sizeTaskCompleted=false;
let sizeBusy=false;

function sizeVisible(viewId){
 return currentTaskViewId===viewId && taskViewId===viewId &&
  document.getElementById('modal').classList.contains('show');
}

function startSizeGame(){
 showSizeRoundPicker();
}

function showSizeRoundPicker(){
 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 taskViewId++;
 stopSpeech();

 sizeBusy=false;
 sizeTaskCompleted=false;

 setModalContent('📏','Большой и маленький','В каждом раунде 6 заданий на сравнение размеров');

 const extra=document.getElementById('modalExtra');
 const actions=document.getElementById('modalActions');

 extra.innerHTML=`
  <div class="round-grid">
   ${sizeRounds.map((round,i)=>`
    <button class="round-card" type="button" data-round="${i}">
     <span class="round-number">${i+1}</span>
     <strong>Раунд ${i+1}</strong>
     <small>6 заданий</small>
     <span class="round-animals two">${round.slice(0,4).map(task=>`<span>${task.emoji}</span>`).join('')}</span>
    </button>
   `).join('')}
  </div>`;

 extra.querySelectorAll('.round-card').forEach(button=>{
  button.addEventListener('click',()=>{
   sizeRound=Number(button.dataset.round);
   sizeTaskIndex=0;
   showSizeTask();
  });
 });

 actions.innerHTML='';
 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;
 actions.appendChild(close);

 openModal();
 speakText('Выбери раунд. В каждом раунде шесть заданий на сравнение размеров.');
}

function showSizeTask(){
 taskViewId++;
 const viewId=taskViewId;
 currentTaskViewId=viewId;

 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 stopSpeech();

 sizeTaskCompleted=false;
 sizeBusy=false;

 const task=sizeRounds[sizeRound][sizeTaskIndex];
 const choices=shuffleArray(task.choices.map((choice,index)=>({choice,index})));
 const dots=Array.from({length:6},(_,i)=>
 `<span class="progress-dot${i<sizeTaskIndex?' done':''}"></span>`
).join('');


 setModalContent('📏','Большой и маленький','Раунд '+(sizeRound+1)+' из 6');

 const extra=document.getElementById('modalExtra');
 const actions=document.getElementById('modalActions');

 extra.innerHTML=`
  <div class="game-progress">
   <span>Раунд ${sizeRound+1} · задание ${sizeTaskIndex+1} из 6</span>
   <div class="progress-dots" id="sizeDots">${dots}</div>
  </div>
  <div class="task-instruction size-instruction">
   <strong>${task.instruction}</strong>
   <button class="speech-btn" id="repeatSize" type="button">🔊 Озвучить</button>
  </div>
  <div class="size-stage">
   <div class="size-target ${task.targetSize}" aria-label="${task.name}">
    <span class="food-picture">${task.emoji}</span>
    <strong>${task.name}</strong>
   </div>
   <div class="food-grid size-grid">
    ${choices.map(item=>`
     <button class="food-card size-card ${item.choice.size==='small'?'small':'large'}"
      type="button" data-choice="${item.index}" aria-label="${item.choice.name}">
      <span class="food-picture">${item.choice.emoji}</span>
      <span class="food-name">${item.choice.name}</span>
     </button>
    `).join('')}
   </div>
  </div>
  <div class="feedback neutral" id="sizeFeedback">Выбери один вариант.</div>`;

 actions.innerHTML='';

 const choose=document.createElement('button');
 choose.className='btn btn-white';
 choose.textContent='Выбрать раунд';
 choose.onclick=showSizeRoundPicker;

 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;

 actions.append(choose,close);

 document.getElementById('repeatSize').onclick=()=>{
  speakText(task.voice);
 };

 extra.querySelectorAll('.size-card').forEach(card=>{
  card.addEventListener('click',()=>{
   chooseSizeOption(Number(card.dataset.choice),viewId);
  });
 });

 openModal();

 setTimeout(()=>{
  if(sizeVisible(viewId))speakText(task.voice);
 },250);
}



function showSizeRoundFinished(){
 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 taskViewId++;
 stopSpeech();

 setModalContent('🌟','Раунд пройден!','Ты правильно сравнил все размеры!');

 document.getElementById('modalExtra').innerHTML=`
  <div class="size-stage">
   <div class="size-target big">
    <span class="food-picture">🏅</span>
    <strong>Отличная работа!</strong>
   </div>
  </div>
  <div class="feedback good">Раунд ${sizeRound+1} из 6 завершён!</div>`;

 const actions=document.getElementById('modalActions');
 actions.innerHTML='';

 const next=document.createElement('button');
 next.className='btn btn-yellow';
 next.textContent='Следующий раунд →';
 next.onclick=()=>{
  sizeRound++;
  sizeTaskIndex=0;
  showSizeTask();
 };

 const choose=document.createElement('button');
 choose.className='btn btn-white';
 choose.textContent='Выбрать раунд';
 choose.onclick=showSizeRoundPicker;

 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;

 actions.append(next,choose,close);

 openModal();
 speakText('Ура! Раунд пройден! Ты правильно сравнил все размеры!');
}

function showSizeGameFinished(){
 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 taskViewId++;
 stopSpeech();

 setModalContent('🏆','Ты молодец!','Ты прошёл все 6 раундов!');

 document.getElementById('modalExtra').innerHTML=`
  <div class="size-stage">
   <div class="size-target big">
    <span class="food-picture">🎉⭐🏆</span>
    <strong>Ты отлично сравниваешь размеры!</strong>
   </div>
  </div>
  <div class="feedback good">⭐ 6 раундов · 36 заданий выполнено!</div>`;

 const actions=document.getElementById('modalActions');
 actions.innerHTML='';

 const again=document.createElement('button');
 again.className='btn btn-yellow';
 again.textContent='Играть ещё раз';
 again.onclick=startSizeGame;

 const close=document.createElement('button');
 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;

 actions.append(again,close);

 openModal();
 speakText('Ура! Ты прошёл все шесть раундов! Ты отлично умеешь сравнивать размеры!');
}


renderGames();
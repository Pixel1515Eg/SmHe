function showFeedingTask(){
 taskViewId++;
 const thisViewId=taskViewId;
 currentTaskViewId=thisViewId;
 if(autoAdvanceTimer){clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
 stopSpeech();
 taskCompleted=false;

 const task=feedingTasks[currentTask];

 setModalContent(
  task.animal,
  'Покорми зверят',
  'Раунд '+(currentRound+1)+' · задание '+(currentTask-currentRound*6+1)+' из 6'
 );

 const extra=document.getElementById('modalExtra');
 const actions=document.getElementById('modalActions');

 actions.innerHTML='';

 const roundStart=currentRound*6;
 const roundTaskIndex=currentTask-roundStart;
 const dots=feedingRounds[currentRound].map((_,i)=>`
  <span class="progress-dot ${
   i<roundTaskIndex?'done':i===roundTaskIndex?'current':''
  }"></span>
 `).join('');

 const foods=task.foods.map((food,i)=>`
  <div class="food-card" data-index="${i}">
   <span class="food-picture">${food.emoji}</span>
   <span class="food-name">${food.name}</span>
   <button
    class="food-speak"
    type="button"
    data-speak="${food.name}"
    aria-label="Послушать: ${food.name}">
    🔊
   </button>
  </div>
 `).join('');

 extra.innerHTML=`
  <div class="game-progress">
   <span>Раунд ${currentRound+1} · задание ${roundTaskIndex+1} из 6</span>
   <div class="progress-dots">${dots}</div>
  </div>

  <div class="animal-stage">
   <div class="task-animal">${task.animal}</div>
   <div class="animal-speech">
    Привет! Я ${task.name.toLowerCase()}!
    Помоги мне выбрать еду!
   </div>
  </div>

  <div class="task-instruction">
   <strong>${task.instruction}</strong>
   <button class="speech-btn" id="repeatTask" type="button">
    🔊 Озвучить
   </button>
  </div>

  <div class="food-title">Выбери один вариант:</div>

  <div class="food-grid">
   ${foods}
  </div>

  <div class="feedback neutral" id="feedback">
   Нажми на картинку с едой.
  </div>
 `;

 const close=document.createElement('button');

 close.className='btn btn-white';
 close.textContent='Закрыть';
 close.onclick=closeModal;

 actions.appendChild(close);

 document.getElementById('repeatTask').onclick=()=>{
  speakText(task.voice);
 };

 /* Озвучивание названий */

 extra.querySelectorAll('.food-speak').forEach(button=>{
  button.addEventListener('click',event=>{
   event.stopPropagation();
   speakText(button.dataset.speak);
  });
 });

 /* Выбор ответа */

 extra.querySelectorAll('.food-card').forEach(card=>{
  card.addEventListener('click',event=>{
   if(event.target.closest('.food-speak'))return;
   chooseFood(card);
  });
 });

 openModal();

 setTimeout(()=>{
  if(currentTaskViewId===thisViewId && taskViewId===thisViewId &&
     document.getElementById('modal').classList.contains('show')){
   speakText(task.voice);
  }
 },250);
}
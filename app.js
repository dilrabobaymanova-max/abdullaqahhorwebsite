// ===== NAVIGATION =====
const navbar=document.getElementById('navbar'),navToggle=document.getElementById('nav-toggle'),navMenu=document.getElementById('nav-menu');
window.addEventListener('scroll',()=>{navbar.classList.toggle('scrolled',window.scrollY>50);updateActiveNav()});
navToggle.addEventListener('click',()=>{navToggle.classList.toggle('open');navMenu.classList.toggle('open')});
document.querySelectorAll('.nav-link').forEach(l=>l.addEventListener('click',()=>{navToggle.classList.remove('open');navMenu.classList.remove('open')}));
function updateActiveNav(){const sections=document.querySelectorAll('.section, .hero');let cur='';sections.forEach(s=>{if(window.scrollY>=s.offsetTop-200)cur=s.id});document.querySelectorAll('.nav-link').forEach(l=>{l.classList.toggle('active',l.dataset.section===cur)})}

// ===== STAT COUNTER =====
function animateCounters(){document.querySelectorAll('.stat-number').forEach(el=>{const target=+el.dataset.target;let current=0;const inc=target/60;const timer=setInterval(()=>{current+=inc;if(current>=target){el.textContent=target;clearInterval(timer)}else el.textContent=Math.ceil(current)},30)})}
let statsAnimated=false;
const heroObserver=new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!statsAnimated){statsAnimated=true;animateCounters()}},{threshold:0.5});
heroObserver.observe(document.querySelector('.hero-stats'));

// ===== PARTICLES =====
const canvas=document.getElementById('particles-canvas'),ctx=canvas.getContext('2d');
let particles=[];
function resizeCanvas(){canvas.width=window.innerWidth;canvas.height=window.innerHeight}
resizeCanvas();window.addEventListener('resize',resizeCanvas);
class Particle{constructor(){this.reset()}reset(){this.x=Math.random()*canvas.width;this.y=Math.random()*canvas.height;this.size=Math.random()*2+0.5;this.speedX=(Math.random()-0.5)*0.5;this.speedY=(Math.random()-0.5)*0.5;this.opacity=Math.random()*0.5+0.1}update(){this.x+=this.speedX;this.y+=this.speedY;if(this.x<0||this.x>canvas.width||this.y<0||this.y>canvas.height)this.reset()}draw(){ctx.beginPath();ctx.arc(this.x,this.y,this.size,0,Math.PI*2);ctx.fillStyle=`rgba(212,168,75,${this.opacity})`;ctx.fill()}}
for(let i=0;i<60;i++)particles.push(new Particle());
function animateParticles(){ctx.clearRect(0,0,canvas.width,canvas.height);particles.forEach(p=>{p.update();p.draw()});requestAnimationFrame(animateParticles)}
animateParticles();

// ===== SCROLL ANIMATIONS =====
const fadeObserver=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:0.1});
document.querySelectorAll('.timeline-item,.work-card,.test-card,.game-card').forEach(el=>{el.classList.add('fade-in');fadeObserver.observe(el)});

// ===== WORKS =====
function renderWorks(filter='all'){
  const grid=document.getElementById('works-grid');grid.innerHTML='';
  const filtered=filter==='all'?worksData:worksData.filter(w=>w.type===filter||(filter==='roman'&&w.type==='roman'));
  filtered.forEach(w=>{
    const typeClass=w.type;
    const typeLabel=w.type==='hikoya'?'Hikoya':w.type==='roman'?'Roman/Qissa':'Pyesa';
    const card=document.createElement('div');card.className='work-card fade-in visible';
    card.innerHTML=`<span class="work-card-type ${typeClass}">${typeLabel}</span><h3>${w.title}</h3><p class="work-card-year">${w.year}-yil</p><p>${w.desc}</p><div class="work-card-footer"><span class="work-read-btn">O'qish →</span></div>`;
    card.onclick=()=>openWork(w);grid.appendChild(card)
  });
}
document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderWorks(btn.dataset.filter)})
});
renderWorks();

function openWork(w){
  const modal=document.getElementById('work-modal');
  const typeLabel=w.type==='hikoya'?'Hikoya':w.type==='roman'?'Roman/Qissa':'Pyesa';
  document.getElementById('work-modal-content').innerHTML=`<h2>${w.title}</h2><span class="work-type-badge">${typeLabel}</span><p class="work-year">${w.year}-yil</p><div class="work-full-text"><p>${w.text}</p></div>`;
  modal.classList.add('active');document.body.style.overflow='hidden';
}
function closeModal(id){document.getElementById(id).classList.remove('active');document.body.style.overflow=''}

// ===== TESTS =====
function renderTests(){
  const grid=document.getElementById('tests-grid');grid.innerHTML='';
  testsData.forEach(t=>{
    const card=document.createElement('div');card.className='test-card fade-in visible';
    card.innerHTML=`<div class="test-card-icon">${t.icon}</div><h3>${t.title}</h3><p class="test-card-info">${t.desc}</p><div class="test-card-meta"><span>📝 ${t.count} savol</span><span>⏱️ ${t.time}</span></div><button class="test-start-btn" onclick="startTest('${t.id}')">Boshlash</button>`;
    grid.appendChild(card)
  });
}
renderTests();

let currentTest=null,currentQ=0,testScore=0;
function startTest(id){
  currentTest=testsData.find(t=>t.id===id);currentQ=0;testScore=0;
  document.getElementById('test-modal').classList.add('active');document.body.style.overflow='hidden';
  showQuestion();
}
function showQuestion(){
  if(currentQ>=currentTest.questions.length){showTestResult();return}
  const q=currentTest.questions[currentQ];const progress=((currentQ)/currentTest.questions.length)*100;
  let html=`<div class="test-container"><div class="test-header"><h2>${currentTest.title}</h2><p style="color:var(--text-muted)">${currentQ+1}/${currentTest.questions.length}</p><div class="test-progress"><div class="test-progress-bar" style="width:${progress}%"></div></div></div>`;
  html+=`<p class="test-question"><span class="test-question-num">${currentQ+1}.</span> ${q.q}</p><div class="test-options">`;
  q.opts.forEach((opt,i)=>{html+=`<button class="test-option" onclick="checkAnswer(${i},${q.ans})">${opt}</button>`});
  html+=`</div></div>`;
  document.getElementById('test-modal-content').innerHTML=html;
}
function checkAnswer(selected,correct){
  const options=document.querySelectorAll('.test-option');
  options.forEach((opt,i)=>{opt.classList.add('disabled');if(i===correct)opt.classList.add('correct');if(i===selected&&i!==correct)opt.classList.add('wrong')});
  if(selected===correct)testScore++;
  setTimeout(()=>{currentQ++;showQuestion()},1000);
}
function showTestResult(){
  const pct=Math.round((testScore/currentTest.questions.length)*100);
  let msg=pct>=80?"Ajoyib natija! 🎉":pct>=60?"Yaxshi! 👏":pct>=40?"O'rtacha natija 📚":"Ko'proq o'qing! 📖";
  document.getElementById('test-modal-content').innerHTML=`<div class="test-result"><h2>Natija</h2><div class="score">${pct}%</div><p>${testScore}/${currentTest.questions.length} to'g'ri javob</p><p>${msg}</p><button class="retry-btn" onclick="startTest('${currentTest.id}')">Qayta urinish</button></div>`;
}

// ===== MEMORY GAME =====
let memoryCards=[],memoryFlipped=[],memoryMatched=0,memoryMoves=0,memoryLocked=false;
function startMemoryGame(){
  memoryCards=[];memoryFlipped=[];memoryMatched=0;memoryMoves=0;memoryLocked=false;
  memoryPairs.forEach(p=>{memoryCards.push({id:Math.random(),text:p.text,pairId:p.text});memoryCards.push({id:Math.random(),text:p.match,pairId:p.text})});
  memoryCards.sort(()=>Math.random()-0.5);
  const modal=document.getElementById('game-modal');modal.classList.add('active');document.body.style.overflow='hidden';
  renderMemoryBoard();
}
function renderMemoryBoard(){
  let html=`<h2 style="text-align:center;font-family:'Playfair Display',serif;color:var(--accent);margin-bottom:8px">Xotira o'yini</h2><p style="text-align:center;color:var(--text-muted);margin-bottom:16px">Asar nomlarini ularning ma'lumotlari bilan juftlang</p>`;
  html+=`<div class="game-stats"><div class="game-stat"><div class="game-stat-value" id="memory-moves">${memoryMoves}</div><div class="game-stat-label">Urinishlar</div></div><div class="game-stat"><div class="game-stat-value" id="memory-pairs">${memoryMatched}/${memoryPairs.length}</div><div class="game-stat-label">Juftliklar</div></div></div>`;
  html+=`<div class="memory-board">`;
  memoryCards.forEach((c,i)=>{html+=`<div class="memory-card" onclick="flipCard(${i})"><div class="memory-card-inner"><div class="memory-card-front">?</div><div class="memory-card-back">${c.text}</div></div></div>`});
  html+=`</div>`;
  document.getElementById('game-modal-content').innerHTML=html;
}
function flipCard(i){
  if(memoryLocked)return;
  const cards=document.querySelectorAll('.memory-card');const card=cards[i];
  if(card.classList.contains('flipped')||card.classList.contains('matched'))return;
  card.classList.add('flipped');memoryFlipped.push(i);
  if(memoryFlipped.length===2){
    memoryLocked=true;memoryMoves++;
    document.getElementById('memory-moves').textContent=memoryMoves;
    const[a,b]=memoryFlipped;
    if(memoryCards[a].pairId===memoryCards[b].pairId){
      cards[a].classList.add('matched');cards[b].classList.add('matched');
      memoryMatched++;document.getElementById('memory-pairs').textContent=`${memoryMatched}/${memoryPairs.length}`;
      memoryFlipped=[];memoryLocked=false;
      if(memoryMatched===memoryPairs.length)setTimeout(()=>alert(`Tabriklaymiz! 🎉 ${memoryMoves} urinishda yakunladingiz!`),500);
    }else{
      setTimeout(()=>{cards[a].classList.remove('flipped');cards[b].classList.remove('flipped');memoryFlipped=[];memoryLocked=false},1000);
    }
  }
}

// ===== WORD GAME =====
let wordIndex=0,wordScore=0;
function startWordGame(){
  wordIndex=0;wordScore=0;
  const modal=document.getElementById('game-modal');modal.classList.add('active');document.body.style.overflow='hidden';
  showWord();
}
function showWord(){
  if(wordIndex>=wordGameData.length){
    document.getElementById('game-modal-content').innerHTML=`<div class="test-result"><h2>O'yin tugadi!</h2><div class="score">${wordScore}/${wordGameData.length}</div><p>Siz ${wordScore} ta so'zni to'g'ri topdingiz</p><button class="retry-btn" onclick="startWordGame()">Qaytadan</button></div>`;return;
  }
  const w=wordGameData[wordIndex];
  document.getElementById('game-modal-content').innerHTML=`<div class="word-game-container"><h2 style="font-family:'Playfair Display',serif;color:var(--accent);margin-bottom:8px">So'z jumboq</h2><p style="color:var(--text-muted)">${wordIndex+1}/${wordGameData.length}</p><div class="scrambled-word">${w.scrambled}</div><p class="word-hint">💡 ${w.hint}</p><input type="text" class="word-input" id="word-input" placeholder="Javobingiz..." onkeypress="if(event.key==='Enter')checkWord()" autofocus><div class="word-feedback" id="word-feedback"></div><div class="word-score">Ball: ${wordScore}/${wordGameData.length}</div><button class="test-next-btn" onclick="checkWord()" style="margin-top:16px">Tekshirish</button></div>`;
  setTimeout(()=>document.getElementById('word-input')?.focus(),100);
}
function checkWord(){
  const input=document.getElementById('word-input');const val=input.value.trim().toUpperCase();
  const correct=wordGameData[wordIndex].answer;
  if(val===correct){wordScore++;input.classList.add('correct');document.getElementById('word-feedback').innerHTML='<span style="color:#4caf50">✅ To\'g\'ri!</span>';
  }else{input.classList.add('wrong');document.getElementById('word-feedback').innerHTML=`<span style="color:#f44336">❌ Noto'g'ri! Javob: ${correct}</span>`}
  setTimeout(()=>{wordIndex++;showWord()},1200);
}

// ===== SPEED QUIZ =====
let speedTimer=30,speedScore2=0,speedIdx=0,speedInterval=null,speedQuestions=[];
function startSpeedQuiz(){
  speedTimer=30;speedScore2=0;speedIdx=0;
  speedQuestions=[...speedQuizData].sort(()=>Math.random()-0.5);
  const modal=document.getElementById('game-modal');modal.classList.add('active');document.body.style.overflow='hidden';
  showSpeedQ();
  clearInterval(speedInterval);
  speedInterval=setInterval(()=>{speedTimer--;document.getElementById('speed-time').textContent=speedTimer;if(speedTimer<=0){clearInterval(speedInterval);endSpeedQuiz()}},1000);
}
function showSpeedQ(){
  if(speedIdx>=speedQuestions.length){clearInterval(speedInterval);endSpeedQuiz();return}
  const q=speedQuestions[speedIdx];
  document.getElementById('game-modal-content').innerHTML=`<div class="speed-quiz"><h2 style="font-family:'Playfair Display',serif;color:var(--accent)">Tezkor viktorina</h2><div class="speed-timer" id="speed-time">${speedTimer}</div><p class="speed-score-display">Ball: ${speedScore2}</p><p class="test-question" style="text-align:center;font-size:1.3rem">${q.q}</p><input type="text" class="word-input" id="speed-input" placeholder="Javobingiz..." onkeypress="if(event.key==='Enter')checkSpeed()" autofocus><button class="test-next-btn" onclick="checkSpeed()" style="margin-top:16px">Javob</button><button class="test-next-btn" onclick="speedIdx++;showSpeedQ()" style="margin-top:8px;background:var(--glass);color:var(--text)">O'tkazib yuborish</button></div>`;
  setTimeout(()=>document.getElementById('speed-input')?.focus(),100);
}
function checkSpeed(){
  const val=document.getElementById('speed-input').value.trim().toLowerCase();
  if(val===speedQuestions[speedIdx].a.toLowerCase())speedScore2++;
  speedIdx++;showSpeedQ();
}
function endSpeedQuiz(){
  document.getElementById('game-modal-content').innerHTML=`<div class="test-result"><h2>Vaqt tugadi! ⏱️</h2><div class="score">${speedScore2}</div><p>${speedQuestions.length} savoldan ${speedScore2} tasiga to'g'ri javob berdingiz</p><button class="retry-btn" onclick="startSpeedQuiz()">Qaytadan</button></div>`;
}
function closeGameModal(){clearInterval(speedInterval);closeModal('game-modal')}

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach(m=>{m.addEventListener('click',e=>{if(e.target===m){if(m.id==='game-modal')closeGameModal();else closeModal(m.id)}})});

const appContainer = document.querySelector('.app-container');
const slides = document.querySelectorAll('.slide');
const progressContainer = document.getElementById('progress-bars');
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');

let currentIndex = 0;
let isPlaying = false;

// สร้างเลเยอร์หัวใจตก + กลิตเตอร์วิบวับ
function initCuteEffects() {
  const layer = document.createElement('div');
  layer.classList.add('falling-layer');
  appContainer.appendChild(layer);

  // อิโมจิหัวใจและของน่ารักๆ ฟีลหิมะ
  const emojis = ['💗', '💕', '💖', '🩷', '🤍', '🎀', '🌸', '✨'];
  for (let i = 0; i < 20; i++) {
    const item = document.createElement('span');
    item.classList.add('falling-item');
    item.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    item.style.left = Math.random() * 100 + '%';
    item.style.fontSize = (Math.random() * 14 + 14) + 'px';
    item.style.animationDuration = (Math.random() * 5 + 6) + 's';
    item.style.animationDelay = (Math.random() * 8) + 's';
    layer.appendChild(item);
  }

  // จุดกลิตเตอร์วิบวับ
  for (let i = 0; i < 28; i++) {
    const dot = document.createElement('span');
    dot.classList.add('glitter-dot');
    const size = Math.random() * 5 + 4;
    dot.style.width = size + 'px';
    dot.style.height = size + 'px';
    dot.style.left = Math.random() * 100 + '%';
    dot.style.top = Math.random() * 100 + '%';
    dot.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
    dot.style.animationDelay = (Math.random() * 4) + 's';
    layer.appendChild(dot);
  }
}

// สร้างแถบ Progress
slides.forEach(() => {
  const seg = document.createElement('div');
  seg.classList.add('progress-segment');
  const fill = document.createElement('div');
  fill.classList.add('progress-fill');
  seg.appendChild(fill);
  progressContainer.appendChild(seg);
});

const segments = document.querySelectorAll('.progress-segment');

function updateSlide() {
  slides.forEach((slide, idx) => {
    slide.classList.toggle('active', idx === currentIndex);
    if (idx === currentIndex) {
      const numEl = slide.querySelector('.big-number');
      if (numEl) animateNumber(numEl);
    }
  });

  segments.forEach((seg, idx) => {
    seg.classList.toggle('completed', idx < currentIndex);
    seg.classList.toggle('active', idx === currentIndex);
  });
}

function animateNumber(el) {
  const target = +el.getAttribute('data-target');
  let count = 0;
  const step = Math.ceil(target / 40);
  el.innerText = '0';
  const timer = setInterval(() => {
    count += step;
    if (count >= target) {
      el.innerText = target.toLocaleString();
      clearInterval(timer);
    } else {
      el.innerText = count.toLocaleString();
    }
  }, 25);
}

// ฟังก์ชันตรวจคำตอบ Quiz
function checkAnswer(button, event) {
  event.stopPropagation();
  const isCorrect = button.getAttribute('data-correct') === 'true';
  const feedback = document.getElementById('quiz-feedback');
  const allBtns = document.querySelectorAll('.quiz-btn');

  allBtns.forEach(b => b.classList.remove('correct', 'wrong'));

  if (isCorrect) {
    button.classList.add('correct');
    feedback.innerText = 'ถูกต้องนะค้าบ! 🥳 เปิดดูวนไปทั้งปีไม่เบื่อเลย 💖';
  } else {
    button.classList.add('wrong');
    feedback.innerText = 'เกือบถูกแล้วนะ! ลองทายใหม่อีกทีสิ 🥺';
  }
}

function nextSlide() {
  if (!isPlaying) toggleMusic(true);
  if (currentIndex < slides.length - 1) {
    currentIndex++;
    updateSlide();
  }
}

function prevSlide() {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlide();
  }
}

function restartWrapped() {
  currentIndex = 0;
  document.querySelectorAll('.quiz-btn').forEach(b => b.classList.remove('correct', 'wrong'));
  const feedback = document.getElementById('quiz-feedback');
  if (feedback) feedback.innerText = '';
  updateSlide();
}

function toggleMusic(forcePlay = false) {
  if (forcePlay || !isPlaying) {
    music.play().then(() => {
      isPlaying = true;
      musicBtn.innerText = '🔊';
    }).catch(() => {});
  } else {
    music.pause();
    isPlaying = false;
    musicBtn.innerText = '🔇';
  }
}

musicBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleMusic();
});

initCuteEffects();
updateSlide();

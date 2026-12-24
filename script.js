const slides = document.querySelectorAll('.slide');
const progressContainer = document.getElementById('progress-bars');
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');

let currentIndex = 0;
let isPlaying = false;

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
      slide.style.background = slide.getAttribute('data-bg');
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
  event.stopPropagation(); // กันไม่ให้คลิกทะลุไปเปลี่ยนสไลด์
  const isCorrect = button.getAttribute('data-correct') === 'true';
  const feedback = document.getElementById('quiz-feedback');
  const allBtns = document.querySelectorAll('.quiz-btn');

  // ล้างสีเดิมของปุ่มก่อน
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
  // รีเซ็ตคำตอบ Quiz เมื่อดูใหม่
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

updateSlide();

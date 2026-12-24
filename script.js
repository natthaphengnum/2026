const slides = document.querySelectorAll('.slide');
const progressContainer = document.getElementById('progress-bars');
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');

let currentIndex = 0;
let isPlaying = false;

// สร้างแถบ Progress ตามจำนวนสไลด์
slides.forEach((_, idx) => {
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
      slide.style.backgroundColor = slide.getAttribute('data-bg');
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

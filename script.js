// Departure date/time: adjust here if flight times change
const DEPARTURE_DATE = new Date('2026-08-31T06:00:00+02:00');

const envelope = document.getElementById('envelope');
const revealScreen = document.getElementById('reveal-screen');
const mainSite = document.getElementById('main-site');
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const colors = ['#c0392b', '#1f6f4a', '#cf9d43', '#fdfaf4', '#d97b4f'];
let particles = [];

function spawnConfetti(count) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.3,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: 2 + Math.random() * 3,
      speedX: (Math.random() - 0.5) * 2,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 8,
      shape: Math.random() > 0.5 ? 'rect' : 'circle'
    });
  }
}

let animating = false;
function animateConfetti() {
  if (!animating) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotationSpeed;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    if (p.shape === 'rect') {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });
  particles = particles.filter(p => p.y < canvas.height + 30);
  if (particles.length === 0 && animating) {
    animating = false;
    return;
  }
  requestAnimationFrame(animateConfetti);
}

function startConfetti() {
  spawnConfetti(160);
  if (!animating) {
    animating = true;
    animateConfetti();
  }
}

function openSurprise() {
  envelope.classList.add('open');
  startConfetti();
  setTimeout(() => {
    revealScreen.classList.add('hidden');
    mainSite.hidden = false;
    document.body.style.overflow = 'auto';
    startCountdown();
  }, 1400);
}

envelope.addEventListener('click', openSurprise);
document.body.style.overflow = 'hidden';

function startCountdown() {
  const dEl = document.getElementById('cd-days');
  const hEl = document.getElementById('cd-hours');
  const mEl = document.getElementById('cd-min');
  const sEl = document.getElementById('cd-sec');

  function tick() {
    const now = new Date();
    let diff = DEPARTURE_DATE - now;
    if (diff < 0) diff = 0;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    dEl.textContent = days;
    hEl.textContent = String(hours).padStart(2, '0');
    mEl.textContent = String(minutes).padStart(2, '0');
    sEl.textContent = String(seconds).padStart(2, '0');
  }

  tick();
  setInterval(tick, 1000);
}

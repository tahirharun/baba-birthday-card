const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const cake = document.getElementById("cakeContainer");
const message = document.getElementById("message");

let noClicks = 0;
let runaway = false;
let runawayInterval;

const messages = [
  "Are you sure? 😢",
  "Really sure?? 🤨",
  "Come on… click yes! 😅",
  "The surprise is really good! 🎁",
  "Last chance... press YES! 😆"
];

yesBtn.addEventListener("click", () => {
  cake.classList.remove("hidden");
  message.textContent = "Surprise! Happy Birthday Baba! ❤️";
  explodeCake();
  startFireworks();
  shakeScreen();
});

noBtn.addEventListener("click", () => {
  if (runaway) {
    moveNoButton();
    return;
  }

  if (noClicks < messages.length) {
    message.textContent = messages[noClicks];
  }

  noClicks++;

  const yesSize = Math.min(1 + noClicks * 0.25, 2.5);

  const noSize = Math.max(1 - noClicks * 0.15, 0.55);

  yesBtn.style.transform = `scale(${yesSize})`;
  noBtn.style.transform = `scale(${noSize})`;

  if (noClicks === messages.length) {
    runaway = true;
    message.textContent = "Too late 😆 Catch the No button if you can!";
    noBtn.style.transform = "scale(0.75)";
    startRunaway();
  }
});

function moveNoButton() {
  const maxX = window.innerWidth - noBtn.offsetWidth - 20;
  const maxY = window.innerHeight - noBtn.offsetHeight - 20;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.position = "fixed";
  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
  noBtn.style.zIndex = "999";
}

function startRunaway() {
  moveNoButton();

  runawayInterval = setInterval(() => {
    moveNoButton();
  }, 800);
}

function explodeCake() {
  const cakeEmoji = document.querySelector(".cake");
  const rect = cakeEmoji.getBoundingClientRect();
  const pieces = Math.min(Math.floor(window.innerWidth / 10), 30);

  for (let i = 0; i < pieces; i++) {
    const piece = document.createElement("div");
    piece.textContent = "🍰";
    piece.style.position = "fixed";
    piece.style.fontSize = "32px";
    piece.style.left = rect.left + rect.width / 2 + "px";
    piece.style.top = rect.top + rect.height / 2 + "px";
    piece.style.zIndex = "999";
    document.body.appendChild(piece);

    const x = (Math.random() - 0.5) * 0.6 * window.innerWidth;
    const y = (Math.random() - 0.5) * 0.6 * window.innerHeight;

    piece.animate(
      [
        { transform: "translate(0,0)", opacity: 1 },
        { transform: `translate(${x}px,${y}px)`, opacity: 0 }
      ],
      { duration: 1200, easing: "ease-out" }
    );

    setTimeout(() => piece.remove(), 1200);
  }
}

function shakeScreen() {
  document.body.style.animation = "shake 0.5s";
  setTimeout(() => {
    document.body.style.animation = "";
  }, 500);
}

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

let particles = [];
let fireworksStarted = false;

function createFirework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * (canvas.height / 2);

  for (let i = 0; i < 60; i++) {
    particles.push({
      x,
      y,
      angle: Math.random() * Math.PI * 2,
      speed: Math.random() * 6 + 2,
      life: 80,
      hue: Math.random() * 360
    });
  }
}

function updateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    p.x += Math.cos(p.angle) * p.speed;
    p.y += Math.sin(p.angle) * p.speed;
    p.life--;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${p.hue},100%,60%)`;
    ctx.fill();

    if (p.life <= 0) {
      particles.splice(i, 1);
    }
  });

  requestAnimationFrame(updateParticles);
}

function startFireworks() {
  if (fireworksStarted) return;
  fireworksStarted = true;

  setInterval(() => {
    createFirework();
  }, 600);

  updateParticles();
}
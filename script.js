// ===== CẤU HÌNH MẬT KHẨU & NỘI DUNG =====
const CORRECT_PIN = "1112"; // Đổi mật khẩu số ở đây

const LETTER_CONTENT = `Chúc mừng sinh nhật người yêu của anh ❤️
Chúc em yêu của anh tuổi mới luôn nhiều sức khẻo, gặp nhiều may mắn và luôn xinh đẹp.
Chúc em hoàn thành được nhưng dự định tương lai đó của em anh sẽ luôn đồng hành cùng em.
Chúc em yêu của anh tất cả.
Anh yêu em nhiều 💕`;

// Danh sách ảnh 3D ở trang cuối theo đúng thứ tự
const GALLERY_PHOTOS = [
  { src: "images/anh1.jpg", caption: "Kỷ niệm 1" },
  { src: "images/anh2.jpg", caption: "Kỷ niệm 2" },
  { src: "images/anh3.jpg", caption: "Kỷ niệm 3" },
  { src: "images/anh4.jpg", caption: "Kỷ niệm 4" },
  { src: "images/anh5.jpg", caption: "Kỷ niệm 5" },
  { src: "images/anh6.jpg", caption: "Kỷ niệm 6" },
  { src: "images/anh7.jpg", caption: "Kỷ niệm 7" },
  { src: "images/anh8.jpg", caption: "Kỷ niệm 8" },
  { src: "images/anh9.jpg", caption: "Kỷ niệm 9" },
  { src: "images/anh10.jpg", caption: "Kỷ niệm 10" },
  { src: "images/anh11.jpg", caption: "Kỷ niệm 11" },
  { src: "images/anh12.jpg", caption: "Kỷ niệm 12" },
];

// ===== CHUYỂN TRANG =====
const pages = {
  lock: document.getElementById("page-lock"),
  letter: document.getElementById("page-letter"),
  cake: document.getElementById("page-cake"),
  gallery: document.getElementById("page-gallery"),
};

function showPage(name) {
  Object.values(pages).forEach((p) => {
    p.classList.add("hidden");
    p.style.opacity = "0";
  });
  const target = pages[name];
  target.classList.remove("hidden");
  requestAnimationFrame(() => {
    target.style.opacity = "1";
  });
}

// ===== TRANG 1: BÀN PHÍM SỐ =====
let enteredPin = "";
const pinDots = document.querySelectorAll(".pin-dot");
const keypadCard = document.querySelector(".lock-keypad-card");
const errorMsg = document.getElementById("error-msg");
const musicBtn = document.getElementById("music-btn");

function updatePinDots() {
  pinDots.forEach((dot, idx) => {
    dot.classList.toggle("filled", idx < enteredPin.length);
  });
}

function checkPin() {
  if (enteredPin === CORRECT_PIN) {
    errorMsg.textContent = "";
    musicBtn.classList.remove("hidden");
    launchFireworkBurst(4);
    showPage("letter");
    startTypewriter();
  } else {
    errorMsg.textContent = "Mật khẩu chưa đúng rồi, thử lại nhé! 💕";
    keypadCard.classList.remove("shake");
    void keypadCard.offsetWidth;
    keypadCard.classList.add("shake");
    enteredPin = "";
    updatePinDots();
  }
}

document.getElementById("keypad").addEventListener("click", (e) => {
  const btn = e.target.closest(".key");
  if (!btn) return;

  const key = btn.dataset.key;
  const action = btn.dataset.action;

  if (key !== undefined && enteredPin.length < CORRECT_PIN.length) {
    enteredPin += key;
    updatePinDots();
    if (enteredPin.length === CORRECT_PIN.length) {
      setTimeout(checkPin, 200);
    }
  } else if (action === "clear") {
    enteredPin = "";
    errorMsg.textContent = "";
    updatePinDots();
  } else if (action === "back") {
    enteredPin = enteredPin.slice(0, -1);
    updatePinDots();
  }
});

// ===== TRANG 2: CHỮ CHẠY DẦN (TYPEWRITER) =====
const typewriterEl = document.getElementById("typewriter-text");
const toCakeBtn = document.getElementById("to-cake-btn");

function startTypewriter() {
  typewriterEl.textContent = "";
  toCakeBtn.classList.add("hidden");
  let i = 0;
  const timer = setInterval(() => {
    typewriterEl.textContent += LETTER_CONTENT[i];
    i++;
    if (i >= LETTER_CONTENT.length) {
      clearInterval(timer);
      toCakeBtn.classList.remove("hidden");
    }
  }, 42);
}

toCakeBtn.addEventListener("click", () => {
  showPage("cake");
  revealCakeGradually();
});

// ===== TRANG 3: BÁNH SINH NHẬT HIỆN DẦN DẦN & THỔI NẾN =====
function revealCakeGradually() {
  const steps = document.querySelectorAll(".reveal-step");
  steps.forEach((el) => el.classList.remove("visible"));
  steps.forEach((el, idx) => {
    setTimeout(() => {
      el.classList.add("visible");
    }, idx * 550);
  });
}

const candles = document.querySelectorAll(".candle");
const blowBtn = document.getElementById("blow-btn");

function blowOutAndShowGallery() {
  candles.forEach((candle, idx) => {
    setTimeout(() => candle.classList.add("out"), idx * 120);
  });
  launchFireworkBurst(2);
  launchConfetti(40);

  setTimeout(() => {
    showPage("gallery");
    init3DGallery();
  }, 1400);
}

blowBtn.addEventListener("click", blowOutAndShowGallery);

// ===== TRANG 4: ẢNH & CHỮ CHẢY XUỐNG 3D (XOAY & PHÓNG TO THU NHỎ) =====
const FLOW_TEXTS = [
  "Chúc mừng sinh nhật em yêu ❤️",
  "Mãi yêu em 💕",
  "Chúc em yêu tuổi mới thật vui vẻ",
  "Cảm ơn em đã đến bên anh 💖",
  "Anh yêu emm 💕",
  "Yêu em nhiều lắm 💝",
  "Anh yêu vợ nhiềuuuuu💖❤️❤️",
  "Mãi bên nhau nhé 💑",
  "Mình sẽ yêu nhauu cả đờiii💖💖💕❤️",
  "Happy Birthday My Love 🎉",
  "Thương em nhất trên đời 💗",
  "Anh yêu vợ nhất trên đời ❤️💕❤️",
];

const flowScene = document.getElementById("flow-scene");
const flowWorld = document.getElementById("flow-world");

let rotX = 0;
let rotY = 0;
let zoomScale = 1;
let isDragging = false;
let lastX = 0;
let lastY = 0;
let flowAnimId = null;
let galleryFxTimer = null;
const flowItems = [];

function applyWorldTransform() {
  flowWorld.style.transform = `scale(${zoomScale}) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
}

function init3DGallery() {
  flowWorld.innerHTML = "";
  flowItems.length = 0;

  const total = 32;
  for (let i = 0; i < total; i++) {
    const el = document.createElement("div");
    el.className = "flow-item";

    if (i % 2 === 0) {
      const text = FLOW_TEXTS[i % FLOW_TEXTS.length];
      el.classList.add("flow-text");
      el.textContent = text;
    } else {
      const photo = GALLERY_PHOTOS[i % GALLERY_PHOTOS.length];
      el.classList.add("flow-photo");
      el.innerHTML = `<img src="${photo.src}" alt="${photo.caption}" draggable="false" />`;
    }

    flowWorld.appendChild(el);
    flowItems.push({
      el,
      x: Math.random() * (window.innerWidth - 160),
      y: -250 - Math.random() * window.innerHeight * 1.5,
      z: (Math.random() - 0.5) * 550,
      speed: Math.random() * 1.1 + 0.75,
      tilt: (Math.random() - 0.5) * 18,
    });
  }

  applyWorldTransform();
  if (!flowAnimId) {
    flowLoop();
  }
}

function flowLoop() {
  for (const item of flowItems) {
    item.y += item.speed;
    if (item.y > window.innerHeight + 240) {
      item.y = -260;
      item.x = Math.random() * (window.innerWidth - 160);
    }
    item.el.style.transform = `translate3d(${item.x}px, ${item.y}px, ${item.z}px) rotateZ(${item.tilt}deg)`;
  }
  flowAnimId = requestAnimationFrame(flowLoop);
}

// Kéo chuột / vuốt để xoay mọi góc
flowScene.addEventListener("pointerdown", (e) => {
  isDragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
});

window.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  lastX = e.clientX;
  lastY = e.clientY;
  rotY += dx * 0.35;
  rotX -= dy * 0.35;
  applyWorldTransform();
});

window.addEventListener("pointerup", () => {
  isDragging = false;
});

// Lăn chuột để phóng to / thu nhỏ
flowScene.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    zoomScale += e.deltaY < 0 ? 0.1 : -0.1;
    zoomScale = Math.min(2.2, Math.max(0.45, zoomScale));
    applyWorldTransform();
  },
  { passive: false },
);

// ===== WEB AUDIO HAPPY BIRTHDAY MELODY =====
const musicIcon = document.getElementById("music-icon");
const musicLabel = document.getElementById("music-label");
let audioCtx = null;
let isPlaying = false;
let melodyTimer = null;

const melody = [
  [261.63, 280],
  [261.63, 180],
  [293.66, 450],
  [261.63, 450],
  [349.23, 450],
  [329.63, 800],
  [261.63, 280],
  [261.63, 180],
  [293.66, 450],
  [261.63, 450],
  [392.0, 450],
  [349.23, 800],
  [261.63, 280],
  [261.63, 180],
  [523.25, 450],
  [440.0, 450],
  [349.23, 450],
  [329.63, 450],
  [293.66, 750],
  [466.16, 280],
  [466.16, 180],
  [440.0, 450],
  [349.23, 450],
  [392.0, 450],
  [349.23, 900],
];

function playNote(freq, duration) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audioCtx.currentTime + duration / 1000,
  );
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration / 1000);
}

function playMelodyLoop(index = 0) {
  if (!isPlaying) return;
  const [freq, dur] = melody[index];
  playNote(freq, dur);
  melodyTimer = setTimeout(
    () => playMelodyLoop((index + 1) % melody.length),
    dur + 40,
  );
}

musicBtn.addEventListener("click", () => {
  if (!audioCtx)
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
  isPlaying = !isPlaying;
  if (isPlaying) {
    musicIcon.textContent = "🔊";
    musicLabel.textContent = "Tắt nhạc";
    playMelodyLoop(0);
  } else {
    musicIcon.textContent = "🎵";
    musicLabel.textContent = "Bật nhạc";
    clearTimeout(melodyTimer);
  }
});

// ===== CANVAS EFFECTS: STARS, HEARTS, FIREWORKS & CONFETTI =====
const canvas = document.getElementById("fx-canvas");
const ctx = canvas.getContext("2d");
let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const stars = Array.from({ length: 25 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 1.8 + 0.5,
  alpha: Math.random(),
  delta: (Math.random() * 0.02 + 0.005) * (Math.random() < 0.5 ? 1 : -1),
}));

const hearts = Array.from({ length: 6 }, () => ({
  x: Math.random() * width,
  y: height + Math.random() * height,
  size: Math.random() * 12 + 10,
  speed: Math.random() * 0.7 + 0.4,
  alpha: Math.random() * 0.45 + 0.2,
}));

const particles = [];
const confetti = [];
const colors = [
  "#ff6b9d",
  "#ffd166",
  "#ff9ec4",
  "#72efdd",
  "#ffffff",
  "#ffb347",
];

const heartEmojis = ["💖", "💕", "💗", "💝", "🌸"];

function launchFireworkBurst(count = 3) {
  launchHeartBurst(count * 8);
}

function launchHeartBurst(count = 20) {
  const cx = Math.random() * width * 0.7 + width * 0.15;
  const cy = Math.random() * height * 0.5 + height * 0.25;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 2.5 + 0.8;
    particles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.8,
      alpha: 1,
      size: Math.random() * 14 + 14,
      emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
    });
  }
}

function launchConfetti(count = 80) {
  for (let i = 0; i < count; i++) {
    confetti.push({
      x: Math.random() * width,
      y: -20 - Math.random() * 200,
      w: Math.random() * 8 + 5,
      h: Math.random() * 5 + 3,
      vy: Math.random() * 2.8 + 1.5,
      vx: (Math.random() - 0.5) * 2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.15,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, width, height);

  for (const s of stars) {
    s.alpha += s.delta;
    if (s.alpha <= 0.1 || s.alpha >= 1) s.delta *= -1;
    ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const h of hearts) {
    h.y -= h.speed;
    if (h.y < -30) {
      h.y = height + 30;
      h.x = Math.random() * width;
    }
    ctx.globalAlpha = h.alpha;
    ctx.font = `${h.size}px serif`;
    ctx.fillText("💖", h.x, h.y);
    ctx.globalAlpha = 1;
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy -= 0.015; // bay nhẹ lên trên
    p.alpha -= 0.01;
    if (p.alpha <= 0) {
      particles.splice(i, 1);
      continue;
    }
    ctx.globalAlpha = p.alpha;
    ctx.font = `${p.size}px serif`;
    ctx.fillText(p.emoji, p.x, p.y);
    ctx.globalAlpha = 1;
  }

  for (let i = confetti.length - 1; i >= 0; i--) {
    const c = confetti[i];
    c.x += c.vx;
    c.y += c.vy;
    c.rot += c.vRot;
    if (c.y > height + 20) {
      confetti.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    ctx.fillStyle = c.color;
    ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
    ctx.restore();
  }

  requestAnimationFrame(animate);
}

animate();

// ===============================
// RÉFÉRENCES
// ===============================
const secret = document.getElementById("secret");
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");
const clickLayer = document.getElementById("click-layer");
const vortexCanvas = document.getElementById("vortex");
const sunCanvas = document.getElementById("sun");
const finalMessage = document.getElementById("final-message");
const sunMessage = document.getElementById("sun-message");

// ===============================
// LANCEMENT MATRIX
// ===============================
secret.addEventListener("click", () => {
  secret.style.display = "none";
  canvas.style.display = "block";
  canvas.style.opacity = 1;
  startMatrix();
});

// ===============================
// MATRIX
// ===============================
function startMatrix() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const fontSize = 20;
  const wordFontSize = fontSize + 2;
  const columns = Math.floor(canvas.width / fontSize);
  const drops = Array(columns).fill(1);

  const specialWord = "LOREN";
  let glitch = null;

  // ZONE CLIQUABLE INVISIBLE
  function spawnClickZone(x, y, height) {
    const zone = document.createElement("div");
    zone.className = "click-zone";

    zone.style.left = (x - fontSize) + "px";
    zone.style.top = (y - fontSize) + "px";
    zone.style.width = (fontSize * 3) + "px";
    zone.style.height = (height + fontSize * 2) + "px";

    zone.style.border = "none"; // aucune bordure

    zone.addEventListener("click", () => {
      startFadeTransition();
    });

    clickLayer.appendChild(zone);
    setTimeout(() => zone.remove(), 1500);
  }

  // TRANSITION MATRIX → HYPERSPACE
  function startFadeTransition() {
    clickLayer.innerHTML = "";
    clickLayer.style.display = "none";

    vortexCanvas.style.display = "block";
    vortexCanvas.style.opacity = 0;

    startVortex();

    setTimeout(() => {
      canvas.style.opacity = 0;
      vortexCanvas.style.opacity = 1;
    }, 50);

    setTimeout(() => {
      canvas.style.display = "none";
      showHyperspaceMessage();
    }, 1000);

    setTimeout(() => {
      clickLayer.style.display = "block";
    }, 1500);
  }

  // TEXTE HYPERSPACE
  function showHyperspaceMessage() {
    finalMessage.style.display = "block";
    setTimeout(() => {
      finalMessage.style.opacity = 1;
    }, 50);
  }

  finalMessage.addEventListener("click", () => {
    startSunTransition();
  });

  // GLITCH POUR LE MOT
  function triggerGlitch() {
    const col = Math.floor(Math.random() * columns);
    const startRow = Math.floor(
      Math.random() * (canvas.height / fontSize - specialWord.length)
    );

    glitch = { col, startRow, timer: 20, zoneCreated: false };
  }

  setInterval(triggerGlitch, 2000);

  // DESSIN MATRIX
  function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < columns; i++) {
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      if (glitch && i === glitch.col) {
        const row = drops[i];

        if (row >= glitch.startRow && row < glitch.startRow + specialWord.length) {
          const index = row - glitch.startRow;
          const char = specialWord[index];

          ctx.save();
          ctx.font = wordFontSize + "px monospace";
          ctx.fillStyle = "#FF00FF";
          ctx.fillText(char, x, row * fontSize);
          ctx.restore();

          if (index === 0 && !glitch.zoneCreated) {
            glitch.zoneCreated = true;
            spawnClickZone(x, row * fontSize, specialWord.length * fontSize);
          }

        } else {
          ctx.fillStyle = "#0F0";
          ctx.fillText(
            letters[Math.floor(Math.random() * letters.length)],
            x,
            y
          );
        }

      } else {
        ctx.fillStyle = "#0F0";
        ctx.fillText(
          letters[Math.floor(Math.random() * letters.length)],
          x,
          y
        );
      }

      if (y > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }

    if (glitch) {
      glitch.timer--;
      if (glitch.timer <= 0) glitch = null;
    }
  }

  setInterval(draw, 100);
}

// ===============================
// HYPERSPACE
// ===============================
function startVortex() {
  const ctx = vortexCanvas.getContext("2d");

  vortexCanvas.width = window.innerWidth;
  vortexCanvas.height = window.innerHeight;

  const cx = vortexCanvas.width / 2;
  const cy = vortexCanvas.height / 2;

  const stars = [];
  const starCount = 600;

  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * vortexCanvas.width,
      y: Math.random() * vortexCanvas.height,
      speed: 0.02 + Math.random() * 0.05
    });
  }

  function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
    ctx.fillRect(0, 0, vortexCanvas.width, vortexCanvas.height);

    for (let star of stars) {
      const dx = star.x - cx;
      const dy = star.y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      const nx = dx / dist;
      const ny = dy / dist;

      const oldX = star.x;
      const oldY = star.y;

      star.x += nx * star.speed * dist * 0.1;
      star.y += ny * star.speed * dist * 0.1;

      ctx.strokeStyle = "rgba(180, 220, 255, 0.9)";
      ctx.lineWidth = 2;

      ctx.beginPath();
      ctx.moveTo(oldX, oldY);
      ctx.lineTo(star.x, star.y);
      ctx.stroke();

      if (
        star.x < 0 || star.x > vortexCanvas.width ||
        star.y < 0 || star.y > vortexCanvas.height
      ) {
        star.x = cx + (Math.random() - 0.5) * 50;
        star.y = cy + (Math.random() - 0.5) * 50;
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
}

// ===============================
// SOLEIL
// ===============================
function startSunTransition() {
  finalMessage.style.opacity = 0;
  finalMessage.style.display = "none";

  const sun = sunCanvas;

  sun.style.display = "block";
  sun.style.opacity = 0;

  startSunAnimation();

  setTimeout(() => {
    vortexCanvas.style.opacity = 0;
    sun.style.opacity = 1;
  }, 50);

  setTimeout(() => {
    vortexCanvas.style.display = "none";
  }, 1200);

  setTimeout(() => {
    sunMessage.style.display = "block";
    setTimeout(() => {
      sunMessage.style.opacity = 1;
    }, 50);
  }, 1500);
}

function startSunAnimation() {
  const ctx = sunCanvas.getContext("2d");

  sunCanvas.width = window.innerWidth;
  sunCanvas.height = window.innerHeight;

  const cx = sunCanvas.width / 2;
  const cy = sunCanvas.height / 2;

  let pulse = 0;

  function draw() {
    ctx.clearRect(0, 0, sunCanvas.width, sunCanvas.height);

    const gradient = ctx.createRadialGradient(cx, cy, 50, cx, cy, 300);
    gradient.addColorStop(0, "rgba(255, 220, 120, 0.9)");
    gradient.addColorStop(1, "rgba(255, 150, 0, 0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(cx, cy, 300 + Math.sin(pulse) * 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255, 200, 80, 1)";
    ctx.beginPath();
    ctx.arc(cx, cy, 120 + Math.sin(pulse * 1.5) * 3, 0, Math.PI * 2);
    ctx.fill();

    pulse += 0.01;

    requestAnimationFrame(draw);
  }

  draw();
}

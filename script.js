// Set current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Interactive button status message
const connectBtn = document.getElementById("connect-btn");
const statusMsg = document.getElementById("status-msg");

connectBtn.addEventListener("click", () => {
  statusMsg.textContent = "> Handshake complete: Viewing portfolio modules.";
});

// Animated Cyber Constellation Canvas
const canvas = document.getElementById("network-canvas");
const ctx = canvas.getContext("2d");
let width, height, nodes;

function initCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  const count = Math.min(55, Math.floor((width * height) / 22000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: Math.random() * 1.8 + 1
  }));
}

function draw() {
  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    a.x += a.vx;
    a.y += a.vy;

    if (a.x < 0 || a.x > width) a.vx *= -1;
    if (a.y < 0 || a.y > height) a.vy *= -1;

    ctx.beginPath();
    ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(56, 189, 248, 0.65)";
    ctx.fill();

    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(168, 85, 247, ${0.22 * (1 - dist / 130)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(draw);
}

window.addEventListener("resize", initCanvas);
initCanvas();
draw();

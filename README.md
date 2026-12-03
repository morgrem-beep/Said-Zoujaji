<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Saïd Zoujaji | IT &amp; Cybersecurity</title>
  <style>
    :root {
      --bg-base: #070b14;
      --glass-bg: rgba(15, 23, 42, 0.65);
      --glass-border: rgba(56, 189, 248, 0.22);
      --text-main: #f8fafc;
      --text-muted: #94a3b8;
      --cyan: #38bdf8;
      --violet: #a855f7;
      --emerald: #10b981;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background-color: var(--bg-base);
      color: var(--text-main);
      line-height: 1.6;
      min-height: 100vh;
      overflow-x: hidden;
      position: relative;
      padding: 2rem 1rem;
    }

    /* Artsy Layered Aurora + Cyber Grid Background */
    .artsy-bg {
      position: fixed;
      inset: 0;
      z-index: -2;
      background:
        radial-gradient(circle at 15% 20%, rgba(168, 85, 247, 0.22), transparent 45%),
        radial-gradient(circle at 85% 30%, rgba(56, 189, 248, 0.22), transparent 45%),
        radial-gradient(circle at 50% 85%, rgba(16, 185, 129, 0.14), transparent 50%),
        linear-gradient(135deg, #050811 0%, #0b1224 50%, #090d1a 100%);
    }

    .cyber-grid {
      position: fixed;
      inset: 0;
      z-index: -1;
      background-image:
        linear-gradient(to right, rgba(56, 189, 248, 0.06) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(168, 85, 247, 0.06) 1px, transparent 1px);
      background-size: 44px 44px;
      mask-image: radial-gradient(ellipse at center, black 40%, transparent 85%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 40%, transparent 85%);
    }

    #network-canvas {
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none;
    }

    .container {
      max-width: 840px;
      margin: 0 auto;
      position: relative;
      z-index: 1;
    }

    header {
      text-align: center;
      padding: 3.5rem 1rem 2.5rem;
    }

    .badge {
      display: inline-block;
      padding: 0.3rem 0.85rem;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--cyan);
      background: rgba(56, 189, 248, 0.1);
      border: 1px solid rgba(56, 189, 248, 0.3);
      margin-bottom: 1rem;
    }

    header h1 {
      font-size: 2.75rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      background: linear-gradient(90deg, #f8fafc, #38bdf8, #c084fc);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 0.5rem;
    }

    header p {
      color: var(--text-muted);
      font-size: 1.15rem;
      margin-bottom: 1.75rem;
    }

    .btn-group {
      display: flex;
      gap: 0.75rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    .btn {
      background: linear-gradient(135deg, var(--cyan), var(--violet));
      color: #fff;
      font-weight: 600;
      padding: 0.75rem 1.6rem;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      font-size: 0.95rem;
      box-shadow: 0 0 20px rgba(56, 189, 248, 0.3);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 0 28px rgba(168, 85, 247, 0.5);
    }

    #status-msg {
      margin-top: 0.9rem;
      color: var(--emerald);
      font-size: 0.95rem;
      min-height: 1.4rem;
    }

    section {
      background: var(--glass-bg);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid var(--glass-border);
      border-radius: 14px;
      padding: 1.85rem;
      margin-bottom: 1.5rem;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
    }

    h2 {
      font-size: 1.3rem;
      margin-bottom: 1rem;
      color: var(--cyan);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    h2::before {
      content: "";
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--cyan), var(--violet));
      box-shadow: 0 0 10px var(--cyan);
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 1rem;
    }

    .card {
      background: rgba(7, 11, 20, 0.6);
      padding: 1.25rem;
      border-radius: 10px;
      border: 1px solid rgba(148, 163, 184, 0.14);
      transition: border-color 0.25s ease, transform 0.25s ease;
    }

    .card:hover {
      border-color: rgba(56, 189, 248, 0.5);
      transform: translateY(-3px);
    }

    .card h3 {
      margin-bottom: 0.45rem;
      font-size: 1.05rem;
      color: #e2e8f0;
    }

    .card p {
      color: var(--text-muted);
      font-size: 0.93rem;
    }

    footer {
      text-align: center;
      color: var(--text-muted);
      font-size: 0.88rem;
      margin-top: 2rem;
      padding-bottom: 1rem;
    }
  </style>
</head>
<body>
  <div class="artsy-bg"></div>
  <div class="cyber-grid"></div>
  <canvas id="network-canvas"></canvas>

  <div class="container">
    <header>
      <span class="badge">System Online // Portfolio</span>
      <h1>Saïd Zoujaji</h1>
      <p>IT Support &amp; Cybersecurity Specialist</p>
      <div class="btn-group">
        <button class="btn" id="connect-btn">Initialize Connection</button>
      </div>
      <p id="status-msg"></p>
    </header>

    <section>
      <h2>About Me</h2>
      <p>
        IT and Cybersecurity trainee at Per Scholas with hands-on experience in technical support,
        networking, and security operations. Currently preparing for CompTIA certifications and
        building practical infrastructure and defensive security labs.
      </p>
    </section>

    <section>
      <h2>Skills &amp; Credentials</h2>
      <div class="grid">
        <div class="card">
          <h3>Cybersecurity &amp; IT</h3>
          <p>CompTIA+ Prep, Network Security, System Troubleshooting, Incident Response</p>
        </div>
        <div class="card">
          <h3>Certifications &amp; Training</h3>
          <p>Per Scholas IT Healthcare &amp; Cybersecurity, Google IT Support Certificate</p>
        </div>
        <div class="card">
          <h3>Tools &amp; Platforms</h3>
          <p>Cisco Networking Academy, Linux &amp; Windows OS, Git &amp; GitHub</p>
        </div>
      </div>
    </section>

    <section>
      <h2>Projects</h2>
      <div class="grid">
        <div class="card">
          <h3>Home Lab &amp; Networking</h3>
          <p>Configured virtual networks, firewall rules, and packet-level traffic monitoring labs.</p>
        </div>
        <div class="card">
          <h3>GitHub Portfolio</h3>
          <p>Designed and deployed with custom HTML, CSS aurora shaders, and JS particle nodes.</p>
        </div>
      </div>
    </section>

    <footer>
      <p>&copy; <span id="year"></span> Saïd Zoujaji &bull; Hosted on GitHub Pages</p>
    </footer>
  </div>

  <script>
    document.getElementById("year").textContent = new Date().getFullYear();

    const connectBtn = document.getElementById("connect-btn");
    const statusMsg = document.getElementById("status-msg");

    connectBtn.addEventListener("click", () => {
      statusMsg.textContent = "> Handshake complete: Connect with me on GitHub or LinkedIn.";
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
  </script>
</body>
</html>

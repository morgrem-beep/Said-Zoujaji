// 1. Dynamic Footer Year
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Hero Typewriter Role Cycler
const roles = [
  "Cybersecurity & IT Defense",
  "Per Scholas IT Healthcare Trainee",
  "CompTIA+ Certification Candidate",
  "Network & Endpoint Troubleshooting",
  "Multilingual Support (4 Languages)"
];

const typewriterEl = document.getElementById("typewriter");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const current = roles[roleIndex];
  if (isDeleting) {
    typewriterEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typewriterEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 38 : 75;

  if (!isDeleting && charIndex === current.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }

  setTimeout(typeEffect, delay);
}
typeEffect();

// 3. Interactive Skill Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const skillCards = document.querySelectorAll(".skill-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    skillCards.forEach((card) => {
      if (filter === "all" || card.dataset.category === filter) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// 4. Interactive Project Lab Modal
const projectData = {
  firewall: {
    tag: "Networking & Defense Lab",
    title: "Virtual Network & Firewall Segmentation",
    desc: "Simulated an enterprise network environment to practice traffic segmentation, ACL enforcement, and packet inspection.",
    bullets: [
      "Configured VLANs and subnet masks to separate internal workstations from guest/DMZ zones.",
      "Implemented stateful firewall rules blocking unauthorized inbound ports.",
      "Captured and inspected ICMP, TCP, and DNS traffic to validate rule behavior."
    ]
  },
  hardware: {
    tag: "IT Support & Diagnostics",
    title: "Precision Hardware & Endpoint Maintenance Guide",
    desc: "Created a structured reference covering technician screwdrivers, bit standards, and safe hardware disassembly workflows.",
    bullets: [
      "Cataloged 15 essential precision bit profiles including Phillips, Torx, Security Torx, JIS, Pentalobe, and Tri-point.",
      "Mapped specific fasteners to laptops, mobile devices, and desktop chassis components.",
      "Established ESD safety and fastener organization standards for repeatable field repairs."
    ]
  },
  portfolio: {
    tag: "Frontend & Version Control",
    title: "GitHub Pages Interactive Cyber Portfolio",
    desc: "Engineered a zero-dependency portfolio hosted via GitHub Pages to showcase IT training and labs.",
    bullets: [
      "Structured semantic HTML5 with modular CSS glassmorphism and responsive grids.",
      "Built an interactive HTML5 Canvas particle network that reacts to cursor proximity.",
      "Integrated a quick-outreach message builder linked directly to LinkedIn."
    ]
  }
};

const modal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");

document.querySelectorAll(".detail-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const info = projectData[btn.dataset.project];
    if (!info) return;

    document.getElementById("modal-tag").textContent = info.tag;
    document.getElementById("modal-title").textContent = info.title;
    document.getElementById("modal-desc").textContent = info.desc;

    const bulletList = document.getElementById("modal-bullets");
    bulletList.innerHTML = info.bullets.map((item) => `<li>${item}</li>`).join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

modalClose.addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
});

// 5. LinkedIn Outreach Message Builder
const outreachTemplates = {
  role: "Hi Saïd, I came across your IT & Cybersecurity portfolio and would love to connect regarding IT support or cybersecurity opportunities.",
  network: "Hi Saïd, I saw your work with Per Scholas and CompTIA+ prep—would be glad to connect and grow our IT & cybersecurity network.",
  project: "Hi Saïd, I enjoyed checking out your GitHub portfolio and networking labs. Let's connect on LinkedIn to share ideas!"
};

const outreachBox = document.getElementById("outreach-text");
const topicBtns = document.querySelectorAll(".topic-btn");
const copyBtn = document.getElementById("copy-note-btn");
const copyFeedback = document.getElementById("copy-feedback");

outreachBox.value = outreachTemplates.role;

topicBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    topicBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    outreachBox.value = outreachTemplates[btn.dataset.topic];
    copyFeedback.textContent = "";
  });
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(outreachBox.value);
    copyFeedback.textContent = "Copied! Paste this note when you connect on LinkedIn.";
  } catch {
    outreachBox.select();
    document.execCommand("copy");
    copyFeedback.textContent = "Copied to clipboard!";
  }
});

// 6. Cursor-Reactive Cyber Constellation Canvas
const canvas = document.getElementById("network-canvas");
const ctx = canvas.getContext("2d");
let width, height, nodes;
const mouse = { x: null, y: null };

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener("mouseleave", () => {
  mouse.x = null;
  mouse.y = null;
});

function initCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  const count = Math.min(65, Math.floor((width * height) / 19000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    r: Math.random() * 1.8 + 1.1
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
    ctx.fillStyle = "rgba(56, 189, 248, 0.7)";
    ctx.fill();

    // Connect nearby nodes
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 135) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(168, 85, 247, ${0.24 * (1 - dist / 135)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // Connect nodes to user's cursor
    if (mouse.x !== null && mouse.y !== null) {
      const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (mDist < 160) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.42 * (1 - mDist / 160)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(draw);
}

window.addEventListener("resize", initCanvas);
initCanvas();
draw();

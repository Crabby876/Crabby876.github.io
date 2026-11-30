const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Age, calculated from the birthday (28 December 2007) =====
function getAge(birth, today = new Date()) {
  let age = today.getFullYear() - birth.getFullYear();
  const hadBirthday =
    today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());
  return hadBirthday ? age : age - 1;
}
const age = getAge(new Date(2007, 11, 28)); // months count from 0, so 11 = December
document.querySelectorAll('.age').forEach(el => { el.textContent = age; });
// "an 18-year-old" but "a 19-year-old" (an before 8, 11, 18, 80–89)
document.querySelectorAll('.age-article').forEach(el => {
  el.textContent = age === 8 || age === 11 || age === 18 || (age >= 80 && age < 90) ? 'an' : 'a';
});
document.getElementById('ageStat').dataset.count = age;

// ===== Skills marquee =====
const skills = [
  { name: "C#",         icon: "devicon-csharp-plain" },
  { name: "Python",     icon: "devicon-python-plain" },
  { name: "JavaScript", icon: "devicon-javascript-plain" },
  { name: "PHP",        icon: "devicon-php-plain" },
  { name: "HTML",       icon: "devicon-html5-plain" },
  { name: "CSS",        icon: "devicon-css3-plain" },
  { name: "MySQL",      icon: "devicon-mysql-plain" },
  { name: "PowerShell", icon: "devicon-powershell-plain" },
  { name: "Unity",      icon: "devicon-unity-plain" },
  { name: "Git",        icon: "devicon-git-plain" },
  { name: "GitHub",     icon: "devicon-github-plain" },
];
document.getElementById('marquee').innerHTML = [...skills, ...skills].map(s => `
  <div class="skill"><i class="${s.icon}"></i><span>${s.name}</span></div>
`).join('');

// ===== Projects =====
const techIcons = {
  "C#": "devicon-csharp-plain",
  "WinForms": "devicon-dot-net-plain",
  "Python": "devicon-python-plain",
  "Pandas": "devicon-pandas-plain",
  "Machine Learning": "devicon-tensorflow-original",
  "Tkinter": "devicon-python-plain",
  "Node.js": "devicon-nodejs-plain",
  "Socket.IO": "devicon-socketio-original",
  "Express": "devicon-express-original",
  "React": "devicon-react-original",
  "Git": "devicon-git-plain",
};

const projects = [
  {
    title: "Pingpong Game",
    tagline: "1st year at IMS · my first mini game in code",
    description: "I was just new to programming when I built this in my first year at IMS – the first mini game I ever made with real lines of code instead of Scratch blocks. It's a classic two-player ping pong game for the desktop, written in C# with WinForms: two players share one keyboard, steer their paddles and keep the ball in play while the game tracks the score round after round.",
    href: "https://github.com/Crabby876/PingPong",
    img: "imgs/project1.png",
    tech: ["C#", "WinForms"],
  },
  {
    title: "CarSuggester AI",
    tagline: "My first own AI / machine learning model",
    description: "My first own AI model, built with Python. With AI growing so fast in everyday life, I wanted to understand how it works by building one myself – and it turned out to be one of the most interesting projects I've done. You enter your preferences like budget and performance, and the model analyses a car data set with Pandas and machine learning to suggest the cars that fit you best.",
    href: "https://github.com/Crabby876/CarSuggester",
    img: "imgs/project2.png",
    tech: ["Python", "Machine Learning", "Pandas"],
  },
  {
    title: "KeyTrainer",
    tagline: "2nd year at IMS · built to beat my friends",
    description: "In my second year at IMS I noticed my friends were typing way faster than me – so instead of just accepting it, I built my own tool to train my typing speed. KeyTrainer is a Python app with a Tkinter interface that gives instant feedback while you type, so you can practise and see your speed and accuracy improve over time.",
    href: "https://github.com/Crabby876/KeyTrainer",
    img: "imgs/project3.png",
    tech: ["Python", "Tkinter"],
  },
  {
    title: "Multiplayer Black Jack",
    tagline: "Final school project · built as a team of three",
    description: "The final project of our time at school, built together with two friends. We worked like a real development team – with Git, branches and shared code – to create a real-time Blackjack game in the browser: players open private lobbies, invite friends and play against each other and the dealer, with every move synced live through Socket.IO. Today I'm taking that experience further as an intern, working on real customer projects.",
    href: "https://blackjacck21-dubwbnf2eyhjd4b0.swedencentral-01.azurewebsites.net/",
    img: "imgs/project4.png",
    tech: ["Node.js", "Socket.IO", "Express", "React", "Git"],
  },
];

const arrowSVG = '<svg viewBox="0 0 24 24"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const pad = n => String(n).padStart(2, '0');
const N = projects.length;

const usedHTML = p => `
  <div class="used">
    <span class="used-label">Built with</span>
    <div class="used-list">
      ${p.tech.map((t, k) => `<span style="--k:${k}"><i class="${techIcons[t] || 'devicon-code-plain'}"></i>${t}</span>`).join('')}
    </div>
  </div>`;

const infoHTML = (p, i) => `
  <span class="count">${pad(i + 1)} / ${pad(N)}</span>
  <h3>${p.title}</h3>
  <p class="tagline">${p.tagline}</p>
  <p class="desc">${p.description}</p>
  <div class="tech">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
  <a class="card-link" href="${p.href}" target="_blank" rel="noreferrer">View project ${arrowSVG}</a>`;

// Desktop: pinned section, text on the left, spinning wheel of screenshots on the right
// Phone: plain list of cards
document.getElementById('projects-list').innerHTML = `
  <div class="wheel-section" style="--n:${N}">
    <div class="wheel-sticky">
      <div class="wheel-text">
        ${projects.map((p, i) => `<article class="wheel-info${i === 0 ? ' active' : ''}">${infoHTML(p, i)}</article>`).join('')}
        <div class="wheel-dots">${projects.map((_, i) => `<button type="button" aria-label="Show project ${i + 1}"${i === 0 ? ' class="active"' : ''}></button>`).join('')}</div>
      </div>
      <div class="wheel-stage" aria-hidden="false">
        <div class="wheel-ring"><span class="spoke"></span><span class="spoke"></span><span class="hub"></span></div>
        ${projects.map((p, i) => `
          <a class="wheel-item" href="${p.href}" target="_blank" rel="noreferrer" aria-label="Open ${p.title}">
            <img src="${p.img}" alt="Screenshot of ${p.title}" />
            ${usedHTML(p)}
          </a>`).join('')}
        <span class="wheel-pointer" aria-hidden="true"></span>
      </div>
    </div>
  </div>
  <div class="mobile-list">
    ${projects.map((p, i) => `
      <article class="m-card">
        <a class="m-img" href="${p.href}" target="_blank" rel="noreferrer" aria-label="Open ${p.title}">
          <img src="${p.img}" alt="Screenshot of ${p.title}" loading="lazy" />
          ${usedHTML(p)}
        </a>
        <div class="m-body">${infoHTML(p, i)}</div>
      </article>`).join('')}
  </div>`;

const section = document.querySelector('.wheel-section');
const stage = section.querySelector('.wheel-stage');
const ring = section.querySelector('.wheel-ring');
const items = [...section.querySelectorAll('.wheel-item')];
const infos = [...section.querySelectorAll('.wheel-info')];
const dots = [...section.querySelectorAll('.wheel-dots button')];
const STEP = (Math.PI * 2) / N;   // spacing between pictures on the wheel

let target = 0;   // scroll position in "projects" (0 … N-1)
let current = 0;  // smoothed value the wheel actually shows
let active = 0;

function readScroll() {
  const r = section.getBoundingClientRect();
  const len = r.height - window.innerHeight;
  target = len > 0 ? clamp(-r.top / len) * (N - 1) : 0;
}

function render() {
  const W = stage.clientWidth;
  const H = stage.clientHeight;
  const half = items[0].offsetWidth / 2;
  const R = Math.min(H * 0.42, (W - half - 8) / 1.35);  // active picture stays inside the stage
  const cx = W - R * 0.35;           // hub sits near the right edge
  const cy = H / 2;

  ring.style.width = ring.style.height = `${R * 2}px`;
  ring.style.left = `${cx - R}px`;
  ring.style.top = `${cy - R}px`;
  ring.style.transform = `rotate(${-current * STEP}rad)`;

  items.forEach((el, i) => {
    const d = i - current;                       // 0 = facing the text
    const a = Math.PI + d * STEP;                // 9 o'clock is the active spot
    const x = cx + R * Math.cos(a);
    const y = cy + R * Math.sin(a);
    const near = clamp(1 - Math.abs(d));
    const s = 0.55 + 0.45 * near;
    el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${s})`;
    el.style.zIndex = String(10 + Math.round(near * 10));
    el.style.filter = `grayscale(${(1 - near) * 0.8}) brightness(${0.75 + 0.25 * near})`;
    el.classList.toggle('active', near > 0.5);
  });

  const now = Math.round(current);
  if (now !== active) {
    active = now;
    infos.forEach((el, i) => el.classList.toggle('active', i === now));
    dots.forEach((el, i) => el.classList.toggle('active', i === now));
  }
}

// Smooth spin: the wheel eases towards the scroll position every frame
let running = false;
let last = 0;
function loop(now) {
  const dt = last ? Math.min(now - last, 100) : 16.7;
  last = now;
  current += (target - current) * (reduceMotion ? 1 : 1 - Math.pow(0.88, dt / 16.7));
  if (Math.abs(target - current) < 0.0005) current = target;
  render();
  if (current !== target) requestAnimationFrame(loop);
  else { running = false; last = 0; }
}
function kick() {
  readScroll();
  if (!running) { running = true; requestAnimationFrame(loop); }
}

// Dots jump to a project
dots.forEach((btn, i) => btn.addEventListener('click', () => {
  const r = section.getBoundingClientRect();
  const len = r.height - window.innerHeight;
  window.scrollTo({ top: window.scrollY + r.top + (len * i) / (N - 1), behavior: reduceMotion ? 'auto' : 'smooth' });
}));

// ===== Journey timeline =====
const journey = [
  {
    year: "2019 / 20",
    title: "Where it all began",
    text: "Lockdown left me with a lot of free time, and most of it went into gaming. Somewhere along the way, playing wasn't enough anymore – I wanted to know how these games actually work behind the screen. That curiosity led me to Scratch. My first attempts were simple animations, nothing impressive, but for the first time I was making something instead of just using it.",
    tags: ["Gaming", "Scratch"],
  },
  {
    year: "2021",
    title: "My first game",
    text: "Then I built my first real game in Scratch. Seeing something I had imagined actually work on screen showed me that the possibilities were unlimited – I could create whatever I wanted. That was the moment I fell in love with programming.",
    tags: ["Scratch", "Game design"],
    link: { href: "https://scratch.mit.edu/projects/512349091/", label: "Play it on Scratch" },
  },
  {
    year: "2022",
    title: "A look behind the scenes",
    text: "Visiting a software engineering company gave me my first look at how real software is built – and my first contact with Java. Blocks turned into real lines of code, and it made me sure this was the path I wanted to take.",
    tags: ["Java"],
  },
  {
    year: "2023",
    title: "Starting at IMS",
    text: "Joining IMS was the start of my journey as a developer. I began with C#, and from there my toolbox grew quickly: Python, HTML, CSS, JavaScript and much more. Every new language opened up a new kind of project I could build.",
    tags: ["C#", "Python", "HTML", "CSS", "JavaScript"],
  },
  {
    year: "2025",
    title: "My own Unity game",
    text: "I took on my first own game in Unity – the kind of project I had dreamed about since my gaming days. It isn't finished yet: the UI turned out to be the hardest part. That's exactly the kind of challenge that keeps me going.",
    tags: ["Unity", "C#"],
  },
  {
    year: "2026",
    title: "Building my own Roblox game",
    text: "Back to where it all started – games. I began developing my own Roblox game, this time not as a player wondering how it works, but as the one building it.",
    tags: ["Roblox", "Game development"],
  },
  {
    year: "2026",
    title: "Working for real customers",
    text: "I'm now working on projects for real customers. For that work I picked up PHP this year – building things other people actually rely on is a whole new level, and I'm loving it.",
    tags: ["PHP", "Customer projects"],
  },
  {
    year: "2026",
    title: "AI programming and prompt engineering",
    text: "I came in touch with AI programming and prompt engineering and absorbed every course I could find. Today I use Claude and Codex professionally in my daily work to deliver better results faster and keep my customers satisfied.",
    tags: ["Prompt engineering", "Claude", "Codex"],
    now: true,
  },
];

const tlList = document.getElementById('tlList');
tlList.innerHTML = journey.map((j, i) => `
  <li class="tl-item ${i % 2 ? 'right' : 'left'}${j.now ? ' now' : ''}">
    <span class="tl-node"><span>${j.year}</span></span>
    <div class="tl-card">
      <span class="tl-year">${j.year}</span>
      ${j.now ? '<span class="tl-now">Now</span>' : ''}
      <h3>${j.title}</h3>
      <p>${j.text}</p>
      <div class="tl-tags">${j.tags.map(t => `<span>${t}</span>`).join('')}</div>
      ${j.link ? `<a class="card-link" href="${j.link.href}" target="_blank" rel="noreferrer">${j.link.label} ${arrowSVG}</a>` : ''}
    </div>
  </li>`).join('');

const timeline = document.getElementById('timeline');
const tlFill = document.getElementById('tlFill');
const tlItems = [...tlList.children];
function updateTimeline() {
  const mark = window.innerHeight * 0.62;          // the line "draws" up to this point on screen
  const r = timeline.getBoundingClientRect();
  tlFill.style.transform = `scaleY(${clamp((mark - r.top) / r.height)})`;
  tlItems.forEach(li => {
    const node = li.querySelector('.tl-node').getBoundingClientRect();
    li.classList.toggle('on', node.top + node.height / 2 < mark);
  });
}

// ===== Scroll progress bar =====
const progress = document.getElementById('progress');
function updateProgress() {
  const h = document.documentElement;
  progress.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
}

window.addEventListener('scroll', () => { kick(); updateProgress(); updateTimeline(); }, { passive: true });
window.addEventListener('resize', () => { kick(); render(); updateTimeline(); });
kick();
updateProgress();
updateTimeline();

// ===== Reveal on scroll + counters =====
function countUp(el) {
  const target = +el.dataset.count;
  const suffix = el.dataset.suffix || '';
  if (reduceMotion) { el.textContent = target + suffix; return; }
  const start = performance.now();
  const step = now => {
    const t = clamp((now - start) / 1200);
    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))) + suffix;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in-view');
    e.target.querySelectorAll('[data-count]').forEach(countUp);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Nav: active link =====
const navLinks = [...document.querySelectorAll('.sidebar a[href^="#"]')];
const navIo = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach(s => navIo.observe(s));

// ===== Hero typing animation =====
// The name, bio and buttons appear only after the "code" has been typed, as if it ran
const codeText = `print("Doruk Güler")\nprint('"IMS student on a mission to become an expert in coding"')`;
const typedEl = document.getElementById('typed');
function showHero() {
  [['heroTitle', 150], ['heroBio', 300], ['heroBtns', 500]].forEach(([id, d]) =>
    setTimeout(() => document.getElementById(id).classList.add('show'), d));
}
if (reduceMotion) {
  typedEl.textContent = codeText;
  showHero();
} else {
  let n = 0;
  (function tick() {
    if (n < codeText.length) {
      typedEl.textContent = codeText.slice(0, ++n);
      setTimeout(tick, 45);
    } else {
      setTimeout(showHero, 500);
    }
  })();
}

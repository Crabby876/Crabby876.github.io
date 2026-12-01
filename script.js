const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== Language (EN / DE) =====
// Saved choice first, otherwise the browser language
function loadLang() {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'de') return saved;
  } catch (e) { /* storage blocked */ }
  return (navigator.language || 'en').toLowerCase().startsWith('de') ? 'de' : 'en';
}
let lang = loadLang();

const T = {
  en: {
    title: "Doruk Güler · Portfolio",
    metaDesc: "Portfolio of Doruk Güler – IMS student focused on software development, games and machine learning.",
    navAbout: "About", navJourney: "Journey", navProjects: "Projects", navContact: "Contact", navHome: "Home",
    heroBio: "IMS student on a mission to become an expert in coding.",
    heroProjects: 'View projects <span aria-hidden="true">→</span>',
    heroContact: "Contact",
    scrollDown: "Scroll down",
    aboutTitle: 'Hello, I\'m <span class="accent">Doruk</span>.',
    about1: "I am {article} {age}-year-old IMS student based in Switzerland with a strong interest in computer science and technology. Over the past few years, I have built a solid foundation in informatics and continue to expand my knowledge through personal projects.",
    about2: "My journey in programming started with simple tools like Scratch and has since developed into working with real programming languages like C#, Python, and many more, allowing me to turn ideas into real-world applications. I enjoy solving real problems with my skills.",
    about3: "I am interested in AI and its impact on the future of software development. I am curious about how AI is transforming industries and changing everyday life. That's why I'm currently taking courses and working on becoming an expert in developing with AI.",
    about4: "Currently, I am working on a website for my first client, which has been an exciting experience.",
    cv: "Download CV ↓",
    statAge: "years old", statRepos: "repositories", statTech: "technologies", statCurious: "curiosity",
    journeyTitle: 'My <span class="accent-primary">journey</span>',
    journeySub: "From gaming during lockdown to building projects for real customers.",
    projectsTitle: "Projects",
    projectsSub: "A selection of projects I've worked on over the past few years.",
    contactTitle: 'Let\'s <span class="accent">talk.</span>',
    contactSub: "Send me an email or connect with me – I'd love to hear from you.",
    viewProject: "View project",
    builtWith: "Built with",
    now: "Now",
    open: "Open",
    screenshotOf: "Screenshot of",
    showProject: "Show project",
    console: "IMS student on a mission to become an expert in coding",
  },
  de: {
    title: "Doruk Güler · Portfolio",
    metaDesc: "Portfolio von Doruk Güler – IMS-Schüler mit Fokus auf Softwareentwicklung, Games und Machine Learning.",
    navAbout: "Über mich", navJourney: "Werdegang", navProjects: "Projekte", navContact: "Kontakt", navHome: "Nach oben",
    heroBio: "IMS-Schüler mit einer Mission: Experte im Programmieren werden.",
    heroProjects: 'Projekte ansehen <span aria-hidden="true">→</span>',
    heroContact: "Kontakt",
    scrollDown: "Nach unten scrollen",
    aboutTitle: 'Hallo, ich bin <span class="accent">Doruk</span>.',
    about1: "Ich bin {age} Jahre alt, besuche die IMS in der Schweiz und begeistere mich für Informatik und Technik. In den letzten Jahren habe ich mir eine solide Basis aufgebaut, die ich mit eigenen Projekten laufend erweitere.",
    about2: "Angefangen hat alles mit einfachen Tools wie Scratch. Heute programmiere ich mit echten Sprachen wie C#, Python und vielen mehr – und mache aus Ideen Anwendungen, die wirklich funktionieren. Am meisten Spass macht es mir, echte Probleme zu lösen.",
    about3: "KI fasziniert mich – vor allem, wie sie die Softwareentwicklung verändert, ganze Branchen umkrempelt und unseren Alltag prägt. Darum besuche ich zurzeit Kurse und arbeite daran, ein Experte im Entwickeln mit KI zu werden.",
    about4: "Im Moment baue ich eine Website für meinen ersten Kunden – eine richtig spannende Erfahrung.",
    cv: "Lebenslauf herunterladen ↓",
    statAge: "Jahre alt", statRepos: "Repositories", statTech: "Technologien", statCurious: "Neugier",
    journeyTitle: 'Mein <span class="accent-primary">Werdegang</span>',
    journeySub: "Vom Gamen im Lockdown bis zu Projekten für echte Kunden.",
    projectsTitle: "Projekte",
    projectsSub: "Eine Auswahl meiner Projekte aus den letzten Jahren.",
    contactTitle: 'Lass uns <span class="accent">reden.</span>',
    contactSub: "Schreib mir eine E-Mail oder vernetz dich mit mir – ich freue mich auf deine Nachricht.",
    viewProject: "Zum Projekt",
    builtWith: "Gebaut mit",
    now: "Jetzt",
    open: "Öffnen:",
    screenshotOf: "Screenshot von",
    showProject: "Projekt anzeigen",
    console: "IMS-Schüler mit einer Mission: Experte im Programmieren werden",
  },
};
const t = key => T[lang][key] ?? T.en[key];
// Pick the right language from a { en, de } field (plain strings stay as they are)
const L = v => (v && typeof v === 'object' ? (v[lang] ?? v.en) : v);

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
// "an 18-year-old" but "a 19-year-old" (an before 8, 11, 18, 80–89)
const ageArticle = age === 8 || age === 11 || age === 18 || (age >= 80 && age < 90) ? 'an' : 'a';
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
    title: { en: "Pingpong Game", de: "Pingpong-Spiel" },
    tagline: {
      en: "1st year at IMS · my first mini game in code",
      de: "1. Jahr an der IMS · mein erstes Mini-Game in Code",
    },
    description: {
      en: "I was just new to programming when I built this in my first year at IMS – the first mini game I ever made with real lines of code instead of Scratch blocks. It's a classic two-player ping pong game for the desktop, written in C# with WinForms: two players share one keyboard, steer their paddles and keep the ball in play while the game tracks the score round after round.",
      de: "Als ich im ersten Jahr an der IMS mit Programmieren angefangen habe, war das mein erstes Mini-Game – zum ersten Mal mit echtem Code statt Scratch-Blöcken. Ein klassisches Pingpong für zwei Spieler auf dem Desktop, gebaut mit C# und WinForms: Beide spielen an derselben Tastatur, steuern ihre Schläger und halten den Ball im Spiel, während das Game Runde für Runde mitzählt.",
    },
    href: "https://github.com/Crabby876/PingPong",
    img: "imgs/project1.png",
    tech: ["C#", "WinForms"],
  },
  {
    title: { en: "CarSuggester AI", de: "CarSuggester AI" },
    tagline: {
      en: "My first own AI / machine learning model",
      de: "Mein erstes eigenes KI-Modell",
    },
    description: {
      en: "My first own AI model, built with Python. With AI growing so fast in everyday life, I wanted to understand how it works by building one myself – and it turned out to be one of the most interesting projects I've done. You enter your preferences like budget and performance, and the model analyses a car data set with Pandas and machine learning to suggest the cars that fit you best.",
      de: "Mein erstes eigenes KI-Modell, gebaut mit Python. KI wird im Alltag immer wichtiger, und ich wollte verstehen, wie das funktioniert – am besten, indem ich selbst eins baue. Daraus wurde eines meiner spannendsten Projekte. Du gibst ein, was dir wichtig ist, etwa Budget und Leistung, und das Modell wertet mit Pandas und Machine Learning einen Auto-Datensatz aus und schlägt dir die passenden Autos vor.",
    },
    href: "https://github.com/Crabby876/CarSuggester",
    img: "imgs/project2.png",
    tech: ["Python", "Machine Learning", "Pandas"],
  },
  {
    title: { en: "KeyTrainer", de: "KeyTrainer" },
    tagline: {
      en: "2nd year at IMS · built to beat my friends",
      de: "2. Jahr an der IMS · weil meine Freunde schneller tippten",
    },
    description: {
      en: "In my second year at IMS I noticed my friends were typing way faster than me – so instead of just accepting it, I built my own tool to train my typing speed. KeyTrainer is a Python app with a Tkinter interface that gives instant feedback while you type, so you can practise and see your speed and accuracy improve over time.",
      de: "Im zweiten Jahr an der IMS habe ich gemerkt, dass meine Freunde viel schneller tippen als ich. Statt mich damit abzufinden, habe ich mir ein eigenes Trainingstool gebaut. KeyTrainer ist eine Python-App mit Tkinter-Oberfläche, die dir beim Tippen sofort Feedback gibt – so siehst du, wie Tempo und Genauigkeit mit der Zeit besser werden.",
    },
    href: "https://github.com/Crabby876/KeyTrainer",
    img: "imgs/project3.png",
    tech: ["Python", "Tkinter"],
  },
  {
    title: { en: "Multiplayer Black Jack", de: "Multiplayer Black Jack" },
    tagline: {
      en: "Final school project · built as a team of three",
      de: "Abschlussprojekt der Schule · im Dreierteam",
    },
    description: {
      en: "The final project of our time at school, built together with two friends. We worked like a real development team – with Git, branches and shared code – to create a real-time Blackjack game in the browser: players open private lobbies, invite friends and play against each other and the dealer, with every move synced live through Socket.IO. Today I'm taking that experience further as an intern, working on real customer projects.",
      de: "Unser Abschlussprojekt an der Schule, gebaut zu dritt mit zwei Freunden. Wir haben wie ein richtiges Entwicklerteam gearbeitet – mit Git, Branches und gemeinsamem Code – und ein Blackjack-Spiel für den Browser entwickelt, das in Echtzeit läuft: Spieler eröffnen private Lobbys, laden Freunde ein und spielen gegeneinander und gegen den Dealer. Jeder Zug wird live über Socket.IO synchronisiert. Heute nehme ich diese Erfahrung als Praktikant in echte Kundenprojekte mit.",
    },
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
    <span class="used-label">${t('builtWith')}</span>
    <div class="used-list">
      ${p.tech.map((tech, k) => `<span style="--k:${k}"><i class="${techIcons[tech] || 'devicon-code-plain'}"></i>${tech}</span>`).join('')}
    </div>
  </div>`;

const infoHTML = (p, i) => `
  <span class="count">${pad(i + 1)} / ${pad(N)}</span>
  <h3>${L(p.title)}</h3>
  <p class="tagline">${L(p.tagline)}</p>
  <p class="desc">${L(p.description)}</p>
  <div class="tech">${p.tech.map(tech => `<span>${tech}</span>`).join('')}</div>
  <a class="card-link" href="${p.href}" target="_blank" rel="noreferrer">${t('viewProject')} ${arrowSVG}</a>`;

// Desktop: pinned section, text on the left, spinning wheel of screenshots on the right
// Phone: plain list of cards
document.getElementById('projects-list').innerHTML = `
  <div class="wheel-section" style="--n:${N}">
    <div class="wheel-sticky">
      <div class="wheel-text">
        ${projects.map((p, i) => `<article class="wheel-info${i === 0 ? ' active' : ''}"></article>`).join('')}
        <div class="wheel-dots">${projects.map((_, i) => `<button type="button"${i === 0 ? ' class="active"' : ''}></button>`).join('')}</div>
      </div>
      <div class="wheel-stage">
        <div class="wheel-ring"><span class="spoke"></span><span class="spoke"></span><span class="hub"></span></div>
        ${projects.map(p => `
          <a class="wheel-item" href="${p.href}" target="_blank" rel="noreferrer">
            <img src="${p.img}" />
            <div class="used-slot"></div>
          </a>`).join('')}
      </div>
    </div>
  </div>
  <div class="mobile-list">
    ${projects.map(p => `
      <article class="m-card">
        <a class="m-img" href="${p.href}" target="_blank" rel="noreferrer">
          <img src="${p.img}" loading="lazy" />
          <div class="used-slot"></div>
        </a>
        <div class="m-body"></div>
      </article>`).join('')}
  </div>`;

const section = document.querySelector('.wheel-section');
const stage = section.querySelector('.wheel-stage');
const ring = section.querySelector('.wheel-ring');
const items = [...section.querySelectorAll('.wheel-item')];
const infos = [...section.querySelectorAll('.wheel-info')];
const dots = [...section.querySelectorAll('.wheel-dots button')];
const mCards = [...document.querySelectorAll('.m-card')];
const STEP = (Math.PI * 2) / N;   // spacing between pictures on the wheel

// Fills in all project texts in the current language
function renderProjectTexts() {
  projects.forEach((p, i) => {
    infos[i].innerHTML = infoHTML(p, i);
    mCards[i].querySelector('.m-body').innerHTML = infoHTML(p, i);
    [items[i], mCards[i].querySelector('.m-img')].forEach(link => {
      link.setAttribute('aria-label', `${t('open')} ${L(p.title)}`);
      link.querySelector('img').alt = `${t('screenshotOf')} ${L(p.title)}`;
      link.querySelector('.used-slot').innerHTML = usedHTML(p);
    });
    dots[i].setAttribute('aria-label', `${t('showProject')} ${i + 1}`);
  });
}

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
    title: { en: "Where it all began", de: "Wie alles begann" },
    text: {
      en: "Lockdown left me with a lot of free time, and most of it went into gaming. Somewhere along the way, playing wasn't enough anymore – I wanted to know how these games actually work behind the screen. That curiosity led me to Scratch. My first attempts were simple animations, nothing impressive, but for the first time I was making something instead of just using it.",
      de: "Im Lockdown hatte ich plötzlich viel Zeit – und die meiste davon habe ich mit Gamen verbracht. Irgendwann hat mir das Spielen nicht mehr gereicht: Ich wollte wissen, wie diese Games eigentlich funktionieren. So bin ich auf Scratch gestossen. Am Anfang waren es nur einfache Animationen, nichts Besonderes – aber zum ersten Mal habe ich selbst etwas gebaut, statt es nur zu benutzen.",
    },
    tags: ["Gaming", "Scratch"],
  },
  {
    year: "2021",
    title: { en: "My first game", de: "Mein erstes Game" },
    text: {
      en: "Then I built my first real game in Scratch. Seeing something I had imagined actually work on screen showed me that the possibilities were unlimited – I could create whatever I wanted. That was the moment I fell in love with programming.",
      de: "Dann kam mein erstes richtiges Game in Scratch. Als ich sah, dass etwas, das ich mir ausgedacht hatte, wirklich funktioniert, war mir klar: Die Möglichkeiten sind grenzenlos – ich kann bauen, was ich will. Genau da hat es mich gepackt, und ich habe mich ins Programmieren verliebt.",
    },
    tags: ["Scratch", "Game design"],
    link: { href: "https://scratch.mit.edu/projects/512349091/", label: { en: "Play it on Scratch", de: "Auf Scratch spielen" } },
  },
  {
    year: "2022",
    title: { en: "A look behind the scenes", de: "Ein Blick hinter die Kulissen" },
    text: {
      en: "Visiting a software engineering company gave me my first look at how real software is built – and my first contact with Java. Blocks turned into real lines of code, and it made me sure this was the path I wanted to take.",
      de: "Bei einem Besuch in einer Software-Engineering-Firma habe ich zum ersten Mal gesehen, wie echte Software entsteht – und bin mit Java in Kontakt gekommen. Aus Blöcken wurden echte Codezeilen, und ich wusste: Das ist mein Weg.",
    },
    tags: ["Java"],
  },
  {
    year: "2023",
    title: { en: "Starting at IMS", de: "Start an der IMS" },
    text: {
      en: "Joining IMS was the start of my journey as a developer. I began with C#, and from there my toolbox grew quickly: Python, HTML, CSS, JavaScript and much more. Every new language opened up a new kind of project I could build.",
      de: "Mit der IMS hat meine Reise als Entwickler richtig begonnen. Los ging es mit C#, danach kamen schnell Python, HTML, CSS, JavaScript und vieles mehr dazu. Mit jeder neuen Sprache konnte ich wieder ganz andere Projekte umsetzen.",
    },
    tags: ["C#", "Python", "HTML", "CSS", "JavaScript"],
  },
  {
    year: "2025",
    title: { en: "DiveBomb – my own Unity game", de: "DiveBomb – mein eigenes Unity-Game" },
    text: {
      en: "I took on my first own 2D game in Unity – the kind of project I had dreamed about since my gaming days. It isn't finished yet: the UI turned out to be the hardest part. That's exactly the kind of challenge that keeps me going.",
      de: "Ich habe mich an mein erstes eigenes 2D-Game in Unity gewagt – genau so ein Projekt, von dem ich seit meiner Gaming-Zeit geträumt hatte. Fertig ist es noch nicht, weil sich das UI als der schwierigste Teil herausgestellt hat. Aber genau solche Herausforderungen spornen mich an.",
    },
    tags: ["Unity", "C#", "2D"],
    link: { href: "https://github.com/Crabby876/DiveBomb", label: { en: "View on GitHub", de: "Auf GitHub ansehen" } },
  },
  {
    year: "2026",
    title: { en: "Building my own Roblox game", de: "Mein eigenes Roblox-Game" },
    text: {
      en: "Back to where it all started – games. I began developing my own Roblox game, this time not as a player wondering how it works, but as the one building it.",
      de: "Zurück zu meinen Anfängen: Games. Ich habe angefangen, mein eigenes Roblox-Game zu entwickeln – diesmal nicht als Spieler, der sich fragt, wie das alles funktioniert, sondern als der, der es baut.",
    },
    tags: ["Roblox", { en: "Game development", de: "Game-Entwicklung" }],
    link: { href: "https://www.roblox.com/share?code=cb82c667f2af2c4292305d6d7bd4b987&type=ExperienceDetails", label: { en: "Play the test version", de: "Testversion spielen" } },
  },
  {
    year: "2026",
    title: { en: "Working for real customers", de: "Projekte für echte Kunden" },
    text: {
      en: "I'm now working on projects for real customers. For that work I picked up PHP this year – building things other people actually rely on is a whole new level, and I'm loving it.",
      de: "Heute arbeite ich an Projekten für echte Kunden. Dafür habe ich dieses Jahr PHP gelernt. Dinge zu bauen, auf die sich andere wirklich verlassen, ist eine ganz neue Liga – und es macht mir riesig Spass.",
    },
    tags: ["PHP", { en: "Customer projects", de: "Kundenprojekte" }],
  },
  {
    year: "2026",
    title: { en: "AI programming and prompt engineering", de: "KI-Entwicklung und Prompt Engineering" },
    text: {
      en: "I came in touch with AI programming and prompt engineering and absorbed every course I could find. Today I use Claude and Codex professionally in my daily work to deliver better results faster and keep my customers satisfied.",
      de: "Dieses Jahr bin ich in die Welt der KI-Programmierung und des Prompt Engineerings eingetaucht und habe jeden Kurs aufgesogen, den ich finden konnte. Heute setze ich Claude und Codex professionell im Arbeitsalltag ein – so liefere ich schneller bessere Ergebnisse und sorge dafür, dass meine Kunden zufrieden sind.",
    },
    tags: ["Prompt Engineering", "Claude", "Codex"],
    now: true,
  },
];

const tlList = document.getElementById('tlList');
tlList.innerHTML = journey.map((j, i) => `
  <li class="tl-item ${i % 2 ? 'right' : 'left'}${j.now ? ' now' : ''}">
    <span class="tl-node"><span>${j.year}</span></span>
    <div class="tl-card"></div>
  </li>`).join('');
const tlItems = [...tlList.children];

// Fills in the timeline cards in the current language (the items themselves stay, so the animation state is kept)
function renderJourneyTexts() {
  journey.forEach((j, i) => {
    tlItems[i].querySelector('.tl-card').innerHTML = `
      <span class="tl-year">${j.year}</span>
      ${j.now ? `<span class="tl-now">${t('now')}</span>` : ''}
      <h3>${L(j.title)}</h3>
      <p>${L(j.text)}</p>
      <div class="tl-tags">${j.tags.map(tag => `<span>${L(tag)}</span>`).join('')}</div>
      ${j.link ? `<a class="card-link" href="${j.link.href}" target="_blank" rel="noreferrer">${L(j.link.label)} ${arrowSVG}</a>` : ''}`;
  });
}

const timeline = document.getElementById('timeline');
const tlFill = document.getElementById('tlFill');
function updateTimeline() {
  const mark = window.innerHeight * 0.62;          // the line "draws" up to this point on screen
  const r = timeline.getBoundingClientRect();
  tlFill.style.transform = `scaleY(${clamp((mark - r.top) / r.height)})`;
  tlItems.forEach(li => {
    const node = li.querySelector('.tl-node').getBoundingClientRect();
    li.classList.toggle('on', node.top + node.height / 2 < mark);
  });
}

// ===== Hero typing animation =====
// The name, bio and buttons appear only after the "code" has been typed, as if it ran
const codeText = () => `print("Doruk Güler")\nprint('"${t('console')}"')`;
const typedEl = document.getElementById('typed');
let typingDone = false;
function showHero() {
  [['heroTitle', 150], ['heroBio', 300], ['heroBtns', 500]].forEach(([id, d]) =>
    setTimeout(() => document.getElementById(id).classList.add('show'), d));
}

// ===== Apply language to the whole page =====
function applyLang() {
  document.documentElement.lang = lang;
  document.title = t('title');
  document.getElementById('metaDesc').setAttribute('content', t('metaDesc'));

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (key === 'about1') {
      el.innerHTML = t('about1')
        .replace('{article}', `<span class="age-article">${ageArticle}</span>`)
        .replace('{age}', `<span class="age">${age}</span>`);
    } else {
      el.innerHTML = t(key);
    }
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));

  renderProjectTexts();
  renderJourneyTexts();
  if (typingDone) typedEl.textContent = codeText();

  document.querySelectorAll('.lang-switch button').forEach(b => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  });
  document.querySelector('.lang-switch').dataset.active = lang;
}

document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.lang === lang) return;
  lang = b.dataset.lang;
  try { localStorage.setItem('lang', lang); } catch (e) { /* storage blocked */ }
  applyLang();
  kick();
  updateTimeline();
}));

applyLang();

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
    const p = clamp((now - start) / 1200);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(step);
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

// ===== Start typing =====
if (reduceMotion) {
  typedEl.textContent = codeText();
  typingDone = true;
  showHero();
  document.dispatchEvent(new Event('console-ready'));
} else {
  let n = 0;
  (function tick() {
    const text = codeText();   // re-read each step, so switching language while typing just continues
    if (n < text.length) {
      typedEl.textContent = text.slice(0, ++n);
      setTimeout(tick, 45);
    } else {
      typingDone = true;
      setTimeout(showHero, 500);
      document.dispatchEvent(new Event('console-ready'));
    }
  })();
}

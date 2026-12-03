const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== Scroll lock while the intro code is typed and "run" =====
// The page starts at the top and can't be scrolled until the name, slogan and buttons have appeared.
const introLock = !reduceMotion;
if (introLock) {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  document.documentElement.classList.add('intro-lock');
  // Sidebar/hero links would still jump; block in-page links until the intro is done
  document.addEventListener('click', blockAnchors, true);
}
function blockAnchors(e) {
  const a = e.target.closest('a[href^="#"]');
  if (a && document.documentElement.classList.contains('intro-lock')) e.preventDefault();
}
function unlockScroll() {
  document.documentElement.classList.remove('intro-lock');
  document.removeEventListener('click', blockAnchors, true);
}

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
    heroBio: "From curiosity to code. From ideas to impact.",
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
    console: "From curiosity to code. From ideas to impact.",
    navCerts: "Certificates",
    skipIntro: "Skip intro",
    openPdf: "Open PDF",
    downloadPdf: "Download",
    bIntroTitle: "IMS student from Switzerland",
    bIntro: "I'm {age} and passionate about computer science and technology – with every project I build, my skills grow a little more.",
    bStartTitle: "From Scratch to real code",
    bStart: "It started with simple Scratch animations. Today I build with C#, Python and more – and turn ideas into apps that actually work.",
    bAiTitle: "Developing with AI",
    bAi: "AI is changing how software gets built. I'm taking courses and becoming an expert in developing with AI.",
    bAiLink: "See my certificates <span aria-hidden=\"true\">→</span>",
    bNowTitle: "Right now",
    bNow: "Building a website for my first client – an exciting step into real projects.",
    bSkillsTitle: "My toolbox",
    certTitle: "My <span class=\"accent-primary\">certificates</span>",
    certSub: "Courses and exams I've completed – the ones with an online check can be verified directly.",
    verify: "Verify certificate",
    officialExam: "Official language exam",
    signoff: "Fail fast. Learn faster.",
  },
  de: {
    title: "Doruk Güler · Portfolio",
    metaDesc: "Portfolio von Doruk Güler – IMS-Schüler mit Fokus auf Softwareentwicklung, Games und Machine Learning.",
    navAbout: "Über mich", navJourney: "Werdegang", navProjects: "Projekte", navContact: "Kontakt", navHome: "Nach oben",
    heroBio: "Aus Neugier wird Code. Aus Ideen wird Wirkung.",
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
    console: "Aus Neugier wird Code. Aus Ideen wird Wirkung.",
    navCerts: "Zertifikate",
    skipIntro: "Intro überspringen",
    openPdf: "PDF öffnen",
    downloadPdf: "Herunterladen",
    bIntroTitle: "IMS-Schüler aus der Schweiz",
    bIntro: "Ich bin {age} und begeistere mich für Informatik und Technik – mit jedem Projekt, das ich baue, wachsen meine Skills ein Stück weiter.",
    bStartTitle: "Von Scratch zu echtem Code",
    bStart: "Angefangen hat alles mit einfachen Scratch-Animationen. Heute baue ich mit C#, Python und mehr – und mache aus Ideen Apps, die wirklich funktionieren.",
    bAiTitle: "Entwickeln mit KI",
    bAi: "KI verändert, wie Software entsteht. Ich besuche Kurse und werde zum Experten fürs Entwickeln mit KI.",
    bAiLink: "Zu meinen Zertifikaten <span aria-hidden=\"true\">→</span>",
    bNowTitle: "Im Moment",
    bNow: "Ich baue eine Website für meinen ersten Kunden – ein spannender Schritt in echte Projekte.",
    bSkillsTitle: "Meine Toolbox",
    certTitle: "Meine <span class=\"accent-primary\">Zertifikate</span>",
    certSub: "Kurse und Prüfungen, die ich abgeschlossen habe – die mit Online-Prüfung kannst du direkt verifizieren.",
    verify: "Zertifikat verifizieren",
    officialExam: "Offizielle Sprachprüfung",
    signoff: "Fail fast. Learn faster.",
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
    link: { href: "#certificates", label: { en: "See my certificates", de: "Zu meinen Zertifikaten" } },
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
// Icons (used by the certificate cards)
const ART = {
  gaming: '<svg viewBox="0 0 24 24"><line x1="6" y1="11" x2="10" y2="11"/><line x1="8" y1="9" x2="8" y2="13"/><line x1="15" y1="12" x2="15.01" y2="12"/><line x1="18" y1="10" x2="18.01" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.9 7.2A3 3 0 0 0 4.784 19c.86 0 1.67-.4 2.2-1.07L8.5 16h7l1.516 1.93A2.8 2.8 0 0 0 19.216 19a3 3 0 0 0 2.98-3.21l-.9-7.2A4 4 0 0 0 17.32 5z"/></svg>',
  java: '<i class="devicon-java-plain"></i>',
  roblox: '<svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  php: '<i class="devicon-php-plain"></i>',
  ai: '<svg viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>',
};
// In-page links (#…) stay in the tab, everything else opens in a new one
const linkAttrs = href => (href.startsWith('#') ? '' : ' target="_blank" rel="noreferrer"');

function renderJourneyTexts() {
  journey.forEach((j, i) => {
    tlItems[i].querySelector('.tl-card').innerHTML = `
      <span class="tl-year">${j.year}</span>
      ${j.now ? `<span class="tl-now">${t('now')}</span>` : ''}
      <h3>${L(j.title)}</h3>
      <p>${L(j.text)}</p>
      <div class="tl-tags">${j.tags.map(tag => `<span>${L(tag)}</span>`).join('')}</div>
      ${j.link ? `<a class="card-link" href="${j.link.href}"${linkAttrs(j.link.href)}>${L(j.link.label)} ${arrowSVG}</a>` : ''}`;
  });
}

const timeline = document.getElementById('timeline');
const tlFill = document.getElementById('tlFill');
const tlHead = document.createElement('span');
tlHead.className = 'tl-head';
tlHead.setAttribute('aria-hidden', 'true');
timeline.appendChild(tlHead);
function updateTimeline() {
  const mark = window.innerHeight * 0.62;          // the line "draws" up to this point on screen
  const r = timeline.getBoundingClientRect();
  const p = clamp((mark - r.top) / r.height);
  tlFill.style.transform = `scaleY(${p})`;
  tlHead.style.top = `${p * 100}%`;
  tlHead.classList.toggle('visible', p > 0 && p < 1);
  tlItems.forEach(li => {
    const node = li.querySelector('.tl-node').getBoundingClientRect();
    li.classList.toggle('on', node.top + node.height / 2 < mark);
  });
}

// ===== Certificates =====
// Only what is on the certificates themselves – no personal data (address, candidate numbers) is shown.
const certificates = [
  {
    issuer: "ICT-Bildung · Alpasana GmbH",
    title: { en: "AI for Developers – develop better, faster with Claude & Codex", de: "AI for Developers – develop better, faster with Claude & Codex" },
    value: 0.952, center: "95.2%",
    scoreLabel: { en: "Overall result", de: "Gesamtergebnis" },
    facts: [
      { en: "Level Professional", de: "Niveau Professional" },
      { en: "6 hours", de: "6 Stunden" },
      { en: "Issued 02.09.2026", de: "Ausgestellt 02.09.2026" },
      { en: "Valid until 02.09.2028", de: "Gültig bis 02.09.2028" },
    ],
    verify: "https://ict-bildung.ch/verify.php?id=D94CE21A55",
    pdf: "certs/ict-ai-for-developers.pdf",
    icon: "ai",
  },
  {
    issuer: "ICT-Bildung · Alpasana GmbH",
    title: { en: "Application Developer: AI Transformation – Certification", de: "Applikationsentwickler: KI-Transformation – Zertifizierung" },
    value: 0.874, center: "87.4%",
    scoreLabel: { en: "Overall result", de: "Gesamtergebnis" },
    facts: [
      { en: "Level Professional", de: "Niveau Professional" },
      { en: "15 hours", de: "15 Stunden" },
      { en: "Issued 05.11.2026", de: "Ausgestellt 05.11.2026" },
      { en: "Valid until 05.11.2028", de: "Gültig bis 05.11.2028" },
    ],
    verify: "https://ict-bildung.ch/verify.php?id=16BF32A920",
    pdf: "certs/ict-ki-transformation.pdf",
    icon: "ai",
  },
  {
    issuer: "Cambridge English",
    title: { en: "B2 First – English", de: "B2 First – Englisch" },
    value: 177 / 190, center: "B2",
    scoreLabel: { en: "Score 177 · Grade B", de: "177 Punkte · Grade B" },
    facts: [
      { en: "CEFR level B2", de: "Niveau B2 (GER)" },
      { en: "Exam March 2026", de: "Prüfung März 2026" },
    ],
    verify: null,
    pdf: "certs/cambridge-b2-first.pdf",
    icon: "lang",
  },
  {
    issuer: { en: "DELF · Exam centre Aarau", de: "DELF · Prüfungszentrum Aarau" },
    title: { en: "DELF B1 – French", de: "DELF B1 – Französisch" },
    value: 0.71, center: "B1",
    scoreLabel: { en: "71 / 100 points", de: "71 / 100 Punkte" },
    facts: [
      { en: "CEFR level B1", de: "Niveau B1 (GER)" },
      { en: "Passed April 2026", de: "Bestanden April 2026" },
    ],
    verify: null,
    pdf: "certs/delf-b1.pdf",
    icon: "lang",
  },
];
const CERT_ICONS = {
  ai: ART.ai,
  lang: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
};
const certGrid = document.getElementById('certGrid');
// Static parts (ring, icon) are built once; texts are filled in per language
certGrid.innerHTML = certificates.map((c, i) => `
  <article class="cert reveal" style="--d:${i * 90}ms">
    <div class="cert-top">
      <span class="cert-icon" aria-hidden="true">${CERT_ICONS[c.icon]}</span>
      <div class="cert-ring" style="--p:${c.value.toFixed(3)}">
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle class="ring-bg" cx="40" cy="40" r="34"/>
          <circle class="ring-fg" cx="40" cy="40" r="34"/>
        </svg>
        <span class="ring-value">${c.center}</span>
      </div>
    </div>
    <div class="cert-text"></div>
  </article>`).join('');
const certTexts = [...certGrid.querySelectorAll('.cert-text')];
function renderCertTexts() {
  certificates.forEach((c, i) => {
    certTexts[i].innerHTML = `
      <span class="cert-issuer">${L(c.issuer)}</span>
      <h3>${L(c.title)}</h3>
      <p class="cert-score">${L(c.scoreLabel)}</p>
      <ul class="cert-facts">${c.facts.map(f => `<li>${L(f)}</li>`).join('')}</ul>
      ${c.verify ? '' : `<span class="cert-official">${t('officialExam')}</span>`}
      <div class="cert-actions">
        ${c.verify ? `<a class="btn btn-primary small" href="${c.verify}" target="_blank" rel="noreferrer">${t('verify')} <span aria-hidden="true">↗</span></a>` : ''}
        <a class="btn btn-ghost small" href="${c.pdf}" target="_blank" rel="noreferrer">${t('openPdf')} <span aria-hidden="true">↗</span></a>
        <a class="btn btn-ghost small" href="${c.pdf}" download>${t('downloadPdf')} <span aria-hidden="true">↓</span></a>
      </div>`;
  });
}

// ===== Hero typing animation =====
// The name, bio and buttons appear only after the "code" has been typed, as if it ran
const codeText = () => `print("Doruk Güler")\nprint('"${t('console')}"')`;
const typedEl = document.getElementById('typed');
let typingDone = false;
function showHero() {
  if (introSkipped) return;
  [['heroTitle', 150], ['heroBio', 300], ['heroBtns', 500]].forEach(([id, d]) =>
    setTimeout(() => document.getElementById(id).classList.add('show'), d));
  setTimeout(unlockScroll, 1200);   // after the buttons have faded in
}

// ===== Apply language to the whole page =====
function applyLang() {
  document.documentElement.lang = lang;
  document.title = t('title');
  document.getElementById('metaDesc').setAttribute('content', t('metaDesc'));

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.innerHTML = t(key).replace('{age}', `<span class="age">${age}</span>`);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));

  renderProjectTexts();
  renderJourneyTexts();
  renderCertTexts();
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

// ===== Footer: the quote is written only when you keep scrolling at the very end =====
// The page can't scroll further at the bottom, so wheel / touch / keys feed a "virtual" scroll:
// down writes the quote (then the green Doruk appears), up erases it first and only then scrolls the page.
const footer = document.querySelector('.site-footer');
const WRITE_DISTANCE = 1400;   // virtual scroll pixels needed to write everything
let footerP = 0;              // 0 = nothing written … 1 = quote and signature complete

function setFooter(v) {
  footerP = clamp(v);
  footer.style.setProperty('--write', clamp(footerP / 0.75).toFixed(3));
  footer.style.setProperty('--sign', clamp((footerP - 0.8) / 0.2).toFixed(3));
  footer.classList.toggle('writing', footerP > 0);
}
const atBottom = () =>
  window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

function feedFooter(dy, e) {
  if (reduceMotion || document.documentElement.classList.contains('intro-lock') || !atBottom()) return;
  if ((dy > 0 && footerP < 1) || (dy < 0 && footerP > 0)) {
    if (e && e.cancelable) e.preventDefault();   // up: erase first, don't move the page yet
    setFooter(footerP + dy / WRITE_DISTANCE);
  }
}
window.addEventListener('wheel', e => {
  const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
  feedFooter(e.deltaY * unit, e);
}, { passive: false });

let touchY = null;
window.addEventListener('touchstart', e => { touchY = e.touches[0].clientY; }, { passive: true });
window.addEventListener('touchmove', e => {
  if (touchY === null) return;
  const y = e.touches[0].clientY;
  feedFooter((touchY - y) * 2, e);
  touchY = y;
}, { passive: false });
window.addEventListener('touchend', () => { touchY = null; }, { passive: true });

window.addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('input, textarea')) return;   // typing in the console
  const page = window.innerHeight * 0.8;
  const map = { ArrowDown: 120, ArrowUp: -120, PageDown: page, PageUp: -page, ' ': e.shiftKey ? -page : page, End: WRITE_DISTANCE };
  if (e.key in map) feedFooter(map[e.key], e);
});

function updateFooter() {
  if (reduceMotion) { setFooter(1); return; }
  // left the end of the page some other way (scrollbar, sidebar link): start over next time
  if (footerP > 0 && footer.getBoundingClientRect().top > window.innerHeight) setFooter(0);
}

window.addEventListener('scroll', () => { kick(); updateProgress(); updateTimeline(); updateFooter(); }, { passive: true });
window.addEventListener('resize', () => { kick(); render(); updateTimeline(); updateFooter(); });
kick();
updateProgress();
updateTimeline();
updateFooter();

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

// ===== Start typing (skippable) =====
const skipBtn = document.getElementById('skipIntro');
let introTimer = null;
let introSkipped = false;

function skipIntro() {
  if (introSkipped || !document.documentElement.classList.contains('intro-lock')) return;
  introSkipped = true;
  clearTimeout(introTimer);
  if (!typingDone) {
    typedEl.textContent = codeText();
    typingDone = true;
    document.dispatchEvent(new Event('console-ready'));
  }
  ['heroTitle', 'heroBio', 'heroBtns'].forEach(id => document.getElementById(id).classList.add('show'));
  unlockScroll();
}
skipBtn.addEventListener('click', skipIntro);
document.addEventListener('keydown', e => { if (e.key === 'Escape') skipIntro(); });

if (reduceMotion) {
  typedEl.textContent = codeText();
  typingDone = true;
  showHero();
  document.dispatchEvent(new Event('console-ready'));
} else {
  let n = 0;
  (function tick() {
    if (introSkipped) return;
    const text = codeText();   // re-read each step, so switching language while typing just continues
    if (n < text.length) {
      typedEl.textContent = text.slice(0, ++n);
      introTimer = setTimeout(tick, 45);
    } else {
      typingDone = true;
      introTimer = setTimeout(showHero, 500);
      document.dispatchEvent(new Event('console-ready'));
    }
  })();
}

// ===== ~/tech-stack: simulated terminal + logo area =====
// Everything here is simulated: input is only compared against a fixed list of commands and
// folder names. Nothing is evaluated or executed, and visitor text is only ever set as textContent.
(function () {
  const root = document.getElementById('tech-stack');
  if (!root) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Data: only technologies that are already on the portfolio ----------
  const TECH = {
    languages: [
      { name: 'Python', icon: 'python' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'C#', icon: 'csharp' },
      { name: 'PHP', icon: 'php' },
      { name: 'HTML', icon: 'html5' },
      { name: 'CSS', icon: 'css3' },
    ],
    databases: [
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Cassandra', icon: 'apachecassandra' },
      { name: 'SSMS', icon: 'microsoftsqlserver' },
    ],
    tools: [
      { name: 'PowerShell', icon: 'powershell' },
      { name: 'Unity', icon: 'unity' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
    ],
    ai: [
      { name: 'Claude', icon: 'claude' },
      { name: 'Codex', icon: 'openai' },
      { name: 'Gemini', icon: 'googlegemini' },
    ],
  };
  const DIRS = Object.keys(TECH);
  const ALL = DIRS.flatMap(d => TECH[d]);
  const COMMANDS = ['cd', 'clear', 'help', 'ls', 'pwd'];

  const UI = {
    en: {
      input: 'Terminal input. Type a command such as cd languages and press Enter.',
      home: 'Back to ~/tech-stack',
      welcome: "# click a folder or type 'help' to see all commands",
      notFound: "Type 'help' to see all commands.",
      count: n => `${n} ${n === 1 ? 'technology' : 'technologies'}`,
      help: [
        ['ls', 'list folders / technologies'],
        ['cd <folder>', 'open a folder (languages, databases, tools, ai)'],
        ['cd .. | cd ~', 'back to ~/tech-stack'],
        ['clear', 'clear the terminal'],
        ['help', 'show this help'],
      ],
      logo: name => `${name} logo`,
    },
    de: {
      input: 'Terminal-Eingabe. Gib einen Befehl wie cd languages ein und drücke Enter.',
      home: 'Zurück zu ~/tech-stack',
      welcome: "# klicke auf einen Ordner oder tippe 'help' für alle Befehle",
      notFound: "Tippe 'help', um alle Befehle zu sehen.",
      count: n => `${n} ${n === 1 ? 'Technologie' : 'Technologien'}`,
      help: [
        ['ls', 'Ordner / Technologien anzeigen'],
        ['cd <ordner>', 'Ordner öffnen (languages, databases, tools, ai)'],
        ['cd .. | cd ~', 'zurück zu ~/tech-stack'],
        ['clear', 'Terminal leeren'],
        ['help', 'diese Hilfe anzeigen'],
      ],
      logo: name => `Logo von ${name}`,
    },
  };
  const ui = () => UI[document.documentElement.lang] || UI.en;

  // ---------- Elements ----------
  const screen = document.getElementById('tsScreen');
  const input = document.getElementById('tsInput');
  const promptEl = document.getElementById('tsPrompt');
  const barTitle = document.getElementById('tsBarTitle');
  const homeBtn = document.getElementById('tsHome');
  const statusPath = document.getElementById('tsStatusPath');
  const statusCount = document.getElementById('tsStatusCount');
  const logos = document.getElementById('tsLogos');
  const track = document.getElementById('tsTrack');

  let cwd = null;            // null = ~/tech-stack, otherwise one of DIRS
  let busy = false;          // an animated command is being typed
  const history = [];
  let hIndex = 0;

  const pathOf = dir => '~/tech-stack' + (dir ? '/' + dir : '');
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const FOLDER_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>';

  // ---------- Terminal output ----------
  function promptNode(dir) {
    const span = el('span', 'ts-ps');
    span.append(el('span', 'ts-ps-user', 'doruk@portfolio'), el('span', 'ts-ps-sep', ':'),
      el('span', 'ts-ps-path', pathOf(dir)), el('span', 'ts-ps-sep', '$'));
    return span;
  }
  function print(node) {
    screen.appendChild(node);
    // keep the screen from growing forever
    while (screen.childElementCount > 120) screen.firstElementChild.remove();
    screen.scrollTop = screen.scrollHeight;
  }
  function printLine(text, cls) { print(el('div', 'ts-line' + (cls ? ' ' + cls : ''), text)); }
  function echo(cmd, dir) {
    const line = el('div', 'ts-line ts-echo');
    line.append(promptNode(dir), document.createTextNode(' ' + cmd));
    print(line);
  }
  function printDirs() {
    const row = el('div', 'ts-dirs');
    DIRS.forEach(d => {
      const b = el('button', 'ts-dir');
      b.type = 'button';
      b.dataset.dir = d;
      b.innerHTML = FOLDER_SVG;
      b.append(document.createTextNode(d + '/'));
      row.appendChild(b);
    });
    print(row);
  }
  function printFiles(dir) {
    const row = el('div', 'ts-files');
    const up = el('button', 'ts-dir ts-up');
    up.type = 'button';
    up.dataset.dir = '..';
    up.innerHTML = FOLDER_SVG;
    up.append(document.createTextNode('../'));
    row.appendChild(up);
    TECH[dir].forEach(t => row.appendChild(el('span', 'ts-file', t.name)));
    print(row);
  }

  // ---------- Paths ----------
  // returns null (= ~/tech-stack), a folder name, or undefined when the path doesn't exist
  function resolve(arg) {
    if (!arg || arg === '~' || arg === '/') return null;
    let rest = arg;
    let cur = cwd;
    if (/^~\/tech-stack(\/|$)/.test(rest)) { cur = null; rest = rest.replace(/^~\/tech-stack\/?/, ''); }
    else if (rest.startsWith('~/') || rest.startsWith('/')) { cur = null; rest = rest.replace(/^~?\//, ''); }
    for (const seg of rest.split('/')) {
      if (seg === '' || seg === '.') continue;
      if (seg === '..') { cur = null; continue; }
      if (cur === null && DIRS.includes(seg)) { cur = seg; continue; }
      return undefined;
    }
    return cur;
  }

  // ---------- Commands ----------
  function run(raw) {
    const line = String(raw).slice(0, 120);
    const before = cwd;
    echo(line, before);
    const parts = line.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return;
    const [cmd, ...args] = parts;
    const arg = args[0];

    switch (cmd) {
      case 'ls': {
        const target = arg === undefined ? cwd : resolve(arg);
        if (target === undefined) { printLine(`ls: cannot access '${arg}': No such file or directory`, 'ts-err'); return; }
        target === null ? printDirs() : printFiles(target);
        return;
      }
      case 'cd': {
        if (args.length > 1) { printLine('bash: cd: too many arguments', 'ts-err'); return; }
        const target = resolve(arg);
        if (target === undefined) {
          // a technology name in the current folder is a "file", like in a real shell
          const isFile = cwd !== null && TECH[cwd].some(t => t.name.toLowerCase() === String(arg).replace(/\/$/, '').toLowerCase());
          printLine(`bash: cd: ${arg}: ${isFile ? 'Not a directory' : 'No such file or directory'}`, 'ts-err');
          return;
        }
        setDir(target);
        // after every successful cd: clear the screen and list the new folder
        screen.textContent = '';
        echo('ls', cwd);
        cwd === null ? printDirs() : printFiles(cwd);
        return;
      }
      case 'pwd':
        printLine('/home/doruk/tech-stack' + (cwd ? '/' + cwd : ''));
        return;
      case 'clear':
        screen.textContent = '';
        return;
      case 'help': {
        const box = el('div', 'ts-help');
        ui().help.forEach(([c, d]) => {
          const r = el('div', 'ts-help-row');
          r.append(el('span', 'ts-help-cmd', c), el('span', 'ts-dim', d));
          box.appendChild(r);
        });
        print(box);
        return;
      }
      default:
        printLine(`bash: ${cmd}: command not found`, 'ts-err');
        printLine(ui().notFound, 'ts-dim');
    }
  }

  function updatePrompt() {
    promptEl.textContent = '';
    promptEl.appendChild(promptNode(cwd));
    barTitle.textContent = 'doruk@portfolio: ' + pathOf(cwd);
    homeBtn.hidden = cwd === null;
    statusPath.textContent = pathOf(cwd);
  }

  function setDir(dir) {
    const changed = dir !== cwd;
    cwd = dir;
    updatePrompt();
    if (changed) showLogos(true);
  }

  // ---------- Typing a command automatically (clicks, first visit) ----------
  function typeAndRun(cmds) {
    if (busy) return;
    busy = true;
    const queue = [...cmds];
    const next = () => {
      const cmd = queue.shift();
      if (cmd === undefined) { busy = false; return; }
      if (reduced) { run(cmd); next(); return; }
      let i = 0;
      input.value = '';
      const step = () => {
        if (i < cmd.length) { input.value += cmd[i++]; setTimeout(step, 45); }
        else setTimeout(() => { input.value = ''; run(cmd); setTimeout(next, 260); }, 160);
      };
      step();
    };
    next();
  }

  screen.addEventListener('click', e => {
    const b = e.target.closest('.ts-dir');
    if (!b) return;
    const dir = b.dataset.dir;
    if (dir === '..') typeAndRun(['cd ..']);
    else typeAndRun(cwd ? [`cd ../${dir}`] : [`cd ${dir}`]);   // cd clears and lists by itself
  });
  homeBtn.addEventListener('click', () => typeAndRun(['cd ~']));

  // ---------- Keyboard: Enter, history, Tab completion ----------
  function complete() {
    const value = input.value;
    const parts = value.split(' ');
    if (parts.length === 1) {
      const hits = COMMANDS.filter(c => c.startsWith(parts[0]));
      if (hits.length === 1) input.value = hits[0] + ' ';
      else if (hits.length > 1) { echo(value, cwd); printLine(hits.join('   ')); }
      return;
    }
    const word = parts[parts.length - 1];
    const slash = word.lastIndexOf('/');
    const base = slash >= 0 ? word.slice(0, slash + 1) : '';
    const partial = word.slice(slash + 1);
    const where = base ? resolve(base) : cwd;
    if (where === undefined) return;
    const options = where === null ? DIRS.map(d => d + '/') : ['../'];
    const hits = options.filter(o => o.startsWith(partial));
    if (hits.length === 1) {
      parts[parts.length - 1] = base + hits[0];
      input.value = parts.join(' ');
    } else if (hits.length > 1) {
      echo(value, cwd);
      printLine(hits.join('   '));
    }
  }

  input.addEventListener('keydown', e => {
    if (busy) { if (e.key !== 'Tab') e.preventDefault(); return; }
    if (e.key === 'Enter') {
      e.preventDefault();
      const v = input.value;
      if (v.trim()) { history.push(v); if (history.length > 50) history.shift(); }
      hIndex = history.length;
      input.value = '';
      run(v);
    } else if (e.key === 'ArrowUp') {
      if (!history.length) return;
      e.preventDefault();
      hIndex = Math.max(0, hIndex - 1);
      input.value = history[hIndex];
    } else if (e.key === 'ArrowDown') {
      if (!history.length) return;
      e.preventDefault();
      hIndex = Math.min(history.length, hIndex + 1);
      input.value = history[hIndex] || '';
    } else if (e.key === 'Tab' && input.value.trim()) {
      // with an empty line Tab still moves the focus on, so keyboard users never get stuck
      e.preventDefault();
      complete();
    }
  });

  // ---------- Logo area ----------
  const SPEED = 38;   // px per second, same for every folder

  function logoItem(t, i, hidden) {
    const fig = el('figure', 'ts-logo' + (hidden ? '' : ' enter'));
    fig.style.setProperty('--i', i);
    const glyph = el('span', 'ts-glyph');
    const icon = el('span', 'ts-icon');
    icon.style.setProperty('--icon', `url("icons/${t.icon}.svg")`);
    if (!hidden) { icon.setAttribute('role', 'img'); icon.setAttribute('aria-label', ui().logo(t.name)); }
    glyph.appendChild(icon);
    fig.append(glyph, el('figcaption', 'ts-name', t.name));
    return fig;
  }
  function buildSet(list, hidden, animate) {
    const set = el('div', 'ts-set');
    if (hidden) set.setAttribute('aria-hidden', 'true');
    list.forEach((t, i) => {
      const item = logoItem(t, i, hidden);
      if (!animate) item.classList.remove('enter');
      set.appendChild(item);
    });
    return set;
  }

  let lastWidth = 0;
  function layout(animate) {
    const list = cwd ? TECH[cwd] : ALL;
    statusCount.textContent = ui().count(list.length);
    track.textContent = '';
    logos.classList.remove('is-marquee');
    const first = buildSet(list, false, animate);
    track.appendChild(first);
    lastWidth = logos.clientWidth;
    // measure: does one row of logos fit?
    if (reduced || first.scrollWidth <= logos.clientWidth) return;
    logos.classList.add('is-marquee');     // adds the gap after each set, so the loop is seamless
    const setWidth = first.getBoundingClientRect().width;
    const copies = Math.ceil(logos.clientWidth / setWidth) + 1;
    for (let c = 0; c < copies; c++) track.appendChild(buildSet(list, true, animate));
    track.style.setProperty('--shift', `${setWidth}px`);
    track.style.setProperty('--dur', `${(setWidth / SPEED).toFixed(2)}s`);
  }

  let fadeTimer = null;
  function showLogos(fade) {
    clearTimeout(fadeTimer);
    if (!fade || reduced) { layout(!reduced); return; }
    logos.classList.add('fading');
    fadeTimer = setTimeout(() => {
      layout(true);
      logos.classList.remove('fading');
    }, 180);
  }

  // re-measure when the available width changes (window resize, orientation, sidebar …)
  let rafId = 0;
  new ResizeObserver(() => {
    if (Math.abs(logos.clientWidth - lastWidth) < 1) return;
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => layout(false));
  }).observe(logos);
  // labels change width once the web fonts are loaded
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => layout(false));

  // pause the marquee while the section is off screen
  new IntersectionObserver(([e]) => logos.classList.toggle('offscreen', !e.isIntersecting)).observe(logos);

  // ---------- Language ----------
  function applyTexts() {
    input.setAttribute('aria-label', ui().input);
    homeBtn.setAttribute('aria-label', ui().home);
    homeBtn.title = ui().home;
    const list = cwd ? TECH[cwd] : ALL;
    statusCount.textContent = ui().count(list.length);
    track.querySelectorAll('.ts-set:not([aria-hidden]) .ts-icon').forEach((icon, i) => {
      icon.setAttribute('aria-label', ui().logo(list[i].name));
    });
  }
  document.addEventListener('langchange', applyTexts);

  // ---------- Start ----------
  updatePrompt();
  printLine(ui().welcome, 'ts-dim');
  applyTexts();
  layout(false);

  // first time the terminal comes into view: type "ls" (without taking the keyboard focus)
  const term = document.getElementById('tsTerminal');
  const firstView = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    firstView.disconnect();
    if (document.activeElement === input && input.value) return;   // visitor is already typing
    setTimeout(() => typeAndRun(['ls']), reduced ? 0 : 400);
  }, { threshold: 0.5 });
  firstView.observe(term);
})();

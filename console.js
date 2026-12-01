// ===== Interactive console =====
// After the intro is typed, visitors can write their own Python-style print() calls.
// Whatever gets printed appears under the hero text, like the name and bio did.
(function () {
  const terminal = document.querySelector('.terminal');
  const typed = document.getElementById('typed');
  const out = document.getElementById('heroOut');
  const MAX_LINES = 4;      // printed lines kept under the hero text
  const MAX_LEN = 120;      // longest text that gets printed
  const MAX_INPUT = 200;    // longest line a visitor can run
  const MAX_STR = 1000;     // biggest string the parser may build (stops "a" * 50 * 50 * 50 …)
  const MAX_DEPTH = 30;     // deepest nesting of brackets / calls
  const MAX_HISTORY = 50;

  const UI = {
    en: { placeholder: 'print("Hello!")', label: 'Type Python code and press Enter' },
    de: { placeholder: 'print("Hallo!")', label: 'Python-Code eingeben und Enter drücken' },
  };
  const ui = () => UI[document.documentElement.lang] || UI.en;

  // --- Tiny, safe parser: strings, numbers, + - * / %, brackets, str()/len(). No eval. ---
  class PyError extends Error {
    constructor(type, msg) { super(msg); this.type = type; }
  }

  function tokenize(src) {
    const tokens = [];
    let i = 0;
    while (i < src.length) {
      const c = src[i];
      if (c === ' ' || c === '\t') { i++; continue; }
      if (c === '"' || c === "'") {
        let s = '';
        i++;
        while (i < src.length && src[i] !== c) {
          if (src[i] === '\\' && i + 1 < src.length) {
            const n = src[i + 1];
            s += n === 'n' ? '\n' : n === 't' ? '\t' : n;
            i += 2;
          } else s += src[i++];
        }
        if (src[i] !== c) throw new PyError('SyntaxError', 'unterminated string literal');
        i++;
        tokens.push({ t: 'str', v: s });
        continue;
      }
      const num = /^\d+(\.\d+)?/.exec(src.slice(i));
      if (num) { tokens.push({ t: 'num', v: parseFloat(num[0]) }); i += num[0].length; continue; }
      const name = /^[A-Za-z_]\w*/.exec(src.slice(i));
      if (name) { tokens.push({ t: 'name', v: name[0] }); i += name[0].length; continue; }
      if ('+-*/%(),'.includes(c)) { tokens.push({ t: c }); i++; continue; }
      throw new PyError('SyntaxError', 'invalid syntax');
    }
    return tokens;
  }

  function parse(tokens) {
    let p = 0;
    const peek = () => tokens[p];
    const take = type => {
      if (!tokens[p] || tokens[p].t !== type) throw new PyError('SyntaxError', 'invalid syntax');
      return tokens[p++];
    };

    function args() {
      const list = [];
      take('(');
      if (peek() && peek().t === ')') { p++; return list; }
      list.push(expr());
      while (peek() && peek().t === ',') { p++; list.push(expr()); }
      take(')');
      return list;
    }
    function call(name) {
      if (name === 'print') {
        const a = args();
        return { print: a.map(show).join(' ') };
      }
      if (name === 'str') { const a = args(); return show(a[0] ?? ''); }
      if (name === 'len') {
        const a = args();
        if (typeof a[0] !== 'string') throw new PyError('TypeError', "object of type 'int' has no len()");
        return a[0].length;
      }
      if (name === 'clear') { args(); return { clear: true }; }
      throw new PyError('NameError', `name '${name}' is not defined`);
    }
    let depth = 0;
    function atom() {
      if (++depth > MAX_DEPTH) throw new PyError('SyntaxError', 'too many nested parentheses');
      try { return atomInner(); } finally { depth--; }
    }
    function atomInner() {
      const tok = peek();
      if (!tok) throw new PyError('SyntaxError', 'invalid syntax');
      if (tok.t === 'str' || tok.t === 'num') { p++; return tok.v; }
      if (tok.t === '-') { p++; const v = atom(); if (typeof v !== 'number') throw new PyError('TypeError', "bad operand type for unary -: 'str'"); return -v; }
      if (tok.t === '(') { p++; const v = expr(); take(')'); return v; }
      if (tok.t === 'name') {
        p++;
        if (peek() && peek().t === '(') return call(tok.v);
        if (tok.v === 'True') return true;
        if (tok.v === 'False') return false;
        throw new PyError('NameError', `name '${tok.v}' is not defined`);
      }
      throw new PyError('SyntaxError', 'invalid syntax');
    }
    function term() {
      let v = atom();
      while (peek() && '*/%'.includes(peek().t)) {
        const op = tokens[p++].t;
        const r = atom();
        if (op === '*' && (typeof v === 'string') !== (typeof r === 'string')) {
          const s = typeof v === 'string' ? v : r;
          const n = typeof v === 'string' ? r : v;
          if (typeof n !== 'number' || !Number.isInteger(n)) throw new PyError('TypeError', "can't multiply sequence by non-int of type 'float'");
          if (s.length * Math.max(0, n) > MAX_STR) throw new PyError('MemoryError', 'string too long for this console');
          v = s.repeat(Math.max(0, n));
          continue;
        }
        if (typeof v !== 'number' || typeof r !== 'number') throw new PyError('TypeError', `unsupported operand type(s) for ${op}`);
        if ((op === '/' || op === '%') && r === 0) throw new PyError('ZeroDivisionError', 'division by zero');
        v = op === '*' ? v * r : op === '/' ? v / r : v % r;
      }
      return v;
    }
    function expr() {
      let v = term();
      while (peek() && (peek().t === '+' || peek().t === '-')) {
        const op = tokens[p++].t;
        const r = term();
        if (op === '+' && typeof v === 'string' && typeof r === 'string') {
          if (v.length + r.length > MAX_STR) throw new PyError('MemoryError', 'string too long for this console');
          v += r;
          continue;
        }
        if (typeof v !== 'number' || typeof r !== 'number') {
          throw new PyError('TypeError', op === '+' ? 'can only concatenate str (not "int") to str' : `unsupported operand type(s) for ${op}`);
        }
        v = op === '+' ? v + r : v - r;
      }
      return v;
    }

    const result = expr();
    if (p < tokens.length) throw new PyError('SyntaxError', 'invalid syntax');
    return result;
  }

  // Python-like display of values
  function show(v) {
    if (typeof v === 'boolean') return v ? 'True' : 'False';
    if (typeof v === 'number') {
      if (Number.isInteger(v)) return String(v);
      return String(Math.round(v * 1e10) / 1e10);
    }
    if (v && typeof v === 'object') return '';
    return String(v);
  }

  function run(src) {
    const code = String(src).slice(0, MAX_INPUT).trim();
    if (!code) return null;
    try {
      const result = parse(tokenize(code));
      if (result && typeof result === 'object') return result;   // print / clear
      return {};                                                  // like a .py file: a bare value prints nothing
    } catch (e) {
      if (e instanceof PyError) return { error: `${e.type}: ${e.message}` };
      return { error: 'SyntaxError: invalid syntax' };
    }
  }

  // --- Output under the hero text ---
  // Security: visitor text is only ever set with textContent, never innerHTML, so typed HTML/JS is shown as plain text.
  function printToHero(text) {
    const line = document.createElement('p');
    line.className = 'lead printed';
    line.textContent = text.length > MAX_LEN ? text.slice(0, MAX_LEN) + '…' : text;
    if (!line.textContent) line.innerHTML = '&nbsp;';
    out.appendChild(line);
    while (out.children.length > MAX_LINES) out.firstElementChild.remove();
  }

  // --- Console UI ---
  const log = document.createElement('div');
  log.className = 'repl-log';
  const row = document.createElement('label');
  row.className = 'repl-row';
  const input = document.createElement('input');
  input.className = 'repl-input';
  input.type = 'text';
  input.spellcheck = false;
  input.autocomplete = 'off';
  input.setAttribute('autocapitalize', 'off');
  input.maxLength = MAX_INPUT;
  row.appendChild(input);

  function addLog(text, cls) {
    const div = document.createElement('div');
    div.className = cls;
    div.textContent = text;
    log.appendChild(div);
    while (log.children.length > 8) log.firstElementChild.remove();
  }

  function setLabels() {
    input.placeholder = ui().placeholder;
    input.setAttribute('aria-label', ui().label);
  }

  const history = [];
  let hIndex = 0;

  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      hIndex = Math.max(0, hIndex - 1);
      input.value = history[hIndex];
      return;
    }
    if (e.key === 'ArrowDown' && history.length) {
      e.preventDefault();
      hIndex = Math.min(history.length, hIndex + 1);
      input.value = history[hIndex] || '';
      return;
    }
    if (e.key !== 'Enter') return;
    const src = input.value;
    input.value = '';
    if (src.trim()) {
      history.push(src);
      if (history.length > MAX_HISTORY) history.shift();
      hIndex = history.length;
    }
    addLog(src, 'repl-cmd');
    const r = run(src);
    if (!r) return;
    if (r.clear) { log.innerHTML = ''; out.innerHTML = ''; return; }
    if ('print' in r) printToHero(r.print);
    if (r.error) addLog(r.error, 'repl-error');
  });

  // Clicking anywhere in the console focuses the input
  terminal.addEventListener('click', e => { if (e.target !== input) input.focus({ preventScroll: true }); });

  function start() {
    if (terminal.contains(row)) return;
    typed.classList.remove('caret');         // the blinking block moves to the input line
    const pre = typed.closest('pre');
    pre.appendChild(log);
    pre.appendChild(row);
    terminal.classList.add('interactive');
    setLabels();
  }
  document.addEventListener('console-ready', start);
  if (typeof typingDone !== 'undefined' && typingDone) start();   // intro already finished (reduced motion)
  // Language switch changes the placeholder too
  new MutationObserver(setLabels).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

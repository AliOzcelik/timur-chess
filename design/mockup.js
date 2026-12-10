/* Static board renderer for the redesign proposal. */
(function () {
  const ROLES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const ranks = [8, 7, 6, 5, 4, 3, 2, 1];

  function sqOf(file, rank) {
    return { file, rank };
  }

  function render(el) {
    const fen = el.dataset.fen;
    if (!fen) return;
    const orient = el.dataset.orient || 'white';
    const showCoords = el.dataset.coords !== 'false';
    const last = el.dataset.last || '';
    const lastSquares = last ? [last.slice(0, 2), last.slice(2, 4)] : [];
    const arrows = (el.dataset.arrows || '').split(',').map((s) => s.trim()).filter(Boolean);
    const pieces = fen.split(' ')[0].split('/');
    el.classList.add('cg-wrap');
    el.innerHTML = '';

    const boardPieces = [];
    pieces.forEach((row, ri) => {
      let fileIdx = 0;
      for (const ch of row) {
        if (/[1-8]/.test(ch)) { fileIdx += Number(ch); continue; }
        const color = ch === ch.toUpperCase() ? 'white' : 'black';
        const role = ROLES[ch.toLowerCase()];
        boardPieces.push({ color, role, file: files[fileIdx], rank: ranks[ri] });
        fileIdx += 1;
      }
    });

    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const file = orient === 'white' ? files[col] : files[7 - col];
        const rank = orient === 'white' ? ranks[row] : ranks[7 - row];
        const fi = files.indexOf(file);
        const sq = document.createElement('div');
        sq.className = 'sq ' + ((fi + rank) % 2 === 1 ? 'dark' : 'light');
        sq.style.left = col * 12.5 + '%';
        sq.style.top = row * 12.5 + '%';
        sq.dataset.square = file + rank;
        if (lastSquares.includes(file + rank)) {
          const hl = document.createElement('span');
          hl.className = 'hl';
          sq.appendChild(hl);
        }
        if (showCoords) {
          if (col === 0) {
            const r = document.createElement('span');
            r.className = 'coord rank';
            r.textContent = rank;
            sq.appendChild(r);
          }
          if (row === 7) {
            const f = document.createElement('span');
            f.className = 'coord file';
            f.textContent = file;
            sq.appendChild(f);
          }
        }
        el.appendChild(sq);
      }
    }

    for (const p of boardPieces) {
      const col = orient === 'white' ? files.indexOf(p.file) : 7 - files.indexOf(p.file);
      const row = orient === 'white' ? ranks.indexOf(p.rank) : 7 - ranks.indexOf(p.rank);
      const piece = document.createElement('piece');
      piece.className = p.color + ' ' + p.role;
      piece.style.left = col * 12.5 + '%';
      piece.style.top = row * 12.5 + '%';
      el.appendChild(piece);
    }

    if (arrows.length) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'arrows');
      svg.setAttribute('viewBox', '0 0 100 100');
      svg.setAttribute('preserveAspectRatio', 'none');
      const colors = ['#8fae86', '#c4a35d', '#7f93a8'];
      let defs = '<defs>';
      arrows.forEach((a, i) => {
        defs += `<marker id="ah-${i}-${Math.random().toString(36).slice(2, 7)}" markerWidth="4.4" markerHeight="4.4" refX="3.4" refY="2.2" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L4.4,2.2 L0,4.4 z" fill="${colors[i % colors.length]}"/></marker>`;
      });
      defs += '</defs>';
      svg.innerHTML = defs;
      arrows.forEach((a, i) => {
        const from = { f: a.slice(0, 1), r: Number(a.slice(1, 2)) };
        const to = { f: a.slice(2, 3), r: Number(a.slice(3, 4)) };
        const cx = (s) => {
          const fi = orient === 'white' ? files.indexOf(s.f) : 7 - files.indexOf(s.f);
          return fi * 12.5 + 6.25;
        };
        const cy = (s) => {
          const ri = orient === 'white' ? ranks.indexOf(s.r) : 7 - ranks.indexOf(s.r);
          return ri * 12.5 + 6.25;
        };
        const x1 = cx(from), y1 = cy(from), x2 = cx(to), y2 = cy(to);
        const dx = x2 - x1, dy = y2 - y1;
        const len = Math.hypot(dx, dy) || 1;
        const shortX = x2 - (dx / len) * 3.2;
        const shortY = y2 - (dy / len) * 3.2;
        const id = svg.querySelector('marker').id;
        // Give this arrow its own marker id.
        const marker = svg.querySelectorAll('marker')[i];
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1); line.setAttribute('y1', y1);
        line.setAttribute('x2', shortX); line.setAttribute('y2', shortY);
        line.setAttribute('stroke', colors[i % colors.length]);
        line.setAttribute('stroke-width', '1.75');
        line.setAttribute('stroke-linecap', 'round');
        line.setAttribute('opacity', '0.82');
        line.setAttribute('marker-end', 'url(#' + marker.id + ')');
        svg.appendChild(line);
      });
      el.appendChild(svg);
    }
  }

  const ACCENTS = ['brass', 'ember', 'amethyst', 'cobalt'];
  const BOARDS = ['walnut', 'slate', 'moss', 'rosewood'];
  const screens = Array.from(document.querySelectorAll('.screen'));
  const state = { accent: 'brass', board: 'walnut', theme: 'dark' };

  function selectedAccentName() {
    return state.accent.charAt(0).toUpperCase() + state.accent.slice(1);
  }

  function syncUrl() {
    if (location.protocol === 'file:') return;
    const url = new URL(location.href);
    if (state.theme !== 'dark') url.searchParams.set('theme', state.theme); else url.searchParams.delete('theme');
    if (state.accent !== 'brass') url.searchParams.set('accent', state.accent); else url.searchParams.delete('accent');
    if (state.board !== 'walnut') url.searchParams.set('board', state.board); else url.searchParams.delete('board');
    history.replaceState(null, '', url);
  }

  function applyAccent(name, sync) {
    if (!ACCENTS.includes(name)) return;
    state.accent = name;
    screens.forEach((el) => {
      ACCENTS.forEach((a) => el.classList.remove('accent-' + a));
      if (name !== 'brass') el.classList.add('accent-' + name);
    });
    document.querySelectorAll('[data-accent-swatch]').forEach((el) => {
      el.classList.toggle('on', el.getAttribute('data-accent-swatch') === name);
    });
    const label = document.querySelector('[data-accent-name]');
    if (label) label.textContent = selectedAccentName();
    if (sync) syncUrl();
  }

  function applyBoard(name, sync) {
    if (!BOARDS.includes(name)) return;
    state.board = name;
    screens.forEach((el) => {
      BOARDS.forEach((b) => el.classList.remove('board-' + b));
      if (name !== 'walnut') el.classList.add('board-' + name);
    });
    document.querySelectorAll('[data-board-swatch]').forEach((el) => {
      el.classList.toggle('on', el.getAttribute('data-board-swatch') === name);
    });
    if (sync) syncUrl();
  }

  function applyTheme(mode, sync) {
    if (!['dark', 'light', 'system'].includes(mode)) return;
    state.theme = mode;
    const light = mode === 'light' || (mode === 'system' && window.matchMedia('(prefers-color-scheme: light)').matches);
    screens.forEach((el) => {
      el.classList.toggle('theme-dark', !light);
      el.classList.toggle('theme-light', light);
    });
    document.querySelectorAll('[data-theme-mode]').forEach((el) => {
      el.classList.toggle('on', el.getAttribute('data-theme-mode') === mode);
    });
    if (sync) syncUrl();
  }

  function showScreen() {
    const wanted = (location.hash || '').replace('#', '') || 'analysis';
    const found = document.getElementById(wanted) ? wanted : (screens[0] && screens[0].id) || '';
    screens.forEach((s) => s.classList.toggle('active', s.id === found));
  }

  function addPreviewBadge() {
    if (location.protocol === 'file:' || !location.pathname.includes('/design/')) return;
    const link = document.createElement('a');
    link.className = 'preview-badge';
    link.href = '/';
    link.innerHTML = '<span class="preview-dot"></span><span><b>Design preview</b><span class="preview-sep">·</span>open the working app</span><span class="preview-arrow">↗</span>';
    document.body.appendChild(link);
  }

  function boot() {
    const params = new URLSearchParams(location.search);
    applyTheme(params.get('theme') === 'light' ? 'light' : params.get('theme') === 'system' ? 'system' : 'dark', false);
    applyAccent(ACCENTS.includes(params.get('accent')) ? params.get('accent') : 'brass', false);
    applyBoard(BOARDS.includes(params.get('board')) ? params.get('board') : 'walnut', false);

    document.querySelectorAll('.board[data-fen]').forEach(render);
    showScreen();
    addPreviewBadge();

    document.querySelectorAll('[data-accent-swatch]').forEach((el) => {
      el.addEventListener('click', () => applyAccent(el.getAttribute('data-accent-swatch'), true));
    });
    document.querySelectorAll('[data-board-swatch]').forEach((el) => {
      el.addEventListener('click', () => applyBoard(el.getAttribute('data-board-swatch'), true));
    });
    document.querySelectorAll('[data-theme-mode]').forEach((el) => {
      const choose = () => applyTheme(el.getAttribute('data-theme-mode'), true);
      el.addEventListener('click', choose);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(); }
      });
    });

    window.addEventListener('hashchange', showScreen);
    window.matchMedia('(prefers-color-scheme: light)').addEventListener?.('change', () => {
      if (state.theme === 'system') applyTheme('system', false);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

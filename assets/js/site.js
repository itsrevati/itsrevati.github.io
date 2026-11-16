/* ==========================================================
   Revati's site: the moving parts
   1. doodles that drift with the mouse   (any element with data-depth)
   2. the pink flashlight                 (homepage: #page[data-flashlight])
   3. the sun whose eyes follow you       (#sun .pupil)
   4. the cryptic clue box                (#clue → #solved)
   Plain JavaScript, no libraries.
   ========================================================== */
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. drifting doodles ---------- */
  const drifters = Array.from(document.querySelectorAll('[data-depth]'));
  const page = document.getElementById('page') || document.querySelector('.page');
  const drift = page && page.dataset.drift ? parseFloat(page.dataset.drift) : 20;

  function setDrift(nx, ny) {
    for (const el of drifters) {
      const d = parseFloat(el.dataset.depth) || 0;
      const r = parseFloat(el.dataset.rot) || 0;
      el.style.transform = `translate(${(nx * d * drift).toFixed(1)}px, ${(ny * d * drift).toFixed(1)}px) rotate(${r}deg)`;
    }
  }

  /* ---------- 2. flashlight ---------- */
  const lightOn = page && page.hasAttribute('data-flashlight');
  const beam = page && page.dataset.beam ? parseFloat(page.dataset.beam) : 140;
  const reveal = document.getElementById('reveal');
  const torch = document.getElementById('torch');
  const glow = document.getElementById('glow');

  function showLight(x, y) {
    if (!lightOn || !reveal) return;
    const bx = x - beam * 0.45, by = y - beam * 0.45;   // the beam shines up-left of the torch
    const g = `radial-gradient(circle ${beam}px at ${bx}px ${by}px, #000 40%, transparent 100%)`;
    reveal.hidden = false; torch.hidden = false;
    reveal.style.webkitMaskImage = g; reveal.style.maskImage = g;
    torch.style.transform = `translate(${x - 18}px, ${y - 18}px)`;
    if (glow) glow.style.background = `radial-gradient(circle ${Math.round(beam * 1.4)}px at ${bx}px ${by}px, rgba(255,210,80,0.28), rgba(255,210,80,0) 70%)`;
    page.classList.add('nocursor');
  }
  function hideLight() {
    if (!reveal) return;
    reveal.hidden = true; torch.hidden = true;
    if (glow) glow.style.background = '';
    page.classList.remove('nocursor');
  }

  /* ---------- 3. sun's eyes ---------- */
  const sun = document.getElementById('sun');
  const pupils = sun ? Array.from(sun.querySelectorAll('.pupil')) : [];
  function lookAt(clientX, clientY) {
    if (!sun) return;
    const r = sun.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = clientX - cx, dy = clientY - cy, d = Math.hypot(dx, dy) || 1;
    const m = Math.min(3.2, d / 40);
    for (const p of pupils) {
      p.setAttribute('cx', (parseFloat(p.dataset.cx) + (dx / d) * m).toFixed(2));
      p.setAttribute('cy', (parseFloat(p.dataset.cy) + (dy / d) * m).toFixed(2));
    }
  }

  /* ---------- wire up pointer events ---------- */
  if (page) {
    page.addEventListener('pointermove', (e) => {
      const r = page.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (!reduceMotion) {
        const nx = Math.max(-1, Math.min(1, (x / r.width - 0.5) * 2));
        const ny = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.5) * 2));
        setDrift(nx, ny);
      }
      showLight(x, y);
      lookAt(e.clientX, e.clientY);
    });
    page.addEventListener('pointerleave', () => { hideLight(); setDrift(0, 0); });
  }

  /* ---------- 4. the clue ---------- */
  const clue = document.getElementById('clue');
  const solved = document.getElementById('solved');
  if (clue && solved) {
    clue.addEventListener('input', () => {
      const answer = clue.value.toUpperCase().replace(/[^A-Z]/g, '');
      solved.hidden = answer !== 'YOUREHIRED';
    });
  }
})();

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setupBar(bar) {
  const buttons = Array.from(bar.querySelectorAll('button'));
  const icons = buttons.map(button => button.querySelector('svg'));
  const marker = bar.querySelector('i');
  const mode = bar.dataset.mode;
  const spotlight = mode === 'spotlight';
  const floating = mode === 'float';
  const spacing = 79.8 / buttons.length;
  let active = buttons.findIndex(button => button.getAttribute('aria-pressed') === 'true');
  let position = active;
  let wave = 0;
  let weights = buttons.map((_, i) => Number(i === active));
  let frame;

  // Keep the tap targets fixed. Only the marker and SVGs move.
  marker.style.left = '0';
  marker.style.pointerEvents = 'none';
  marker.style.willChange = 'transform';
  buttons.forEach(button => {
    button.style.touchAction = 'manipulation';
    button.style.webkitTapHighlightColor = 'transparent';
    button.style.background = 'transparent';
  });

  function draw() {
    const x = 1.4 + (position + 0.5) * spacing;
    const lift = floating ? 3 + 2.4 * wave : 0;
    const stretch = mode === 'stretch' ? 0.8 * wave : 0;
    marker.style.transform =
      `translate3d(calc(${x}cqw - 50%), ${-lift}cqw, 0) scaleX(${1 + stretch})`;

    icons.forEach((icon, i) => {
      const offset = weights[i] * (spotlight ? 0.8 : lift);
      icon.style.transform = `translateY(${-offset}cqw) scale(${1 + 0.1 * weights[i]})`;
      if (spotlight) return;
      const distance = Math.abs(i - position) * spacing;
      const coverage = (7 + 5 * stretch - distance) / 4;
      const dark = 100 * Math.max(0, Math.min(1, coverage));
      icon.style.color = `color-mix(in srgb, #071a2b ${dark}%, #f4f3f1)`;
    });
  }

  function select(index) {
    if (active === index) return;
    cancelAnimationFrame(frame);
    buttons[active].setAttribute('aria-pressed', 'false');
    active = index;
    buttons[index].setAttribute('aria-pressed', 'true');

    // Retarget from the last painted frame, including lift and stretch.
    const from = position;
    const startWave = wave;
    const previous = weights;
    const duration = 420 + 55 * Math.abs(index - from);
    let elapsed = 0;
    let last = performance.now();

    function tick(now) {
      // Limit jumps after a slow frame on mobile.
      elapsed += Math.max(0, Math.min(34, now - last));
      last = now;
      const t = reducedMotion.matches ? 1 : Math.min(1, elapsed / duration);
      const p = t * t * (3 - 2 * t);
      position = from + (index - from) * p;
      wave = startWave * (1 - p) + (1 - startWave) * 4 * p * (1 - p);
      weights = previous.map((value, i) => value * (1 - p) + Number(i === index) * p);
      draw();
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    tick(last);
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => select(index)));
  draw();
}

document.querySelectorAll('nav').forEach(setupBar);

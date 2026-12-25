const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setupBar(bar) {
  const buttons = Array.from(bar.querySelectorAll('button'));
  const marker = bar.querySelector('i');
  const mode = bar.dataset.mode;
  const spotlight = mode === 'spotlight';
  let active = buttons.findIndex(button => button.getAttribute('aria-pressed') === 'true');
  let position = active;
  let frame;

  function draw(wave) {
    // Match the horizontal padding and inner width of the navigation bar.
    const spacing = 79.8 / buttons.length;
    const lift = mode === 'float' ? 3 + 2.4 * wave : 0;
    const stretch = mode === 'stretch' ? 0.8 * wave : 0;
    marker.style.left = (1.4 + (position + 0.5) * spacing) + 'cqw';
    marker.style.transform = `translate(-50%, ${-lift}cqw) scaleX(${1 + stretch})`;

    buttons.forEach((button, index) => {
      const distance = Math.abs(index - position);
      const emphasis = Math.max(0, 1 - distance);
      const offset = emphasis * (spotlight ? 0.8 : lift);
      const scale = 1 + 0.1 * emphasis;
      button.style.transform = `translateY(${-offset}cqw) scale(${scale})`;
      // Darken the icon only while a light marker passes underneath it.
      const coverage = (7 + 5 * stretch - spacing * distance) / 4;
      const dark = 100 * Math.max(0, Math.min(1, coverage));
      button.style.color = spotlight ? 'white' : `color-mix(in srgb, #071a2b ${dark}%, #f4f3f1)`;
    });
  }

  function select(index) {
    if (active === index) return;
    cancelAnimationFrame(frame);
    buttons[active].setAttribute('aria-pressed', 'false');
    active = index;
    buttons[index].setAttribute('aria-pressed', 'true');
    const start = performance.now();
    const from = position;

    function tick(now) {
      const t = reducedMotion.matches ? 1 : Math.max(0, Math.min(1, (now - start) / 510));
      const progress = t * t * (3 - 2 * t);
      position = from + (index - from) * progress;
      draw(Math.sin(Math.PI * t));
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    tick(start);
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => select(index)));
  draw(0);
}

document.querySelectorAll('nav').forEach(setupBar);

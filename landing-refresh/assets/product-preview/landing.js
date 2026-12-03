(() => {
  const steps = document.querySelector('.iv-steps');
  if (steps) {
    const buttons = [...steps.querySelectorAll('button[aria-controls]')];
    const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
    const progress = document.querySelector('.iv-progress');
    let selected = 0;
    if (buttons.length && panels.every(Boolean)) {
      const select = (next, animate = true) => {
        if (animate && next === selected) return;
        const direction = next < selected ? '-7px' : '7px';
        for (let i = 0; i < buttons.length; i++) {
          const active = i === next;
          buttons[i].setAttribute('aria-pressed', String(active));
          panels[i].hidden = !active;
          panels[i].classList.remove('iv-active');
          if (active && animate) {
            panels[i].style.setProperty('--iv-direction', direction);
            panels[i].classList.add('iv-active');
          }
        }
        progress?.style.setProperty('--iv-step', String((next + 1) / buttons.length));
        steps.style.setProperty('--iv-selected', String(next));
        steps.style.setProperty('--iv-column', String(next % 2));
        steps.style.setProperty('--iv-row', String(Math.floor(next / 2)));
        selected = next;
      };
      buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
      select(0, false);
      steps.hidden = false;
    }
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add(entry.target.matches('.iv-visual') ? 'iv-unfold' : 'iv-revealed');
        observer.unobserve(entry.target);
      }
    }, {threshold:.15});
    document.querySelectorAll('.iv-visual,[data-iv-reveal]').forEach(el => observer.observe(el));
  }
})();

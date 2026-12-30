// @ts-check
'use strict';
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const hero = document.querySelector('.hero');
const figure = document.querySelector('figure');

if (hero instanceof HTMLElement && figure) {
  hero.addEventListener('pointermove', event => {
    if (!motion.matches || event.pointerType !== 'mouse') return;
    const box = hero.getBoundingClientRect();
    figure.style.setProperty('--yaw', (event.clientX/box.width-.5)*11+'deg');
    figure.style.setProperty('--pitch', (.5-(event.clientY-box.top)/box.height)*8+'deg');
  });
  hero.addEventListener('pointerleave', () => {
    figure.style.removeProperty('--yaw');
    figure.style.removeProperty('--pitch');
  });
}

if ('IntersectionObserver' in window && motion.matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const item of entries) {
      if (!item.isIntersecting) continue;
      item.target.classList.add('revealed');
      reveal.unobserve(item.target);
    }
  }, {rootMargin:'0px 0px -4%'});
  document.querySelectorAll('h2,.job,.lead,dt,dd,.mail').forEach(el=>reveal.observe(el));
}

const statusLine = document.querySelector('[role=status]');
if (statusLine && navigator.clipboard) {
  document.querySelectorAll('button[data-email]').forEach(button => {
    if (!(button instanceof HTMLButtonElement)) return;
    button.hidden = false;
    button.addEventListener('click', async () => {
      const email = button.dataset.email;
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        statusLine.textContent = email+' copied';
      } catch {
        statusLine.textContent = 'Select the email address and copy it manually.';
      }
    });
  });
}

// Keep the selected project in view when the previous panel collapses.
document.querySelectorAll('.gallery details').forEach(panel => {
  panel.addEventListener('toggle', () => {
    if (!panel.hasAttribute('open') || !panel.contains(document.activeElement)) return;
    if (panel.getBoundingClientRect().top < 0) {
      panel.scrollIntoView({block:'start',behavior:motion.matches?'smooth':'instant'});
    }
  });
});

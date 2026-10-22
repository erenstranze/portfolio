const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation?.classList.toggle('is-open', open);
});

navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}));

const note = document.querySelector('.interest-note');
const interests = [...document.querySelectorAll('.interest')];
interests.forEach((button) => {
  button.addEventListener('click', () => {
    interests.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    if (note) note.innerHTML = `<span class="note-mark">↳</span><span>${button.dataset.note}</span>`;
  });
});

const repMessages = ['Başlamak da bir tekrar.', 'Düzen, küçük seçimlerde kurulur.', 'Biraz daha sabır.', 'Dört tekrar. Yarın yeniden.'];
let rep = 1;
const repButton = document.querySelector('.rep-button');
repButton?.addEventListener('click', () => {
  rep = rep === 4 ? 1 : rep + 1;
  const number = document.querySelector('.rep-number');
  const message = document.querySelector('.rep-message');
  const track = document.querySelector('.rep-track');
  if (number) number.textContent = String(rep).padStart(2, '0');
  if (message) message.textContent = repMessages[rep - 1];
  if (track) [...track.children].forEach((segment, index) => segment.classList.toggle('done', index < rep));
  const counter = document.querySelector('.console-top span:last-child');
  if (counter) counter.textContent = `${String(rep).padStart(2, '0')} / 04`;
});

const toolDetail = document.querySelector('.tool-detail');
const toolRows = [...document.querySelectorAll('.tool-row')];
toolRows.forEach((row) => {
  const show = () => {
    toolRows.forEach((item) => item.classList.remove('active'));
    row.classList.add('active');
    if (toolDetail) toolDetail.innerHTML = `<span>↳</span> ${row.dataset.detail}`;
  };
  row.addEventListener('mouseenter', show);
  row.addEventListener('focus', show);
  row.addEventListener('click', show);
});

// Keep pointer motion subtle and opt out on touch or reduced-motion devices.
const orbit = document.querySelector('.orbit-art');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (orbit && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('pointermove', (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 8;
    const y = (event.clientY / window.innerHeight - 0.5) * 8;
    orbit.style.transform = `translate(${x}px, ${y}px)`;
  }, { passive: true });
}

const revealTargets = document.querySelectorAll('.intro-body, .training-title-wrap, .set-console, .studio-art, .studio-text, .scatter, .code-heading, .tool-row, .work-intro, .work-line');
if ('IntersectionObserver' in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((target) => {
    target.classList.add('reveal');
    observer.observe(target);
  });
}

// Le slide scorrono come una pagina normale. Qui ci sono solo frecce, tastiera e contatore.
const slides = [...document.querySelectorAll('.slide')];
const counter = document.querySelector('#counter');
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;

function showPosition(index) {
  current = index;
  counter.textContent = `${index + 1} / ${slides.length}`;
  previous.disabled = index === 0;
  next.disabled = index === slides.length - 1;
}

function goTo(index) {
  const target = Math.max(0, Math.min(slides.length - 1, index));
  slides[target].scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
  showPosition(target);
}

const KEYS = {
  ArrowRight: () => current + 1,
  PageDown: () => current + 1,
  ArrowLeft: () => current - 1,
  PageUp: () => current - 1,
  Home: () => 0,
  End: () => slides.length - 1,
};

previous.addEventListener('click', () => goTo(current - 1));
next.addEventListener('click', () => goTo(current + 1));
addEventListener('keydown', (event) => {
  if (!KEYS[event.key] || event.ctrlKey || event.metaKey || event.altKey) return;
  event.preventDefault();
  goTo(KEYS[event.key]());
});

// La slide attuale è quella che attraversa il centro dello schermo.
const watcher = new IntersectionObserver(
  (entries) => {
    const entry = entries.find(({ isIntersecting }) => isIntersecting);
    if (entry) showPosition(slides.indexOf(entry.target));
  },
  { rootMargin: '-50% 0px -50% 0px' },
);
slides.forEach((slide) => watcher.observe(slide));
showPosition(0);

const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 65) {
    nav.classList.add('sticky');
  } else {
    nav.classList.remove('sticky');
  }
});


function fillFromIndex() {
  const params = new URLSearchParams(window.location.search);
  const title = params.get('title') || '';
  const category = params.get('category') || '';
  const date = params.get('date') || '';

  const headerTitle = document.querySelector('header h1');
  if (headerTitle && title) headerTitle.textContent = title;

  const articleData = document.querySelector('header .article-data');
  if (articleData) {
      articleData.innerHTML = `<p>${category}</p><p>&#8226;</p><p>${date}</p>`;
  }
}

fillFromIndex();


const marquee = document.querySelector('.marquee');
const marqueeInner = document.getElementById('marqueeInner');
const text = 'End of reel • Fin •';

function createItem() {
  const p = document.createElement('p');
  p.textContent = text;
  p.setAttribute('aria-hidden', 'true');
  return p;
}

const SPEED = 50;
const track = document.createElement('div');
track.className = 'marquee__track';
track.style.display = 'inline-flex';

function ensureTrackWidth(localTrack) {
  const containerWidth = marquee.clientWidth;
  const required = Math.max(0, containerWidth * 1.1);
  while (localTrack.scrollWidth < required) {
    for (let i = 0; i < 6; i++) localTrack.appendChild(createItem());
    if (containerWidth === 0) break;
  }
}

function buildMarquee() {
  marqueeInner.innerHTML = '';
  track.innerHTML = '';
  for (let i = 0; i < 10; i++) track.appendChild(createItem());
  marqueeInner.appendChild(track);
  ensureTrackWidth(track);
  const clone = track.cloneNode(true);
  marqueeInner.appendChild(clone);

  const distance = track.scrollWidth;
  marqueeInner.style.width = `${distance * 2}px`;

  const duration = Math.max(8, distance / SPEED);

  marqueeInner.style.animation = 'none';
  void marqueeInner.offsetWidth;
  marqueeInner.style.animation = `marquee ${duration}s linear infinite`;
}

function debounce(fn, wait = 120) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

window.addEventListener('resize', debounce(buildMarquee, 150));
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => buildMarquee());
} else {
  window.addEventListener('load', buildMarquee);
}

buildMarquee();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      marqueeInner.style.animationPlayState = 'running';
    } else {
      marqueeInner.style.animationPlayState = 'paused';
    }
  });
}, { threshold: 0 });

observer.observe(marquee);
const marquee = document.querySelector('.marquee');
const marqueeInner = document.getElementById('marqueeInner');
const text = 'Independent thoughts on movies, TV shows and visual culture - one deep cut at a time.';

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

const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 65) {
    nav.classList.add('sticky');
  } else {
    nav.classList.remove('sticky');
  }
});

window.addEventListener('load', () => {
  const loaderWrapper = document.querySelector('.loader-wrapper');
  loaderWrapper.classList.add('hidden');
  loaderWrapper.addEventListener('transitionend', () => {
    loaderWrapper.remove();
  });
});


function attachArticleClicks() {
  const articles = document.querySelectorAll('.article-list');
  if (!articles) return;
  articles.forEach(article => {
    article.style.cursor = 'pointer';
    article.addEventListener('click', () => {
      const titleEl = article.querySelector('.content > p') || article.querySelector('p');
      const title = titleEl ? titleEl.textContent.trim() : '';
      const desc = article.querySelector('.desc-content');
      let category = '';
      let date = '';
      if (desc) {
        const parts = desc.querySelectorAll('p');
        if (parts.length >= 1) category = parts[0].textContent.trim();
        if (parts.length >= 3) date = parts[2].textContent.trim();
      }
      const params = new URLSearchParams({ title, category, date });
      window.location.href = `./about.html?${params.toString()}`;
    });
  });
}

attachArticleClicks();

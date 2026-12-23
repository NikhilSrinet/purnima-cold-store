const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

const hero = document.querySelector('.hero');
if (hero) {
  try {
    const visits = (Number(localStorage.getItem('userVisitCount')) || 0) + 1;
    localStorage.setItem('userVisitCount', visits);
    const counter = document.createElement('small');
    counter.textContent = 'Your visits: ' + visits;
    document.querySelector('footer .grid > div').append(counter);
  } catch {
    // Storage may be disabled in private browsing.
  }

  const scene = hero.querySelector('.scene');
  const title = hero.querySelector('h1');
  const description = hero.querySelector('p');
  const slides = [
    [scene.getAttribute('src'), title.innerHTML, description.textContent],
    ['img/service6.jpg', 'Storage for<br><em>Every Season.</em>', 'Choose from frozen, chilled and ambient zones to match the needs of your products.'],
    ['img/feature1.jpg', 'Expert Care<br><em>Day &amp; Night.</em>', 'Our team monitors storage conditions around the clock and answers your questions 24/7.']
  ];
  let current = 0;
  hero.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => {
      current = (current + (index ? 1 : -1) + slides.length) % slides.length;
      const [src, heading, text] = slides[current];
      scene.src = src;
      title.innerHTML = heading;
      description.textContent = text;
      hero.querySelector('strong').textContent = '0' + (current + 1);
      hero.style.setProperty('--progress', (current + 1) / slides.length * 100 + '%');
    });
  });
}

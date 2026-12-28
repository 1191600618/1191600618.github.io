const menu = document.querySelector('.nav');
const links = Array.from(menu.querySelectorAll('a'));
const sections = links.map(link => document.querySelector(link.hash));
const masthead = document.querySelector('.masthead');
let activeLink;

function updateNavigation() {
  const threshold = masthead.offsetHeight + 32;
  const reachedBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let current = links[sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold)];
  if (reachedBottom) {
    // Several short sections may share the same final scroll position.
    current = links.find((link, index) =>
      link.hash === location.hash && sections[index].getBoundingClientRect().top >= masthead.offsetHeight
    ) ?? links.at(-1);
  }
  if (current === activeLink) return;
  activeLink?.removeAttribute('aria-current');
  activeLink = current;
  if (!current) return;
  current.setAttribute('aria-current', 'location');
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('hashchange', updateNavigation);
window.addEventListener('resize', updateNavigation);
new ResizeObserver(updateNavigation).observe(document.querySelector('main'));
updateNavigation();

const filters = document.querySelector('.filters');
const papers = document.querySelectorAll('.paper');
filters.hidden = false;
for (const button of filters.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    filters.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    const field = button.dataset.field;
    for (const paper of papers) {
      paper.hidden = field !== 'All' && paper.dataset.field !== field;
    }
  });
}

const viewer = document.getElementById('viewer');
if (typeof viewer.showModal === 'function') {
  const image = viewer.querySelector('img');
  const label = viewer.querySelector('strong');
  const original = viewer.querySelector('a');
  for (const link of document.querySelectorAll('.zoom')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const paper = link.closest('.paper');
      const chinese = document.documentElement.lang === 'zh-CN';
      label.textContent = link.querySelector('span[data-lang]:not([hidden])')?.textContent ?? (paper
        ? (chinese ? '论文插图' : 'Publication figure')
        : document.querySelector('#roadmap h2').innerText);
      image.src = link.href;
      image.alt = link.querySelector('img').alt || paper?.querySelector('h3').textContent || '';
      original.href = link.href;
      viewer.showModal();
    });
  }
  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

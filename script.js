const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('[data-nav]');
const navLinks = [...document.querySelectorAll('[data-nav] a')];

function closeMenu() {
  header?.classList.remove('menu-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = !header.classList.contains('menu-open');
  header.classList.toggle('menu-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navigation?.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('click', (event) => {
  if (header?.classList.contains('menu-open') && !header.contains(event.target)) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const linksBySection = new Map(navLinks.map((link) => [link.hash.slice(1), link]));
const observer = new IntersectionObserver((entries) => {
  const current = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!current) return;
  navLinks.forEach((link) => link.classList.remove('active'));
  linksBySection.get(current.target.id)?.classList.add('active');
}, { rootMargin: '-15% 0px -70% 0px', threshold: [0, .2, .6] });

document.querySelectorAll('.page-content section[id]').forEach((section) => observer.observe(section));
document.querySelector('[data-year]').textContent = new Date().getFullYear();

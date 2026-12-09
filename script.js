// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Sticky nav border
const nav = document.getElementById('nav');
addEventListener('scroll', () => nav && nav.classList.toggle('scrolled', scrollY > 8), { passive: true });

// Mobile menu
const menu = document.getElementById('menu');
const links = document.getElementById('links');
if (menu && links) {
  menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', e => {
    if (e.target.closest('a')) { links.classList.remove('open'); menu.setAttribute('aria-expanded', false); }
  });
}

// Reveal on scroll
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}

// Game catalog: search and show all
const grid = document.getElementById('grid');
if (grid) {
  const cards = [...grid.querySelectorAll('.game')];
  const q = document.getElementById('q');
  const count = document.getElementById('count');
  const empty = document.getElementById('empty');
  const showAllBtn = document.getElementById('showall');
  let showAll = false;

  function update() {
    const term = q.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(c => {
      const match = !term || c.dataset.name.includes(term);
      const hiddenByLimit = !term && !showAll && c.hasAttribute('data-more');
      const show = match && !hiddenByLimit;
      c.hidden = !show;
      if (match) visible++;
    });
    count.textContent = term ? `${visible} of ${cards.length} games` : `${cards.length} games`;
    empty.hidden = visible > 0;
    showAllBtn.parentElement.hidden = !!term || showAll;
  }
  q.addEventListener('input', update);
  showAllBtn.addEventListener('click', () => { showAll = true; update(); });
  update();
}

// Support form: opens the visitor's email app with the message filled in
const form = document.getElementById('supportForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value;
    const body = `Name: ${v('name')}\nEmail: ${v('email')}\nGame: ${v('game') || '-'}\n\n${v('message')}`;
    location.href = `mailto:alp@wery.co?subject=${encodeURIComponent(v('subject'))}&body=${encodeURIComponent(body)}`;
    document.getElementById('formNote').textContent = 'Your email app should open now. If it doesn’t, write to us at alp@wery.co.';
  });
}

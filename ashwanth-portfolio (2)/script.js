const menu = document.getElementById('menu'), nav = document.getElementById('nav');
const setMenu = o => { nav.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = e => { if (e.target.tagName === 'A') setMenu(false); };

// project viewer: the 3D model loads only when opened
document.querySelectorAll('.project').forEach(card => {
  const dialog = card.querySelector('dialog'), frame = dialog.querySelector('iframe');
  card.querySelector('.open').onclick = () => { frame.src = frame.dataset.src; dialog.showModal(); dialog.scrollTop = 0; document.body.style.overflow = 'hidden'; };
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  dialog.onclose = () => { frame.removeAttribute('src'); document.body.style.overflow = ''; };
});
// hide a photo that cannot load
document.querySelectorAll('.shot img, figure img').forEach(img => img.onerror = () => img.style.display = 'none');

const bar = document.getElementById('progress'), links = [...nav.querySelectorAll('a')];
const onScroll = () => {
  bar.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)})`;
  let current;
  links.forEach(a => { if (document.querySelector(a.hash).getBoundingClientRect().top < innerHeight / 3) current = a; });
  links.forEach(a => a.classList.toggle('active', a === current));
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// depth: soft background glows follow scroll and mouse
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement.style;
if (!calm) {
  addEventListener('scroll', () => root.setProperty('--s', scrollY + 'px'), { passive: true });
  addEventListener('pointermove', e => { root.setProperty('--mx', (e.clientX / innerWidth - .5) * 40 + 'px'); root.setProperty('--my', (e.clientY / innerHeight - .5) * 40 + 'px'); });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } }));
  document.querySelectorAll('section h2, section article, section .lead, section ul:not(article ul), .company, .actions').forEach(el => { if (!el.closest('dialog')) { el.classList.add('rise'); io.observe(el); } });
}

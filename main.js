const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('main-menu');
function setOpen(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
  menu.toggleAttribute('data-open', open);
}
toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
document.addEventListener('click', e => { if (!e.target.closest('.mast')) setOpen(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); } });
matchMedia('(min-width:781px)').addEventListener('change', () => setOpen(false));

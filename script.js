'use strict';
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) setMenu(false);
});
function highlight() {
  const section = sections.filter(s => s.getBoundingClientRect().top <= Math.min(innerHeight * 0.32, 320)).pop();
  for (const [i, link] of links.entries()) {
    if (sections[i] === section) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlight, {passive: true});
window.addEventListener('resize', highlight);
highlight();

const demo = document.querySelector('#demo');
const moves = [...demo.querySelectorAll('input')];
function showNextPlan() {
  const pending = moves.filter(move => !move.checked).map(move => move.value);
  demo.querySelector('output').value = pending.join(', ') || 'All moves complete';
}
demo.addEventListener('change', showNextPlan);
demo.querySelector('button').addEventListener('click', () => {
  for (const move of moves) move.checked = move.defaultChecked;
  showNextPlan();
});
showNextPlan();

for (const open of document.querySelectorAll('[data-modal]')) {
  const dialog = document.getElementById(open.dataset.modal);
  open.addEventListener('click', () => {
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

const email = document.querySelector('.email');
const statusText = document.querySelector('.copy-status');
let reset;
document.querySelector('.copy').addEventListener('click', async () => {
  clearTimeout(reset);
  try {
    await navigator.clipboard.writeText(email.href.slice(7));
    statusText.textContent = 'Copied';
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(email);
    statusText.textContent = 'Email selected. Use copy.';
  }
  reset = setTimeout(() => { statusText.textContent = ''; }, 3500);
});

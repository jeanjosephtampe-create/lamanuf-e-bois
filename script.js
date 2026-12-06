// Menu mobile
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// Diaporama d'accueil
const slides = document.querySelectorAll('.slides img');
let current = 0;
setInterval(() => {
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
}, 5000);

// Galerie : pour ajouter une photo, déposez-la dans images/galerie/ et ajoutez son nom ici.
const photos = [
  1, 2, 3, 4, 5, 7, 8, 9, 10, 13, 14, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
  31, 32, 34, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55,
  56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66
].map(n => `images/galerie/${n}.jpg`);

const gallery = document.getElementById('gallery');
const moreBtn = document.getElementById('more');
const PAGE = 12;
let shown = 0;

function showMore() {
  photos.slice(shown, shown + PAGE).forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.loading = 'lazy';
    img.alt = 'Réalisation de La Manufacture Échos Bois';
    img.dataset.index = shown + i;
    gallery.appendChild(img);
  });
  shown += PAGE;
  if (shown >= photos.length) moreBtn.style.display = 'none';
}
moreBtn.addEventListener('click', showMore);
showMore();

// Visionneuse
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
let list = photos, idx = 0;

function openLb(srcList, i) {
  list = srcList; idx = i;
  lbImg.src = list[idx];
  lb.hidden = false;
}
function move(step) {
  idx = (idx + step + list.length) % list.length;
  lbImg.src = list[idx];
}
gallery.addEventListener('click', e => {
  if (e.target.tagName === 'IMG') openLb(photos, +e.target.dataset.index);
});
const stripImgs = [...document.querySelectorAll('.strip img')];
stripImgs.forEach((img, i) => img.addEventListener('click', () => openLb(stripImgs.map(x => x.getAttribute('src')), i)));

lb.querySelector('.lb-close').onclick = () => (lb.hidden = true);
lb.querySelector('.lb-prev').onclick = () => move(-1);
lb.querySelector('.lb-next').onclick = () => move(1);
lb.addEventListener('click', e => { if (e.target === lb) lb.hidden = true; });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') lb.hidden = true;
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});

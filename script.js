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

// Galerie : pour ajouter une photo, déposez-la dans images/galerie/ et ajoutez une ligne ici
// (n = numéro du fichier, cat = catégorie, titre = légende affichée).
const photos = [
  { n: 1, cat: "Tables", titre: "Table basse, chêne rouge" },
  { n: 2, cat: "Tables", titre: "Table basse, chêne rouge" },
  { n: 3, cat: "Restaurations (Avant/Après)", titre: "" },
  { n: 4, cat: "Restaurations (Avant/Après)", titre: "" },
  { n: 5, cat: "Restaurations (Avant/Après)", titre: "" },
  { n: 7, cat: "Tables", titre: "Plateau en chêne, pieds épingles" },
  { n: 8, cat: "Restaurations (Avant/Après)", titre: "" },
  { n: 9, cat: "Etagères", titre: "Etagère en chêne massif, huilée" },
  { n: 10, cat: "Etagères", titre: "Etagères en chêne, fixations invisibles" },
  { n: 13, cat: "Etagères", titre: "Etagères chêne, teinte au brou de noix" },
  { n: 14, cat: "Restaurations (Avant/Après)", titre: "Console drapier, chêne" },
  { n: 16, cat: "Tables", titre: "Mange-debout, chêne verni" },
  { n: 17, cat: "Tables", titre: "Chevet, chêne et médium teinté dans la masse" },
  { n: 18, cat: "Tables", titre: "Chevet, chêne et médium teinté dans la masse" },
  { n: 19, cat: "Assises", titre: "Banc avec rangement, médium et chêne" },
  { n: 21, cat: "Portes & volets", titre: "" },
  { n: 22, cat: "Portes & volets", titre: "" },
  { n: 23, cat: "Portes & volets", titre: "" },
  { n: 24, cat: "Bibliothèques", titre: "Bibliothèque en chêne et médium teinté dans la masse" },
  { n: 25, cat: "Bibliothèques", titre: "" },
  { n: 26, cat: "Bibliothèques", titre: "" },
  { n: 27, cat: "Portes & volets", titre: "" },
  { n: 28, cat: "Luminaire", titre: "Luminaire, chêne massif" },
  { n: 29, cat: "Décorations", titre: "Colonne à bouteilles, chêne massif" },
  { n: 30, cat: "Luminaire", titre: "Luminaire, chêne massif" },
  { n: 31, cat: "Décorations", titre: "Jardinière" },
  { n: 32, cat: "Verrières", titre: "" },
  { n: 34, cat: "Verrières", titre: "Verrière en chêne huilée" },
  { n: 36, cat: "Verrières", titre: "" },
  { n: 37, cat: "Portes & volets", titre: "" },
  { n: 38, cat: "Bibliothèques", titre: "Bibliothèque, latté chêne" },
  { n: 39, cat: "Bibliothèques", titre: "Bibliothèque en chêne et médium teinté dans la masse" },
  { n: 40, cat: "Restaurations (Avant/Après)", titre: "Plateau de cheminée (avant restauration)" },
  { n: 41, cat: "Restaurations (Avant/Après)", titre: "Plateau de cheminée (après restauration)" },
  { n: 42, cat: "Assises", titre: "Tabourets de bar en chêne massif" },
  { n: 43, cat: "Décorations", titre: "Rack à légumes, peuplier huilé" },
  { n: 44, cat: "Décorations", titre: "Rack à légumes, peuplier huilé" },
  { n: 45, cat: "Meuble", titre: "Placard/penderie en médium" },
  { n: 46, cat: "Meuble", titre: "Placard/penderie, médium" },
  { n: 47, cat: "Meuble", titre: "Penderie, meuble de rangement, médium" },
  { n: 48, cat: "Meuble", titre: "Penderie, meuble de rangement, médium" },
  { n: 49, cat: "Meuble", titre: "Penderie, meuble de rangement, médium et chêne teinté" },
  { n: 50, cat: "Meuble", titre: "Agencement placard (avant la pose)" },
  { n: 51, cat: "Meuble", titre: "Agencement d'un placard, médium peint" },
  { n: 52, cat: "Meuble", titre: "Agencement d'un placard, médium peint" },
  { n: 53, cat: "Meuble", titre: "Placard et tablette en contreplaqué peuplier" },
  { n: 54, cat: "Meuble", titre: "Meuble de boutique, face vitrine" },
  { n: 55, cat: "Meuble", titre: "Meuble de boutique, face boutique" },
  { n: 56, cat: "Meuble", titre: "Meuble de boutique, CP Tébopin" },
  { n: 57, cat: "Tables", titre: "Table-bar en latté chêne, pied épingle" },
  { n: 58, cat: "Tables", titre: "Table-bar, latté chêne, pied épingle" },
  { n: 59, cat: "Restaurations (Avant/Après)", titre: "Buffet haut (avant restauration)" },
  { n: 60, cat: "Restaurations (Avant/Après)", titre: "Buffet bas, avant restauration" },
  { n: 61, cat: "Restaurations (Avant/Après)", titre: "Buffet après restauration" },
  { n: 62, cat: "Portes & volets", titre: "Volets intérieurs, chêne" },
  { n: 63, cat: "Portes & volets", titre: "Volets intérieurs, chêne" },
  { n: 64, cat: "Décorations", titre: "Claustra en hêtre" },
  { n: 65, cat: "Armoire", titre: "" },
  { n: 66, cat: "Etagères", titre: "" }
].map(p => ({ ...p, src: `images/galerie/${p.n}.jpg` }));

const gallery = document.getElementById('gallery');
const moreBtn = document.getElementById('more');
const filters = document.getElementById('filters');
const PAGE = 12;
let current_list = photos;
let shown = 0;

const cats = ['Toutes', ...new Set(photos.map(p => p.cat))];
cats.forEach((c, i) => {
  const b = document.createElement('button');
  b.textContent = c;
  if (i === 0) b.classList.add('active');
  b.addEventListener('click', () => {
    filters.querySelector('.active')?.classList.remove('active');
    b.classList.add('active');
    current_list = c === 'Toutes' ? photos : photos.filter(p => p.cat === c);
    gallery.innerHTML = '';
    shown = 0;
    showMore();
  });
  filters.appendChild(b);
});

function showMore() {
  current_list.slice(shown, shown + PAGE).forEach((p, i) => {
    const fig = document.createElement('figure');
    const img = document.createElement('img');
    img.src = p.src;
    img.loading = 'lazy';
    img.alt = p.titre || p.cat;
    img.dataset.index = shown + i;
    fig.appendChild(img);
    if (p.titre) {
      const cap = document.createElement('figcaption');
      cap.textContent = p.titre;
      fig.appendChild(cap);
    }
    gallery.appendChild(fig);
  });
  shown += PAGE;
  moreBtn.style.display = shown >= current_list.length ? 'none' : '';
}
moreBtn.addEventListener('click', showMore);
showMore();

// Visionneuse
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
const lbCap = lb.querySelector('.lb-caption');
let list = [], idx = 0;

function render() {
  lbImg.src = list[idx].src;
  lbImg.alt = list[idx].titre || '';
  lbCap.textContent = list[idx].titre || '';
}
function openLb(items, i) {
  list = items; idx = i;
  render();
  lb.hidden = false;
}
function move(step) {
  idx = (idx + step + list.length) % list.length;
  render();
}
gallery.addEventListener('click', e => {
  if (e.target.tagName === 'IMG') openLb(current_list, +e.target.dataset.index);
});
const stripImgs = [...document.querySelectorAll('.strip img')];
stripImgs.forEach((img, i) => img.addEventListener('click', () => openLb(stripImgs.map(x => ({ src: x.getAttribute('src'), titre: '' })), i)));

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

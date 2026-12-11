/* ============================================================
   books.js — renders featured book + filterable grid
   Used on: index.html (featured only) and books.html
   ============================================================ */

import { books } from '../data/books.js';
import { observeReveals } from './main.js';

const featuredHost = document.getElementById('featured-book');
const gridHost = document.getElementById('book-grid');
const filterHost = document.getElementById('book-filters');
const emptyHost = document.getElementById('book-empty');

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'novel', label: 'Novels' },
  { key: 'essays', label: 'Essays' },
  { key: 'stories', label: 'Short stories' },
];

/* ---------- markup helpers ---------- */
function coverMarkup(book) {
  return `
    <div class="cover cover--${book.cover}" role="img"
         aria-label="Cover of ${book.title} by Stable Night">
      <span class="cover-title">${book.title}</span>
      <span class="cover-author">Stable Night</span>
    </div>
  `;
}

function featuredMarkup(book) {
  if (!book) return '';
  return `
    <div class="featured-book-inner reveal">
      <div class="featured-cover">${coverMarkup(book)}</div>
      <div>
        <p class="eyebrow">Featured</p>
        <h2 class="featured-title">${book.title}</h2>
        <p class="featured-blurb">${book.blurb}</p>
        <dl class="book-facts">
          <div><dt>Published</dt><dd>${book.year}</dd></div>
          <div><dt>Genre</dt><dd>${book.genre}</dd></div>
          <div><dt>Publisher</dt><dd>${book.publisher}</dd></div>
          <div><dt>Pages</dt><dd>${book.pages}</dd></div>
        </dl>
        <p class="book-status" style="margin-top:1.1rem;">${book.status}</p>
      </div>
    </div>
  `;
}

function cardMarkup(book) {
  return `
    <article class="book-card reveal">
      ${coverMarkup(book)}
      <div class="book-meta">
        <h3 class="book-title">${book.title}</h3>
        <p class="book-sub">${book.genre} &middot; ${book.year}</p>
        <p class="book-blurb">${book.blurb}</p>
        <p class="book-status">${book.status}</p>
      </div>
    </article>
  `;
}

/* ---------- featured section ---------- */
const featured = books.find((b) => b.featured);
if (featuredHost) {
  featuredHost.innerHTML = featuredMarkup(featured);
  observeReveals(featuredHost);
}

/* ---------- grid + filter ---------- */
function renderGrid(filterKey = 'all') {
  if (!gridHost) return;
  const list =
    filterKey === 'all' ?
    books :
    books.filter((b) => b.tags.includes(filterKey));
  
  gridHost.innerHTML = list.length ?
    list.map(cardMarkup).join('') :
    '';
  
  if (emptyHost) emptyHost.hidden = list.length > 0;
  observeReveals(gridHost);
}

function renderFilters() {
  if (!filterHost) return;
  filterHost.innerHTML = FILTERS.map(
    (f, i) =>
    `<button type="button" class="chip ${i === 0 ? 'is-active' : ''}"
               data-filter="${f.key}">${f.label}</button>`
  ).join('');
  
  filterHost.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    filterHost.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
    btn.classList.add('is-active');
    renderGrid(btn.dataset.filter);
  });
}

if (gridHost && filterHost) {
  renderFilters();
  renderGrid('all');
}
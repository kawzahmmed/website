/* ============================================================
   books.js — renders featured book + filterable grid
   Used on: index.html (featured only) and books.html
   ============================================================ */

import { books } from '../data/books.js';
import { getDict } from '../data/i18n.js';
import { observeReveals } from './main.js';

const featuredHost = document.getElementById('featured-book');
const gridHost = document.getElementById('book-grid');
const filterHost = document.getElementById('book-filters');
const emptyHost = document.getElementById('book-empty');

const FILTER_KEYS = ['all', 'novel', 'essays', 'stories'];
let currentFilter = 'all';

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
  const b = getDict().booksPage;
  const genre = b.genres?.[book.genre] || book.genre;
  const status = b.statuses?.[book.status] || book.status;
  const blurb = b.blurbs?.[book.id] || book.blurb;

  return `
    <div class="featured-book-inner reveal">
      <div class="featured-cover">${coverMarkup(book)}</div>
      <div>
        <p class="eyebrow">${b.featured}</p>
        <h2 class="featured-title">${book.title}</h2>
        <p class="featured-blurb">${blurb}</p>
        <dl class="book-facts">
          <div><dt>${b.published}</dt><dd>${book.year}</dd></div>
          <div><dt>${b.genre}</dt><dd>${genre}</dd></div>
          <div><dt>${b.publisher}</dt><dd>${book.publisher}</dd></div>
          <div><dt>${b.pages}</dt><dd>${book.pages}</dd></div>
        </dl>
        <p class="book-status" style="margin-top:1.1rem;">${status}</p>
      </div>
    </div>
  `;
}

function cardMarkup(book) {
  const b = getDict().booksPage;
  const genre = b.genres?.[book.genre] || book.genre;
  const status = b.statuses?.[book.status] || book.status;
  const blurb = b.blurbs?.[book.id] || book.blurb;

  return `
    <article class="book-card reveal">
      ${coverMarkup(book)}
      <div class="book-meta">
        <h3 class="book-title">${book.title}</h3>
        <p class="book-sub">${genre} &middot; ${book.year}</p>
        <p class="book-blurb">${blurb}</p>
        <p class="book-status">${status}</p>
      </div>
    </article>
  `;
}

/* ---------- featured section ---------- */
const featured = books.find((b) => b.featured);

function renderFeatured() {
  if (!featuredHost) return;
  featuredHost.innerHTML = featuredMarkup(featured);
  observeReveals(featuredHost);
}

/* ---------- grid + filter ---------- */
function renderGrid(filterKey = currentFilter) {
  if (!gridHost) return;
  currentFilter = filterKey;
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
  const labels = getDict().booksPage.filters;
  filterHost.innerHTML = FILTER_KEYS.map(
    (key) =>
      `<button type="button" class="chip ${key === currentFilter ? 'is-active' : ''}"
                 data-filter="${key}">${labels[key] || key}</button>`
  ).join('');
}

if (filterHost) {
  filterHost.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    filterHost.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
    btn.classList.add('is-active');
    renderGrid(currentFilter);
  });
}

renderFeatured();
if (gridHost && filterHost) {
  renderFilters();
  renderGrid(currentFilter);
}

window.addEventListener('sn:langchange', () => {
  renderFeatured();
  if (gridHost && filterHost) {
    renderFilters();
    renderGrid(currentFilter);
  }
});
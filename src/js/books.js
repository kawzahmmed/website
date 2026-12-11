/* ============================================================
   books.js — renders featured read + filterable reading shelf
   Used on: index.html (featured only) and books.html
   ============================================================ */

import { books } from '../data/books.js';
import { getDict } from '../data/i18n.js';
import { observeReveals } from './main.js';

const featuredHost = document.getElementById('featured-book');
const gridHost = document.getElementById('book-grid');
const filterHost = document.getElementById('book-filters');
const emptyHost = document.getElementById('book-empty');

const FILTER_KEYS = ['all', 'novel', 'webnovel'];
let currentFilter = 'all';

/* ---------- markup helpers ---------- */
function coverMarkup(book, eager = false) {
  return `
    <div class="cover cover--${book.coverClass}">
      <img src="${book.coverImage}"
           alt="Cover illustration for ${book.title} by ${book.author}"
           loading="${eager ? 'eager' : 'lazy'}"
           referrerpolicy="no-referrer" />
    </div>
  `;
}

function featuredMarkup(book) {
  if (!book) return '';
  const b = getDict().booksPage;
  const genre = b.genres?.[book.genre] || book.genre;
  const status = b.statuses?.[book.status] || book.status;
  const length = b.lengths?.[book.id] || book.length;
  const blurb = b.blurbs?.[book.id] || book.blurb;
  const note = b.notes?.[book.id] || book.note;

  return `
    <div class="featured-book-inner reveal">
      <div class="featured-cover">${coverMarkup(book, true)}</div>
      <div>
        <p class="eyebrow">${b.featured}</p>
        <h2 class="featured-title">${book.title}</h2>
        <p class="featured-author">${b.by} <strong>${book.author}</strong></p>
        <p class="featured-blurb">${blurb}</p>
        ${note ? `<p class="featured-note">${note}</p>` : ''}
        <dl class="book-facts">
          <div><dt>${b.author}</dt><dd>${book.author}</dd></div>
          <div><dt>${b.published}</dt><dd>${book.year}</dd></div>
          <div><dt>${b.genre}</dt><dd>${genre}</dd></div>
          <div><dt>${b.publisher}</dt><dd>${book.publisher}</dd></div>
          <div><dt>${b.length}</dt><dd>${length}</dd></div>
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
  const length = b.lengths?.[book.id] || book.length;
  const blurb = b.blurbs?.[book.id] || book.blurb;
  const note = b.notes?.[book.id] || book.note;

  return `
    <article class="book-card reveal">
      ${coverMarkup(book)}
      <div class="book-meta">
        <h3 class="book-title">${book.title}</h3>
        <p class="book-author">${b.by} ${book.author}</p>
        <p class="book-sub">${genre} &middot; ${book.year} &middot; ${length}</p>
        <p class="book-blurb">${blurb}</p>
        ${note ? `<p class="book-note">${note}</p>` : ''}
        <div class="book-footer">
          <span class="book-publisher">${book.publisher}</span>
          <span class="book-status">${status}</span>
        </div>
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
/* ============================================================
   journal.js — renders posts + tag filter + accessible expand
   Used on: journal.html
   ============================================================ */

import { posts } from '../data/posts.js';
import { observeReveals } from './main.js';

const listHost = document.getElementById('post-list');
const filterHost = document.getElementById('post-filters');
const emptyHost = document.getElementById('post-empty');

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'Craft', label: 'Craft' },
  { key: 'Life', label: 'Life' },
];

function fmtDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function postMarkup(post) {
  const bodyId = `post-body-${post.id}`;
  return `
    <article class="post-card reveal" data-post="${post.id}">
      <div class="post-head">
        <div class="post-top">
          <span class="post-tag">${post.tag}</span>
          <time datetime="${post.date}">${fmtDate(post.date)}</time>
          <span aria-hidden="true">&middot;</span>
          <span>${post.readTime}</span>
        </div>
        <h3 class="post-title">${post.title}</h3>
        <p class="post-excerpt">${post.excerpt}</p>
        <button type="button" class="post-more" aria-expanded="false" aria-controls="${bodyId}">
          <span class="post-more-label">Read</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
      <div class="post-body" id="${bodyId}">
        <div class="post-body-inner">
          <div class="post-content">
            ${post.body.map((p) => `<p>${p}</p>`).join('')}
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderList(filterKey = 'all') {
  if (!listHost) return;
  const list =
    filterKey === 'all' ? posts : posts.filter((p) => p.tag === filterKey);
  
  listHost.innerHTML = list.length ? list.map(postMarkup).join('') : '';
  if (emptyHost) emptyHost.hidden = list.length > 0;
  observeReveals(listHost);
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
    renderList(btn.dataset.filter);
  });
}

/* expand / collapse */
if (listHost) {
  listHost.addEventListener('click', (e) => {
    const btn = e.target.closest('.post-more');
    if (!btn) return;
    
    const card = btn.closest('.post-card');
    const isOpen = card.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(isOpen));
    const label = btn.querySelector('.post-more-label');
    if (label) label.textContent = isOpen ? 'Close' : 'Read';
  });
  
  renderFilters();
  renderList('all');
}
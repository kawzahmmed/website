/* ============================================================
   journal.js — renders posts + tag filter + accessible expand
   Used on: journal.html
   ============================================================ */

import { posts } from '../data/posts.js';
import { getDict, getLocale } from '../data/i18n.js';
import { observeReveals } from './main.js';

const listHost = document.getElementById('post-list');
const filterHost = document.getElementById('post-filters');
const emptyHost = document.getElementById('post-empty');

const FILTER_KEYS = ['all', 'Craft', 'Life'];
let currentFilter = 'all';
const openIds = new Set();

function fmtDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString(getLocale(), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function postMarkup(post) {
  const j = getDict().journalPage;
  const trans = j.posts?.[post.id] || {};
  const tagLabel = j.tags?.[post.tag] || post.tag;
  const title = trans.title || post.title;
  const readTime = trans.readTime || post.readTime;
  const excerpt = trans.excerpt || post.excerpt;
  const bodyId = `post-body-${post.id}`;
  const isOpen = openIds.has(post.id);

  return `
    <article class="post-card reveal${isOpen ? ' is-open' : ''}" data-post="${post.id}">
      <div class="post-head">
        <div class="post-top">
          <span class="post-tag">${tagLabel}</span>
          <time datetime="${post.date}">${fmtDate(post.date)}</time>
          <span aria-hidden="true">&middot;</span>
          <span>${readTime}</span>
        </div>
        <h3 class="post-title">${title}</h3>
        <p class="post-excerpt">${excerpt}</p>
        <button type="button" class="post-more" aria-expanded="${String(isOpen)}" aria-controls="${bodyId}">
          <span class="post-more-label">${isOpen ? j.close : j.read}</span>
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

function renderList(filterKey = currentFilter) {
  if (!listHost) return;
  currentFilter = filterKey;
  const list =
    filterKey === 'all' ? posts : posts.filter((p) => p.tag === filterKey);

  listHost.innerHTML = list.length ? list.map(postMarkup).join('') : '';
  if (emptyHost) emptyHost.hidden = list.length > 0;
  observeReveals(listHost);
}

function renderFilters() {
  if (!filterHost) return;
  const labels = getDict().journalPage.filters;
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
    renderList(currentFilter);
  });
}

/* expand / collapse */
if (listHost) {
  listHost.addEventListener('click', (e) => {
    const btn = e.target.closest('.post-more');
    if (!btn) return;

    const card = btn.closest('.post-card');
    const postId = card.dataset.post;
    const isOpen = card.classList.toggle('is-open');
    if (isOpen) {
      openIds.add(postId);
    } else {
      openIds.delete(postId);
    }
    btn.setAttribute('aria-expanded', String(isOpen));
    const j = getDict().journalPage;
    const label = btn.querySelector('.post-more-label');
    if (label) label.textContent = isOpen ? j.close : j.read;
  });

  renderFilters();
  renderList(currentFilter);

  window.addEventListener('sn:langchange', () => {
    renderFilters();
    renderList(currentFilter);
  });
}
/* ============================================================
   main.js — shared runtime for every page
   Handles: theme toggle, mobile nav, aria-current, header
   shadow, scroll reveals, static-form submission, [data-year]
   ============================================================ */

import { books } from '../data/books.js';
import { posts } from '../data/posts.js';

const THEME_KEY = 'sn-theme';

/* ---------- theme ---------- */
function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
}

const themeBtn = document.getElementById('theme-toggle');
if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

/* ---------- mobile nav ---------- */
const navToggle = document.getElementById('nav-toggle');
const siteNav = document.getElementById('site-nav');

if (navToggle && siteNav) {
  const close = () => {
    navToggle.setAttribute('aria-expanded', 'false');
    siteNav.classList.remove('is-open');
  };

  navToggle.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    siteNav.classList.toggle('is-open', !open);
  });

  siteNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
      close();
      navToggle.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (
      siteNav.classList.contains('is-open') &&
      !siteNav.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      close();
    }
  });

  /* close nav when resizing up to desktop */
  window.addEventListener('resize', () => {
    if (window.innerWidth > 672) close();
  });
}

/* ---------- dynamic footer links ---------- */
(function renderFooterLinks() {
  const host = document.querySelector('[data-footer-links]');
  if (!host) return;

  const links = [
    { href: './index.html', label: 'Home' },
    { href: './books.html', label: 'Books', count: books.length },
    { href: './about.html', label: 'About' },
    { href: './journal.html', label: 'Journal', count: posts.length },
    { href: './contact.html', label: 'Contact' },
  ];

  host.innerHTML = links
    .map((item) => {
      const meta =
        typeof item.count === 'number'
          ? `<span class="footer-link-count">${item.count}</span>`
          : '';
      return `<li><a href="${item.href}"><span class="footer-link-label">${item.label}</span><span class="footer-link-meta">${meta}<span class="footer-link-arrow" aria-hidden="true">&rarr;</span></span></a></li>`;
    })
    .join('');
})();

/* ---------- aria-current on active nav link ---------- */
(function markCurrent() {
  const file = (window.location.pathname.split('/').pop() || 'index.html').split('?')[0];
  document.querySelectorAll('.site-nav a, .footer-nav a').forEach((a) => {
    const href = (a.getAttribute('href') || '').split('/').pop();
    if (href === file) a.setAttribute('aria-current', 'page');
  });
})();

/* ---------- header shadow on scroll ---------- */
(function headerScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---------- scroll reveals ---------- */
const revealIO = 'IntersectionObserver' in window
  ? new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    )
  : null;

export function observeReveals(scope = document) {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  scope.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (!revealIO || rect.top <= vh + 40) {
      el.classList.add('is-visible');
    } else {
      revealIO.observe(el);
    }
  });
}
observeReveals();

/* ---------- static-form handling (newsletter + contact) ---------- */
const FORM_SELECTOR = '[data-static-form], [data-newsletter]';

document.querySelectorAll(FORM_SELECTOR).forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const note = form.querySelector('[data-form-note]');
    const email = form.querySelector('input[type="email"]');

    if (email && !email.checkValidity()) {
      if (note) note.textContent = 'Please enter a valid email address.';
      email.focus();
      return;
    }

    if (note) {
      note.textContent =
        'Thank you — your message is on its way. (Static demo: connect a form service to go live.)';
    }
    form.reset();
  });
});

/* ---------- footer year ---------- */
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});
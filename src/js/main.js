/* ============================================================
   main.js — shared runtime for every page
   Handles: language switcher, theme toggle, mobile nav,
   aria-current, header shadow, scroll reveals, static forms
   ============================================================ */

import { LANGUAGES, LANG_KEY, getLang, getLocale, getDict } from '../data/i18n.js';

const THEME_KEY = 'sn-theme';

/* ---------- helpers ---------- */
function resolveKey(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

/* ---------- aria-current on active nav link ---------- */
function markCurrent() {
  const file = (window.location.pathname.split('/').pop() || 'index.html').split('?')[0];
  document.querySelectorAll('.site-nav a, .footer-nav a').forEach((a) => {
    const href = (a.getAttribute('href') || '').split('/').pop();
    if (href === file) {
      a.setAttribute('aria-current', 'page');
    } else {
      a.removeAttribute('aria-current');
    }
  });
}

/* ---------- dynamic footer links ---------- */
function renderFooterLinks(lang = getLang()) {
  const host = document.querySelector('[data-footer-links]');
  if (!host) return;

  const nav = getDict(lang).nav;
  const links = [
    { href: './index.html', label: nav.home },
    { href: './books.html', label: nav.books },
    { href: './about.html', label: nav.about },
    { href: './journal.html', label: nav.journal },
    { href: './contact.html', label: nav.contact },
  ];

  host.innerHTML = links
    .map((item) => `<li><a href="${item.href}">${item.label}</a></li>`)
    .join('');
}

/* ---------- social / platform links ---------- */
const SOCIAL_LINKS = [
  {
    name: 'Goodreads',
    handle: 'stablenight.com/goodreads',
    href: 'https://stablenight.com/goodreads',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>',
  },
  {
    name: 'Substack',
    handle: 'stablenight.com/substack',
    href: 'https://stablenight.com/substack',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14M5 8h14"/><path d="M5 12h14v8l-7-4-7 4v-8Z"/></svg>',
  },
  {
    name: 'Bluesky',
    handle: 'stablenight.com/bsky',
    href: 'https://stablenight.com/bsky',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 11.5C9.8 7 5.5 4 3.5 5.3c-1.5 1-.7 5.6.3 7.5 1 1.7 3 2.5 5 2.1-2.8.6-4.2 2.4-2.3 4.3 2 2 4.6.4 5.5-2.2.9 2.6 3.5 4.2 5.5 2.2 1.9-1.9.5-3.7-2.3-4.3 2 .4 4-.4 5-2.1 1-1.9 1.8-6.5.3-7.5-2-1.3-6.3 1.7-8.5 6.2Z"/></svg>',
  },
  {
    name: 'Facebook',
    handle: 'stablenight.com/facebook',
    href: 'https://stablenight.com/facebook',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
  },
  {
    name: 'X',
    handle: 'stablenight.com/x',
    href: 'https://stablenight.com/x',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg>',
  },
  {
    name: 'Webnovel',
    handle: 'stablenight.com/webnovel',
    href: 'https://stablenight.com/webnovel',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"/></svg>',
  },
  {
    name: 'Instagram',
    handle: 'stablenight.com/instagram',
    href: 'https://stablenight.com/instagram',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
  },
  {
    name: 'Discord',
    handle: 'stablenight.com/discord',
    href: 'https://stablenight.com/discord',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 18.5c-2-.6-3.8-1.6-4.5-2.5.4-4.5 1.8-8.2 3.5-10 1.3-.8 2.8-1 4.5-1s3.2.2 4.5 1c1.7 1.8 3.1 5.5 3.5 10-.7.9-2.5 1.9-4.5 2.5l-1-1.7a10 10 0 0 1-5 0l-1 1.7Z"/><circle cx="9.2" cy="12.5" r="1" fill="currentColor"/><circle cx="14.8" cy="12.5" r="1" fill="currentColor"/></svg>',
  },
  {
    name: 'Anime.com',
    handle: 'stablenight.com/anime.com',
    href: 'https://stablenight.com/anime.com',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z"/></svg>',
  },
];

(function renderSocialLinks() {
  const footerHosts = document.querySelectorAll('[data-social-links]');
  if (footerHosts.length) {
    const markup = SOCIAL_LINKS.map(
      (s) => `<li><a href="${s.href}" target="_blank" rel="noopener noreferrer">${s.icon}<span>${s.name}</span></a></li>`
    ).join('');
    footerHosts.forEach((host) => {
      host.innerHTML = markup;
    });
  }

  const gridHosts = document.querySelectorAll('[data-platform-grid]');
  if (gridHosts.length) {
    const markup = SOCIAL_LINKS.map(
      (s) => `
        <li>
          <a class="platform-card reveal" href="${s.href}" target="_blank" rel="noopener noreferrer">
            <span class="platform-icon">${s.icon}</span>
            <span class="platform-meta">
              <span class="platform-name">${s.name}</span>
              <span class="platform-handle">${s.handle}</span>
            </span>
            <span class="platform-arrow" aria-hidden="true">&#8599;</span>
          </a>
        </li>
      `
    ).join('');
    gridHosts.forEach((host) => {
      host.innerHTML = markup;
    });
  }
})();

/* ---------- language / i18n ---------- */
const langPicker = document.getElementById('lang-picker');
const langToggle = document.getElementById('lang-toggle');
const langMenu = document.getElementById('lang-menu');

function applyTranslations(lang = getLang()) {
  const dict = getDict(lang);
  const langObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
  const locale = getLocale(lang);

  document.documentElement.lang = langObj.code;

  document.querySelectorAll('[data-lang-code]').forEach((el) => {
    el.textContent = langObj.short;
  });

  if (langToggle) {
    langToggle.setAttribute('aria-label', dict.langLabel);
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = resolveKey(dict, el.dataset.i18n);
    if (typeof val === 'string') el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const val = resolveKey(dict, el.dataset.i18nHtml);
    if (typeof val === 'string') el.innerHTML = val;
  });

  document.querySelectorAll('[data-i18n-date]').forEach((el) => {
    const iso = el.getAttribute('datetime');
    if (!iso) return;
    const d = new Date(iso + 'T00:00:00');
    el.textContent = d.toLocaleDateString(locale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  });

  if (langMenu) {
    langMenu.querySelectorAll('.lang-option').forEach((btn) => {
      const active = btn.dataset.lang === langObj.code;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  renderFooterLinks(langObj.code);
  markCurrent();

  window.dispatchEvent(new CustomEvent('sn:langchange', { detail: { lang: langObj.code } }));
}

if (langPicker && langToggle && langMenu) {
  const current = getLang();
  langMenu.innerHTML = LANGUAGES.map(
    (l) => `
      <li role="none">
        <button type="button" class="lang-option ${l.code === current ? 'is-active' : ''}"
                role="option" data-lang="${l.code}" aria-selected="${l.code === current}">
          <span>${l.label}</span>
          <span class="lang-option-short">${l.short}</span>
        </button>
      </li>
    `
  ).join('');

  const closeLang = () => {
    langPicker.classList.remove('is-open');
    langToggle.setAttribute('aria-expanded', 'false');
  };

  langToggle.addEventListener('click', () => {
    const open = !langPicker.classList.contains('is-open');
    langPicker.classList.toggle('is-open', open);
    langToggle.setAttribute('aria-expanded', String(open));
    if (open && siteNav && navToggle) {
      navToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
    }
  });

  langMenu.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang]');
    if (!btn) return;
    const nextLang = btn.dataset.lang;
    try { localStorage.setItem(LANG_KEY, nextLang); } catch (_) {}
    applyTranslations(nextLang);
    closeLang();
    langToggle.focus();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && langPicker.classList.contains('is-open')) {
      closeLang();
      langToggle.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (langPicker.classList.contains('is-open') && !langPicker.contains(e.target)) {
      closeLang();
    }
  });
}

/* ---------- theme ---------- */
const themeBtn = document.getElementById('theme-toggle');

function syncThemeToggle(theme) {
  if (!themeBtn) return;
  const isDark = theme === 'dark';
  themeBtn.setAttribute('aria-pressed', String(isDark));
  themeBtn.setAttribute(
    'aria-label',
    isDark ? 'Switch to light mode' : 'Switch to dark mode'
  );
}

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  syncThemeToggle(next);
  try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
}

if (themeBtn) {
  syncThemeToggle(document.documentElement.dataset.theme || 'light');
  themeBtn.addEventListener('click', toggleTheme);
}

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
    if (!open && langPicker && langToggle) {
      langPicker.classList.remove('is-open');
      langToggle.setAttribute('aria-expanded', 'false');
    }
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

/* ---------- apply initial language ---------- */
applyTranslations(getLang());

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

/* ---------- long-form story scrollytelling (home) ---------- */
(function initStoryScrolly() {
  const section = document.querySelector('[data-story-scrolly]');
  if (!section) return;

  const chapters = Array.from(section.querySelectorAll('[data-story-chapter]'));
  const navLinks = Array.from(section.querySelectorAll('[data-story-link]'));
  const progressFill = section.querySelector('[data-story-progress]');

  if (!chapters.length) return;

  let activeIndex = 0;

  function setActive(index) {
    activeIndex = Math.max(0, Math.min(chapters.length - 1, index));
    chapters.forEach((ch, idx) => {
      ch.classList.toggle('is-active', idx === activeIndex);
      ch.classList.toggle('is-past', idx < activeIndex);
    });
    navLinks.forEach((link, idx) => {
      const active = idx === activeIndex;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'step');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  let ticking = false;
  function updateOnScroll() {
    ticking = false;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const focusY = vh * 0.42;

    let closestIdx = 0;
    let closestDist = Infinity;

    chapters.forEach((ch, idx) => {
      const rect = ch.getBoundingClientRect();
      const center = rect.top + Math.min(rect.height * 0.35, 140);
      const dist = Math.abs(center - focusY);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setActive(closestIdx);

    if (progressFill) {
      const secRect = section.getBoundingClientRect();
      const total = Math.max(1, section.offsetHeight - vh * 0.55);
      const traveled = vh * 0.35 - secRect.top;
      const ratio = Math.max(0.08, Math.min(1, traveled / total));
      progressFill.style.transform = `scaleY(${ratio.toFixed(3)})`;
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }

  navLinks.forEach((link, idx) => {
    link.addEventListener('click', () => setActive(idx));
  });

  setActive(0);
  updateOnScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
})();

/* ---------- Web3Forms contact submission ---------- */
document.querySelectorAll('[data-web3form]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const dict = getDict();
    const note = form.querySelector('[data-form-note]');
    const submitBtn = form.querySelector('button[type="submit"]');
    const nameField = form.querySelector('#name');
    const emailField = form.querySelector('#email');
    const messageField = form.querySelector('#message');

    if (note) {
      note.classList.remove('is-error');
      note.textContent = '';
    }

    if (nameField && !nameField.value.trim()) {
      if (note) {
        note.textContent = dict.form.missingRequired;
        note.classList.add('is-error');
      }
      nameField.focus();
      return;
    }

    if (emailField && (!emailField.value.trim() || !emailField.checkValidity())) {
      if (note) {
        note.textContent = dict.form.invalidEmail;
        note.classList.add('is-error');
      }
      emailField.focus();
      return;
    }

    if (messageField && !messageField.value.trim()) {
      if (note) {
        note.textContent = dict.form.missingRequired;
        note.classList.add('is-error');
      }
      messageField.focus();
      return;
    }

    const formData = new FormData(form);
    if (!String(formData.get('subject') || '').trim()) {
      formData.set('subject', 'New message from stablenight.com');
    }

    if (submitBtn) submitBtn.disabled = true;
    if (note) note.textContent = dict.form.sending;

    try {
      const response = await fetch(form.action || 'https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const result = await response.json().catch(() => ({}));

      if (response.ok && result.success) {
        if (note) note.textContent = dict.form.contactSent;
        form.reset();
      } else {
        if (note) {
          note.textContent = dict.form.contactError;
          note.classList.add('is-error');
        }
      }
    } catch {
      if (note) {
        note.textContent = dict.form.contactError;
        note.classList.add('is-error');
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
});

/* ---------- static newsletter handling ---------- */
document.querySelectorAll('[data-newsletter]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const dict = getDict();
    const note = form.querySelector('[data-form-note]');
    const email = form.querySelector('input[type="email"]');

    if (note) note.classList.remove('is-error');

    if (email && !email.checkValidity()) {
      if (note) {
        note.textContent = dict.form.invalidEmail;
        note.classList.add('is-error');
      }
      email.focus();
      return;
    }

    if (note) {
      note.textContent = dict.form.sent;
    }
    form.reset();
  });
});

/* ---------- writing status window toggle + 3D lantern tilt (home) ---------- */
(function initStatusWindow() {
  const stage = document.querySelector('[data-status-stage]');
  const win = document.querySelector('[data-status-window]');
  const btn = win?.querySelector('[data-status-toggle]');
  const label = win?.querySelector('[data-status-toggle-label]');
  if (!win || !btn) return;

  const STATUS_KEY = 'sn-status-compact';
  let isOpen = true;
  try {
    isOpen = localStorage.getItem(STATUS_KEY) !== '1';
  } catch (_) {}

  function sync() {
    const dict = getDict().home || {};
    win.classList.toggle('is-open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
    if (label) {
      label.textContent = isOpen
        ? (dict.statusMinimize || 'Hide details')
        : (dict.statusExpand || 'Show details');
    }
  }

  btn.addEventListener('click', () => {
    isOpen = !isOpen;
    try {
      localStorage.setItem(STATUS_KEY, isOpen ? '0' : '1');
    } catch (_) {}
    sync();
  });

  window.addEventListener('sn:langchange', sync);
  sync();

  if (!stage) return;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
  if (reducedMotion || !finePointer) return;

  let curX = 0;
  let curY = 0;
  let targetX = 0;
  let targetY = 0;
  let rafId = 0;

  function tick() {
    curX += (targetX - curX) * 0.12;
    curY += (targetY - curY) * 0.12;
    win.style.setProperty('--tilt-x', `${curX.toFixed(2)}deg`);
    win.style.setProperty('--tilt-y', `${curY.toFixed(2)}deg`);

    if (Math.abs(targetX - curX) > 0.01 || Math.abs(targetY - curY) > 0.01) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  }

  function schedule() {
    if (!rafId) rafId = window.requestAnimationFrame(tick);
  }

  stage.addEventListener('pointermove', (e) => {
    const rect = win.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    win.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
    win.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
    targetX = (0.5 - ny) * 4.2;
    targetY = (nx - 0.5) * 4.8;
    schedule();
  });

  stage.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
    schedule();
  });
})();

/* ---------- footer year ---------- */
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});
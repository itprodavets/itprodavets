/* ===== Resume Registry ===== */
const RESUMES = {
  'full-resume': {
    en: 'resume.en.md',
    ru: 'resume.ru.md',
    label: { en: 'Resume', ru: 'Резюме' },
    icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>'
  },
  'projects': {
    en: 'projects.en.md',
    ru: 'projects.ru.md',
    label: { en: 'Projects', ru: 'Проекты' },
    icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>'
  },
  'skills': {
    en: 'skills.en.md',
    ru: 'skills.ru.md',
    label: { en: 'Skills', ru: 'Навыки' },
    icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>'
  }
};

/* ===== i18n ===== */
const I18N = {
  en: {
    download: 'Download PDF',
    viewSource: 'View source',
    loadError: 'Failed to load resume',
    loadErrorHint: 'Please check your connection and try again',
    summary: 'Professional Summary',
    expertise: 'Technical Expertise',
    skillProjects: 'Projects and use'
  },
  ru: {
    download: 'Скачать PDF',
    viewSource: 'Исходник',
    loadError: 'Не удалось загрузить резюме',
    loadErrorHint: 'Проверьте подключение и попробуйте снова',
    summary: 'О себе',
    expertise: 'Технические навыки',
    skillProjects: 'Проекты и применение'
  }
};

/* ===== State =====
   Exposed on window so pdf-export.js can pick the right filename
   (`<resume-slug>-<lang>.pdf`) for the browser's "Save as PDF" dialog. */
const state = {
  currentResume: 'full-resume',
  currentLang: 'en',
  cache: {},
  sidebarOpen: false,
  pendingAnchor: null
};
window.state = state;

/* ===== Render API for PDF export =====
   pdf-export.js appends the Projects and Skills sections to job-resume PDFs
   so the printed file is self-contained. It calls renderSection(key, lang)
   to get a fully-rendered, enhanceContent-processed HTMLElement, then
   appends it to the DOM right before window.print().

   We strip the auto-generated "resume-header" div from the appended content
   because the parent resume already has its own H1+contact block — a second
   one would read as a doubled header. */
/* Keep only the project sections whose <a id="..."> anchor is in `allow`
   (order preserved). Lets the PDF appendix ship a compact Projects subset. */
function filterMarkdownSections(markdown, allow) {
  const parts = markdown.split(/(?=<a id=")/);
  const kept = parts.slice(1).filter(function (sec) {
    const m = sec.match(/^<a id="([^"]+)"/);
    return m && allow.indexOf(m[1]) !== -1;
  });
  return parts[0] + kept.join('');
}

window.renderSection = async function (resumeKey, lang, sections) {
  const resume = RESUMES[resumeKey];
  if (!resume) return null;
  const filename = resume[lang];
  let markdown = await fetchMarkdown(filename);
  if (sections && sections.length) markdown = filterMarkdownSections(markdown, sections);
  const html = marked.parse(markdown);

  const container = document.createElement('div');
  container.innerHTML = html;

  const header = container.querySelector('.resume-header');
  if (header) header.remove();
  const hr = container.querySelector('hr.header-separator');
  if (hr) hr.remove();

  // enhanceContent reads state.currentResume to decide how to wrap content
  // (project cards on projects page, skill chips on skills page). Swap it in
  // temporarily so the appendix gets rendered with the right enhancements.
  const prevResume = state.currentResume;
  state.currentResume = resumeKey;
  try {
    enhanceContent(container);
  } finally {
    state.currentResume = prevResume;
  }
  return container;
};

/* ===== Constants ===== */
/* Markdown is served same-origin from this GitHub Pages site — the .md files
   live alongside the app under docs/, so fetches are relative. Pages purges its
   own CDN on every deploy, so content is fresh immediately and reliably: no
   third-party CDN rate-limits (GitHub raw) or stale branch resolution (jsDelivr
   @main), both of which broke the site. The ?v=ASSET_VERSION query busts the
   browser cache — bump it together with the ?v= on index.html's script/style
   tags on every content deploy. */
const RAW_BASE = '';
const ASSET_VERSION = '91';
const GITHUB_BASE = 'https://github.com/itprodavets/itprodavets/blob/main/docs/';

/* ===== DOM Helpers ===== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/* ===== Markdown fetching with cache ===== */
async function fetchMarkdown(filename) {
  if (state.cache[filename]) return state.cache[filename];
  // Version-pinned URL served from jsDelivr's CDN cache (fast, reliable, no
  // origin hit after the first). Busted on each deploy by bumping ASSET_VERSION.
  // Deliberately NOT a per-request token / cache:reload — that bypassed all
  // caching and hammered the origin, causing "Failed to load" rate-limit errors.
  const response = await fetch(RAW_BASE + filename + '?v=' + ASSET_VERSION);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const text = await response.text();
  state.cache[filename] = text;
  return text;
}

/* ===== Map internal .md links to SPA hash ===== */
function mapMdFileToHash(href) {
  // Split off anchor before file lookup
  const hashIdx = href.indexOf('#');
  const anchor = hashIdx >= 0 ? href.substring(hashIdx + 1) : '';
  const path = hashIdx >= 0 ? href.substring(0, hashIdx) : href;
  const file = path.replace(/^\//, '').replace(/^\.\//, '');

  for (const [key, resume] of Object.entries(RESUMES)) {
    for (const [lang, filename] of Object.entries(resume)) {
      if (lang !== 'label' && lang !== 'icon' && filename === file) {
        return anchor ? `#/${key}/${lang}?anchor=${anchor}` : `#/${key}/${lang}`;
      }
    }
  }
  return null;
}

/* ===== Escape HTML ===== */
function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* ===== Years meta formatter =====
   Skill bullets in skills.md use a `since YYYY` token instead of hard-coded
   "X лет" / "X yr" so the years auto-update each calendar year — no manual
   bumps required. This helper expands a `since YYYY` token into the correct
   localized phrase for display, with proper Russian plural handling.

   Existing legacy markdown that still hard-codes "X лет" / "X yr" / "current"
   passes through unchanged. */
function formatYearsMeta(meta, lang) {
  const m = meta.match(/^since\s+(\d{4})$/i);
  if (!m) return meta;
  const startYear = parseInt(m[1], 10);
  const years = Math.max(1, new Date().getFullYear() - startYear);
  if (lang === 'ru') {
    const mod10 = years % 10;
    const mod100 = years % 100;
    let suffix;
    if (mod10 === 1 && mod100 !== 11) suffix = 'год';
    else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) suffix = 'года';
    else suffix = 'лет';
    return `${years} ${suffix}`;
  }
  return `${years} yr`;
}

/* ===== Configure marked.js with custom renderers ===== */
function setupMarked() {
  const renderer = new marked.Renderer();

  /*
   * H1: "Denis Kharchenko — Senior C# Backend Developer"
   * → Name block with subtitle and separator
   */
  renderer.heading = function (data) {
    const text = typeof data === 'object' ? data.text : data;
    const depth = typeof data === 'object' ? data.depth : arguments[1];

    if (depth === 1) {
      const separators = [' — ', ' — ', ' - '];
      let name = text;
      let subtitle = '';

      for (const sep of separators) {
        const idx = text.indexOf(sep);
        if (idx > 0) {
          name = text.substring(0, idx);
          subtitle = text.substring(idx + sep.length);
          break;
        }
      }

      let html = '<div class="resume-header">';
      html += `<h1 class="resume-name">${escapeHtml(name)}</h1>`;
      if (subtitle) {
        html += `<div class="resume-role">${escapeHtml(subtitle)}</div>`;
      }
      html += '<div class="resume-contact" aria-label="Contact links">';
      html += '<a class="resume-contact-link email" href="mailto:itprodavets@gmail.com" aria-label="Email" title="Email">';
      html += '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>';
      html += '<span class="resume-contact-address">itprodavets@gmail.com</span>';
      html += '</a>';
      html += '<a class="resume-contact-link whatsapp" href="https://wa.me/85291534925" aria-label="WhatsApp" title="WhatsApp" target="_blank" rel="noopener noreferrer">';
      html += '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-9 8.38 8.5 8.5 0 0 1-3.8-.9L3 20l1.1-4.9A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 8.5c.2-.4.4-.4.7-.4h.4c.2 0 .3.1.4.4l.5 1.2c.1.2.1.4-.1.6l-.4.5c-.1.1-.1.2 0 .4.3.6 1 1.3 1.6 1.6.2.1.3.1.4 0l.5-.5c.2-.2.4-.2.6-.1l1.2.5c.3.1.4.2.4.4v.4c0 .3 0 .5-.4.7-.4.2-1.1.3-1.8 0-1-.4-2.1-1.1-2.9-1.9-.8-.8-1.5-1.9-1.9-2.9-.3-.7-.2-1.4 0-1.8z"/></svg>';
      html += '</a>';
      html += '<a class="resume-contact-link linkedin" href="https://www.linkedin.com/in/denis-kharchenko-dotnet-golang-ai/" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer">';
      html += '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>';
      html += '</a>';
      html += '<a class="resume-contact-link github" href="https://github.com/itprodavets" aria-label="GitHub" title="GitHub" target="_blank" rel="noopener noreferrer">';
      html += '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>';
      html += '</a>';
      html += '<a class="resume-contact-link telegram" href="https://t.me/itprodavets" aria-label="Telegram" title="Telegram" target="_blank" rel="noopener noreferrer">';
      html += '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
      html += '</a>';
      html += '<a class="resume-contact-link reddit" href="https://www.reddit.com/user/itprodavets/" aria-label="Reddit" title="Reddit" target="_blank" rel="noopener noreferrer">';
      html += '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>';
      html += '</a></div>';
      html += '</div>';
      html += '<hr class="header-separator">';
      return html;
    }

    if (depth === 2) {
      return `<h2>${text}</h2>`;
    }

    /*
     * H3: "Lead Developer — Company | Mar 2022 – Present"
     * → Job title left, dates right
     */
    if (depth === 3) {
      const pipeIdx = text.lastIndexOf(' | ');
      if (pipeIdx > 0) {
        const titlePart = text.substring(0, pipeIdx);
        const datesPart = text.substring(pipeIdx + 3);
        return `<div class="job-header"><div class="job-title">${titlePart}</div><div class="job-dates">${escapeHtml(datesPart)}</div></div>`;
      }
      return `<h3>${text}</h3>`;
    }

    /*
     * H4: a role under an H3 company group — "Technical Lead | May 2018 – Sep 2019"
     * → sub-role header (title left, dates right), nested beneath the company.
     */
    if (depth === 4) {
      const pipeIdx = text.lastIndexOf(' | ');
      if (pipeIdx > 0) {
        const titlePart = text.substring(0, pipeIdx);
        const datesPart = text.substring(pipeIdx + 3);
        return `<div class="job-header job-subrole"><div class="job-title">${titlePart}</div><div class="job-dates">${escapeHtml(datesPart)}</div></div>`;
      }
      return `<h4>${text}</h4>`;
    }

    return `<h${depth}>${text}</h${depth}>`;
  };

  /* Links: internal .md -> SPA hash, external -> new tab */
  renderer.link = function (data) {
    const href = typeof data === 'object' ? data.href : data;
    const text = typeof data === 'object' ? data.text : arguments[2];
    const title = typeof data === 'object' ? data.title : arguments[1];
    const hrefStr = href || '';

    if (/\.md(#|$)/.test(hrefStr)) {
      const mapped = mapMdFileToHash(hrefStr);
      if (mapped) {
        return `<a href="${mapped}">${text || ''}</a>`;
      }
    }

    if (hrefStr.startsWith('http')) {
      return `<a href="${hrefStr}" target="_blank" rel="noopener noreferrer"${title ? ` title="${title}"` : ''}>${text || ''}</a>`;
    }

    return `<a href="${hrefStr}"${title ? ` title="${title}"` : ''}>${text || ''}</a>`;
  };

  marked.setOptions({
    renderer: renderer,
    breaks: false,
    gfm: true
  });
}

/* ===== Post-processing: add section headers ===== */
function postProcessResume(container) {
  // Projects and Skills pages have no intro/tech-list, skip post-processing
  if (state.currentResume === 'projects' || state.currentResume === 'skills') return;

  container.querySelectorAll('p > strong:first-child').forEach(label => {
    if (/^(Stack|Стек):$/i.test(label.textContent.trim())) {
      label.parentElement.classList.add('resume-stack');
    }
  });

  const strings = I18N[state.currentLang];
  const headerBlock = container.querySelector('.resume-header');
  if (!headerBlock) return;

  const separator = headerBlock.nextElementSibling; // <hr>
  if (!separator) return;

  // Collect elements between the separator and the first <h2>
  const introElements = [];
  let el = separator.nextElementSibling;
  while (el && el.tagName !== 'H2') {
    introElements.push(el);
    el = el.nextElementSibling;
  }

  if (introElements.length === 0) return;

  // Find first paragraph(s) and first <ul> before first H2
  const paragraphs = [];
  let techList = null;
  let contactLine = null;

  for (const item of introElements) {
    if (item.tagName === 'P') {
      const links = item.querySelectorAll('a');
      const text = item.textContent.trim();
      // Skip empty / anchor-only paragraphs (e.g. <p><a id="..."></a></p>)
      if (text === '') continue;

      // Skip standalone contact lines:
      //   legacy: "[GitHub](...) · [LinkedIn](...) · ..."
      //   current: "[email@example.com](mailto:email@example.com)"
      const isLegacyContact = links.length >= 2 && text.includes('·');
      const isMailtoOnly = links.length === 1 && links[0].getAttribute('href')?.startsWith('mailto:');
      if (isLegacyContact || isMailtoOnly) {
        contactLine = item;
        continue;
      }
      paragraphs.push(item);
    }
    if (item.tagName === 'UL' && !techList) {
      techList = item;
    }
  }

  // Insert "PROFESSIONAL SUMMARY" h2 before first paragraph
  if (paragraphs.length > 0) {
    const summaryH2 = document.createElement('h2');
    summaryH2.textContent = strings.summary;
    paragraphs[0].before(summaryH2);
  }

  // Insert "TECHNICAL EXPERTISE" h2 before the tech list
  if (techList) {
    const expertiseH2 = document.createElement('h2');
    expertiseH2.textContent = strings.expertise;
    techList.before(expertiseH2);
  }

  // Hide the standalone contact link line (already shown in header)
  if (contactLine) {
    contactLine.style.display = 'none';
  }
}

/* ===== Post-processing: enhance projects + "detailed projects" links ===== */
const PROJECT_META = new Map([
  ['role', 'role'], ['роль', 'role'],
  ['duration', 'duration'], ['продолжительность', 'duration'],
  ['period', 'duration'], ['период', 'duration'],
  ['description', 'description'], ['описание', 'description'],
  ['technologies', 'tech'], ['технологии', 'tech'], ['stack', 'tech'], ['стек', 'tech'],
  ['site', 'site'], ['сайт', 'site'], ['url', 'site']
]);

function getProjectField(entry) {
  const text = entry.textContent;
  const colon = text.indexOf(':');
  if (colon < 1) return null;
  const label = text.slice(0, colon).trim();
  const type = PROJECT_META.get(label.toLowerCase());
  return type && { label, type, value: text.slice(colon + 1).trim() };
}

function renderProjectField(entry, { label, type, value }) {
  const html = entry.innerHTML;
  const valueHTML = type === 'tech'
    ? `<ul class="tech-chips">${value.split(',').map(t => t.trim()).filter(Boolean)
        .map(t => `<li class="tech-chip">${escapeHtml(t)}</li>`).join('')}</ul>`
    : `<div class="meta-value">${html.slice(html.indexOf(':') + 1).trimStart()}</div>`;

  entry.classList.add('meta-row', type);
  entry.innerHTML = `<span class="meta-label">${escapeHtml(label)}</span>${valueHTML}`;
}

// H3 starts a project. H4 and the intervening content belong to that project.
function enhanceProjects(container) {
  const boundary = 'h2, h3, hr';
  for (const heading of container.querySelectorAll(':scope > h3')) {
    const card = document.createElement('article');
    card.className = 'project-card';
    heading.before(card);

    let element = heading;
    while (element) {
      const next = element.nextElementSibling;
      card.append(element);
      if (!next || next.matches(boundary)) break;
      // Keep the next project's anchor in front of its own card.
      const isAnchor = next.matches('a[id], p:has(> a[id]:only-child)') && !next.textContent.trim();
      if (isAnchor && next.nextElementSibling?.matches(boundary)) break;
      element = next;
    }

    for (const list of card.querySelectorAll(':scope > ul')) {
      const entries = Array.from(list.children);
      const fields = entries.map(getProjectField);
      if (!fields.every(Boolean)) continue;
      list.classList.add('project-meta');
      entries.forEach((entry, index) => renderProjectField(entry, fields[index]));
    }
  }
}

function enhanceContent(container) {
  if (state.currentResume === 'projects') enhanceProjects(container);

  // 2. Style "*Detailed projects → ...*" lines as accent blocks
  // These come from markdown emphasis (P > EM > ...) right after job header
  const ems = Array.from(container.querySelectorAll('p > em:only-child'));
  for (const em of ems) {
    const links = em.querySelectorAll('a[href^="#/projects/"]');
    if (links.length === 0) continue;
    const p = em.parentElement;
    p.classList.add('detailed-projects');
    // Unwrap the em — its content goes straight into the paragraph
    while (em.firstChild) p.insertBefore(em.firstChild, em);
    em.remove();
  }

  // 3. Skills page — render "Name · meta · projects" bullets as tier-based chips
  if (state.currentResume === 'skills') {
    const TIER_CLASSES = {
      'primary': 'tier-primary',
      'working': 'tier-working',
      'familiar': 'tier-familiar',
      'legacy': 'tier-legacy',
      'pilot and test work': 'tier-familiar',
      'пилоты и тестирование': 'tier-familiar'
    };

    // Walk H2s — each H2 starts a tier. Following content until next H2 belongs to it.
    const h2s = Array.from(container.querySelectorAll('h2'));
    for (const h2 of h2s) {
      const tierKey = h2.textContent.trim().toLowerCase();
      const tierClass = TIER_CLASSES[tierKey];
      if (!tierClass) continue;
      h2.classList.add('tier-heading', tierClass);

      // Find the UL following this H2 (intro <p> may sit between H2 and UL)
      let next = h2.nextElementSibling;
      while (next && next.tagName !== 'UL' && next.tagName !== 'H2') next = next.nextElementSibling;
      if (!next || next.tagName !== 'UL') continue;

      const ul = next;
      ul.classList.add('skill-grid', tierClass);

      for (const li of Array.from(ul.children)) {
        if (li.tagName !== 'LI') continue;
        // Format: "<strong>Name</strong> · <years token> · <projects, comma separated>"
        // The years token may be one of:
        //   "since YYYY" — single source of truth, auto-computed below so the
        //      page doesn't go stale when a new year rolls over
        //   "X yr" / "X лет" / "X год" — literal hard-coded value (legacy)
        //   "current" — open-ended (rendered as-is)
        const parts = li.textContent.split('·').map(s => s.trim());
        if (parts.length < 2) continue;

        const name = parts[0].trim();
        let meta = parts.length >= 3 ? parts[1] : '';
        meta = formatYearsMeta(meta, state.currentLang);
        const projectsText = parts.slice(meta ? 2 : 1).join(' · ');
        const projects = projectsText.split(',').map(s => s.trim()).filter(Boolean);

        const chipId = 'skill-' + name.toLowerCase().replace(/[^a-z0-9а-я]+/gi, '-').replace(/^-|-$/g, '');
        li.className = `skill-chip-row ${tierClass}`;
        li.innerHTML =
          `<button class="skill-chip" type="button" aria-expanded="false" data-chip="${chipId}">` +
            `<span class="skill-chip-name">${escapeHtml(name)}</span>` +
            (meta ? `<span class="skill-chip-meta">${escapeHtml(meta)}</span>` : '') +
            `<svg class="skill-chip-caret" width="10" height="10" viewBox="0 0 10 10"><path d="M2 3 L5 7 L8 3" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>` +
          `</button>` +
          `<div class="skill-projects" id="${chipId}" hidden>` +
            `<div class="skill-projects-label">${I18N[state.currentLang].skillProjects}</div>` +
            `<ul class="skill-projects-list">` +
              projects.map(p => `<li>${escapeHtml(p)}</li>`).join('') +
            `</ul>` +
          `</div>`;
      }
    }

    // Wire up click → toggle visibility
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.skill-chip');
      if (!btn) return;
      const id = btn.getAttribute('data-chip');
      const panel = container.querySelector('#' + CSS.escape(id));
      if (!panel) return;
      const open = !panel.hasAttribute('hidden');
      // Close all other panels first
      container.querySelectorAll('.skill-projects:not([hidden])').forEach(p => {
        if (p !== panel) {
          p.setAttribute('hidden', '');
          const otherBtn = container.querySelector(`[data-chip="${p.id}"]`);
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });
      if (open) {
        panel.setAttribute('hidden', '');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        panel.removeAttribute('hidden');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }
}

/* ===== Render navigation ===== */
function renderNav() {
  const navList = $('#navList');
  navList.innerHTML = '';

  for (const [key, resume] of Object.entries(RESUMES)) {
    const li = document.createElement('li');
    li.className = 'nav-item';

    const a = document.createElement('a');
    a.href = `#/${key}/${state.currentLang}`;
    a.className = key === state.currentResume ? 'active' : '';
    a.innerHTML = `<span class="nav-icon">${resume.icon}</span>${resume.label[state.currentLang]}`;

    a.addEventListener('click', (e) => {
      e.preventDefault();
      state.currentResume = key;
      updateURL();
      renderNav();
      renderResume();
      closeSidebar();
    });

    li.appendChild(a);
    navList.appendChild(li);
  }
}

/* ===== Render resume ===== */
async function renderResume() {
  const resume = RESUMES[state.currentResume];
  if (!resume) return;

  const filename = resume[state.currentLang];
  const content = $('#resumeContent');
  const loading = $('#loading');

  content.classList.add('hidden');
  loading.classList.add('active');

  try {
    const markdown = await fetchMarkdown(filename);
    const html = marked.parse(markdown);
    content.innerHTML = html;

    // Post-process: add section headers like in the PDF template
    postProcessResume(content);

    // Enhance: project cards, tech chips, detailed-projects link styling
    enhanceContent(content);

    content.classList.remove('hidden');

    // Update GitHub link
    $('#githubLink').href = GITHUB_BASE + filename;

    // Scroll to anchor if pending, otherwise scroll to top
    if (state.pendingAnchor) {
      const target = document.getElementById(state.pendingAnchor);
      if (target) {
        // <a id="..."></a> markers have height 0 — scroll to the next real
        // element (usually the H2 right after) for visible results.
        let scrollTarget = target;
        if (target.matches('a:empty')) {
          let next = target.nextElementSibling || target.parentElement?.nextElementSibling;
          while (next && next.offsetHeight === 0) next = next.nextElementSibling;
          if (next) scrollTarget = next;
        }
        // Wait for text to settle before jumping to a case inside a long card.
        document.fonts.ready.then(() => {
          if (scrollTarget.isConnected) scrollTarget.scrollIntoView({ behavior: 'instant', block: 'start' });
        });
      } else {
        window.scrollTo({ top: 0 });
      }
      state.pendingAnchor = null;
    } else {
      window.scrollTo({ top: 0 });
    }
  } catch (err) {
    const strings = I18N[state.currentLang];
    content.innerHTML = `
      <div class="error">
        <div class="error-icon">:(</div>
        <div class="error-text">${strings.loadError}</div>
        <div class="error-hint">${strings.loadErrorHint}</div>
      </div>
    `;
    content.classList.remove('hidden');
  } finally {
    loading.classList.remove('active');
  }
}

/* ===== Update i18n strings ===== */
function updateI18n() {
  const strings = I18N[state.currentLang];
  document.documentElement.lang = state.currentLang;
  $$('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (strings[key]) el.textContent = strings[key];
  });
}

/* ===== URL hash routing ===== */
function updateURL() {
  const hash = `#/${state.currentResume}/${state.currentLang}`;
  if (window.location.hash !== hash) {
    history.pushState(null, '', hash);
  }
}

function parseURL() {
  const hash = window.location.hash.replace('#/', '');
  if (!hash) return;
  const parts = hash.split('/');
  if (parts.length >= 1 && RESUMES[parts[0]]) {
    state.currentResume = parts[0];
  }
  if (parts.length >= 2) {
    const langPart = parts[1];
    const qIdx = langPart.indexOf('?');
    const lang = qIdx >= 0 ? langPart.substring(0, qIdx) : langPart;
    if (lang === 'en' || lang === 'ru') {
      state.currentLang = lang;
    }
    if (qIdx >= 0) {
      const query = langPart.substring(qIdx + 1);
      const match = query.match(/anchor=([^&]+)/);
      state.pendingAnchor = match ? decodeURIComponent(match[1]) : null;
    } else {
      state.pendingAnchor = null;
    }
  }
}

/* ===== Language toggle ===== */
function setupLangToggle() {
  $$('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang === state.currentLang) return;

      state.currentLang = lang;
      $$('.lang-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      updateURL();
      updateI18n();
      renderNav();
      renderResume();
    });
  });
}

function syncLangButtons() {
  $$('.lang-btn').forEach(btn => {
    if (btn.getAttribute('data-lang') === state.currentLang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

/* ===== Mobile sidebar ===== */
function setupSidebar() {
  const toggle = $('#menuToggle');
  const overlay = $('#sidebarOverlay');
  toggle.addEventListener('click', () => {
    state.sidebarOpen ? closeSidebar() : openSidebar();
  });
  overlay.addEventListener('click', closeSidebar);
}

function openSidebar() {
  state.sidebarOpen = true;
  $('#sidebar').classList.add('open');
  $('#sidebarOverlay').classList.add('active');
  $('#menuToggle').classList.add('active');
}

function closeSidebar() {
  state.sidebarOpen = false;
  $('#sidebar').classList.remove('open');
  $('#sidebarOverlay').classList.remove('active');
  $('#menuToggle').classList.remove('active');
}

/* ===== Keyboard ===== */
function setupKeyboard() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.sidebarOpen) closeSidebar();
  });
}

/* ===== Hash change ===== */
function setupHashChange() {
  window.addEventListener('popstate', () => {
    parseURL();
    syncLangButtons();
    updateI18n();
    renderNav();
    renderResume();
  });
}

/* ===== Initialize ===== */
document.addEventListener('DOMContentLoaded', () => {
  setupMarked();
  parseURL();
  syncLangButtons();
  updateI18n();
  setupLangToggle();
  setupSidebar();
  setupKeyboard();
  setupHashChange();
  renderNav();
  renderResume();
});

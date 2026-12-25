const app = document.getElementById("app");
const breadcrumbs = document.getElementById("breadcrumbs");
const navBackBtn = document.getElementById("navBackBtn");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const globalSearch = document.getElementById("globalSearch");
const globalSearchResults = document.getElementById("globalSearchResults");
const scrollTopBtn = document.getElementById("scrollTopBtn");

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {}
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* =========================
   1. DARK / LIGHT THEME
   ========================= */
const SUN_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
const MOON_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

function applyTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  safeStorageSet("theme", next);
  if (themeIcon) {
    themeIcon.innerHTML = next === "dark" ? SUN_SVG : MOON_SVG;
  }
  if (themeToggle) {
    themeToggle.title = next === "dark" ? "Switch to light mode" : "Switch to dark mode";
    themeToggle.setAttribute("aria-pressed", String(next === "dark"));
  }
}

applyTheme(document.documentElement.getAttribute("data-theme") || "light");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

/* =========================
   2. BACK BUTTON (HIDDEN ON HOME)
   ========================= */
let internalNavDepth = 0;
let isGoingBack = false;
let currentRoute = { view: "home" };

function goBack() {
  if (currentRoute.view === "home") return;

  if (internalNavDepth > 0) {
    isGoingBack = true;
    internalNavDepth--;
    window.history.back();
    return;
  }

  if (currentRoute.view === "notes" && currentRoute.subjectKey) {
    window.location.hash = `#subject/${currentRoute.subjectKey}`;
  } else {
    window.location.hash = "";
  }
}

if (navBackBtn) {
  navBackBtn.addEventListener("click", goBack);
}

/* =========================
   3. GLOBAL SEARCH (SINGLE BAR)
   ========================= */
let cachedSearchIndex = null;

function getSearchIndex() {
  if (cachedSearchIndex) return cachedSearchIndex;
  const list = [];
  if (typeof SUBJECTS !== "undefined") {
    Object.entries(SUBJECTS).forEach(([subjectKey, subj]) => {
      [
        { cls: "11", label: "Class XI", chapters: subj.class11 || [] },
        { cls: "12", label: "Class XII", chapters: subj.class12 || [] }
      ].forEach(({ cls, label, chapters }) => {
        chapters.forEach((title, i) => {
          list.push({
            subjectKey,
            subjectName: subj.name,
            accent: subj.accent,
            cls,
            clsLabel: label,
            chNum: i + 1,
            title,
            href: `#notes/${subjectKey}/${cls}/${encodeURIComponent(title)}`,
            searchText: `${subj.name} ${subjectKey} ${label} class ${cls} ch ${i + 1} ${title}`.toLowerCase()
          });
        });
      });
    });
  }
  cachedSearchIndex = list;
  return cachedSearchIndex;
}

let activeSearchIndex = -1;
let currentSearchMatches = [];

function closeSearch() {
  if (!globalSearchResults) return;
  globalSearchResults.hidden = true;
  globalSearchResults.innerHTML = "";
  activeSearchIndex = -1;
  currentSearchMatches = [];
}

function navigateToSearchHref(href) {
  if (!href) return;
  globalSearch.value = "";
  globalSearch.blur();
  closeSearch();
  if (window.location.hash === href) {
    router();
  } else {
    window.location.hash = href;
  }
}

function updateSearchSelection() {
  const items = globalSearchResults.querySelectorAll(".search-item");
  items.forEach((el, idx) => {
    el.classList.toggle("selected", idx === activeSearchIndex);
    if (idx === activeSearchIndex) {
      el.scrollIntoView({ block: "nearest" });
    }
  });
}

function renderSearchResults(query) {
  const q = query.trim();
  if (!q) {
    closeSearch();
    return;
  }

  const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
  currentSearchMatches = getSearchIndex()
    .filter((item) => tokens.every((tok) => item.searchText.includes(tok)))
    .slice(0, 12);

  activeSearchIndex = currentSearchMatches.length ? 0 : -1;

  if (!currentSearchMatches.length) {
    globalSearchResults.innerHTML = `<div class="search-empty">No matching chapters found.</div>`;
    globalSearchResults.hidden = false;
    return;
  }

  globalSearchResults.innerHTML = currentSearchMatches
    .map(
      (m, i) => `
      <a class="search-item${i === 0 ? " selected" : ""}" href="${m.href}" data-idx="${i}">
        <span class="search-dot" style="background:${m.accent}"></span>
        <span class="search-item-main">
          <span class="search-item-title">${escapeHtml(m.title)}</span>
          <span class="search-item-meta">${escapeHtml(m.subjectName)} · ${m.clsLabel} · Ch ${m.chNum}</span>
        </span>
      </a>
    `
    )
    .join("");
  globalSearchResults.hidden = false;
}

if (globalSearch && globalSearchResults) {
  globalSearch.addEventListener("input", (e) => {
    renderSearchResults(e.target.value);
  });

  globalSearch.addEventListener("search", (e) => {
    renderSearchResults(e.target.value);
  });

  globalSearch.addEventListener("focus", (e) => {
    if (e.target.value.trim()) {
      renderSearchResults(e.target.value);
    }
  });

  globalSearch.addEventListener("keydown", (e) => {
    if (globalSearchResults.hidden || !currentSearchMatches.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeSearchIndex = (activeSearchIndex + 1) % currentSearchMatches.length;
      updateSearchSelection();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeSearchIndex = (activeSearchIndex - 1 + currentSearchMatches.length) % currentSearchMatches.length;
      updateSearchSelection();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const chosen = currentSearchMatches[Math.max(0, activeSearchIndex)];
      if (chosen) navigateToSearchHref(chosen.href);
    }
  });

  // Navigate explicitly before clearing dropdown DOM
  globalSearchResults.addEventListener("click", (e) => {
    const link = e.target.closest(".search-item");
    if (!link) return;
    e.preventDefault();
    navigateToSearchHref(link.getAttribute("href"));
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".global-search-wrap")) {
      closeSearch();
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
    e.preventDefault();
    if (globalSearch) globalSearch.focus();
  } else if (e.key === "Escape") {
    closeSearch();
    if (globalSearch) globalSearch.blur();
  }
});

/* =========================
   4. MARKDOWN, MATH & ::: BLOCKS
   ========================= */
function parseMarkdownSegment(md) {
  const codeBlocks = [];
  const mathBlocks = [];

  let text = md.replace(/```[\s\S]*?```|`[^`\n]+`/g, (m) => {
    codeBlocks.push(m);
    return `CODEBLOCKTOKEN${codeBlocks.length - 1}END`;
  });

  text = text.replace(/\\\$/g, "ESCAPEDDOLLARTOKEN");

  text = text.replace(/\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]/g, (m) => {
    mathBlocks.push(m);
    return `MATHBLOCKTOKEN${mathBlocks.length - 1}END`;
  });

  text = text.replace(/\$(?!\s)(?:\\.|[^$\n])+?\$/g, (m) => {
    if (/\s\$$/.test(m)) return m;
    mathBlocks.push(m);
    return `MATHBLOCKTOKEN${mathBlocks.length - 1}END`;
  });

  text = text.replace(/\\\([\s\S]+?\\\)/g, (m) => {
    mathBlocks.push(m);
    return `MATHBLOCKTOKEN${mathBlocks.length - 1}END`;
  });

  text = text.replace(/CODEBLOCKTOKEN(\d+)END/g, (_, i) => codeBlocks[i]);

  let html = marked.parse(text);

  html = html.replace(/MATHBLOCKTOKEN(\d+)END/g, (_, i) =>
    mathBlocks[i].replace(/</g, "&lt;").replace(/>/g, "&gt;")
  );

  html = html.replace(/ESCAPEDDOLLARTOKEN/g, "$");
  return html;
}

function renderMarkdownWithMath(md) {
  let text = md
    .replace(/\r\n/g, "\n")
    .replace(/&nbsp;/g, " ")
    .replace(/\\limits_\{\}/g, "");

  const containers = [];
  const calloutTypes = new Set(["info", "tip", "warning", "danger", "note"]);

  text = text.replace(
    /:::\s*([a-zA-Z0-9_-]+)?[ \t]*([\s\S]*?)\s*:::/g,
    (_, rawType, content) => {
      const keyword = (rawType || "details").toLowerCase();
      let body = (content || "").trim();

      if (calloutTypes.has(keyword)) {
        let title = keyword.charAt(0).toUpperCase() + keyword.slice(1);
        const nlIdx = body.indexOf("\n");

        if (nlIdx !== -1 && nlIdx <= 85 && !/^[-*1-9]/.test(body)) {
          title = body.slice(0, nlIdx).trim() || title;
          body = body.slice(nlIdx + 1).trim();
        } else if (body.includes("$$")) {
          const mathIdx = body.indexOf("$$");
          const candidate = body.slice(0, mathIdx).trim();
          if (candidate && candidate.length <= 85) {
            title = candidate;
            body = body.slice(mathIdx).trim();
          }
        }

        const innerHtml = parseMarkdownSegment(body);
        const blockHtml = `
          <div class="callout callout-${keyword}">
            <div class="callout-title">${escapeHtml(title)}</div>
            <div class="callout-body">${innerHtml}</div>
          </div>
        `;
        containers.push(blockHtml);
        return `\n\nCONTAINERTOKEN${containers.length - 1}END\n\n`;
      }

      // Hidden solution / spoiler / details block (collapsed until clicked)
      let summary = "Show Solution";
      const isExplicitToggle = /^(details|solution|spoiler|answer|hint)$/i.test(keyword);

      if (!isExplicitToggle && rawType) {
        body = `${rawType} ${body}`.trim();
      }

      const showSolMatch = body.match(/^(Show\s+Solution|Solution|Hint|Answer)\b[:\s-]*/i);
      const nlIdx = body.indexOf("\n");

      if (showSolMatch) {
        summary = showSolMatch[1].trim();
        body = body.slice(showSolMatch[0].length).trim();
      } else if (nlIdx !== -1 && nlIdx <= 65 && !/^[-*1-9!$]/.test(body)) {
        summary = body.slice(0, nlIdx).trim() || "Show Solution";
        body = body.slice(nlIdx + 1).trim();
      }

      const innerHtml = parseMarkdownSegment(body);
      const blockHtml = `
        <details class="solution-box">
          <summary>${escapeHtml(summary)}</summary>
          <div class="solution-body">${innerHtml}</div>
        </details>
      `;
      containers.push(blockHtml);
      return `\n\nCONTAINERTOKEN${containers.length - 1}END\n\n`;
    }
  );

  let html = parseMarkdownSegment(text);

  html = html.replace(
    /<p>CONTAINERTOKEN(\d+)END<\/p>|CONTAINERTOKEN(\d+)END/g,
    (_, i1, i2) => containers[i1 ?? i2]
  );

  return html;
}

function fixImagePaths(container, baseDir, chapterName) {
  container.querySelectorAll("img").forEach((img) => {
    const rawSrc = img.getAttribute("src");
    if (!rawSrc || /^(https?:|data:)/i.test(rawSrc)) return;

    let decodedSrc = rawSrc;
    try {
      decodedSrc = decodeURIComponent(rawSrc);
    } catch {}

    const fileName = decodedSrc.split("/").pop();
    const resolvedPath = `${baseDir}/${encodeURIComponent(chapterName)}/${encodeURIComponent(fileName)}`;

    img.setAttribute("src", resolvedPath);
    img.setAttribute("loading", "lazy");

    img.onerror = () => {
      const note = document.createElement("div");
      note.className = "img-missing";
      note.textContent = `Image pending — upload "${fileName}" to ${baseDir}/${chapterName}/`;
      img.replaceWith(note);
    };
  });
}

async function typesetMath(elements) {
  const targets = elements.filter(Boolean);
  if (!targets.length) return;

  const run = async () => {
    if (window.MathJax && window.MathJax.typesetPromise) {
      if (window.MathJax.typesetClear) {
        window.MathJax.typesetClear(targets);
      }
      await window.MathJax.typesetPromise(targets);
    }
  };

  if (window.MathJax && window.MathJax.typesetPromise) {
    await run();
  } else {
    for (let i = 0; i < 25; i++) {
      await new Promise((r) => setTimeout(r, 150));
      if (window.MathJax && window.MathJax.typesetPromise) {
        await run();
        break;
      }
    }
  }
}

/* =========================
   5. TABLE OF CONTENTS SIDEBAR (WITH MARKDOWN + MATH)
   ========================= */
let tocScrollCleanup = null;

function clearTocListener() {
  if (tocScrollCleanup) {
    tocScrollCleanup();
    tocScrollCleanup = null;
  }
}

function getCleanHeadingHtml(headingEl) {
  const clone = headingEl.cloneNode(true);
  clone.querySelectorAll("a").forEach((a) => {
    a.replaceWith(...a.childNodes);
  });
  return clone.innerHTML.trim();
}

function buildTableOfContents(articleEl, tocNavEl, tocAsideEl) {
  clearTocListener();

  let headings = Array.from(articleEl.querySelectorAll("h2, h3"));
  if (!headings.length) {
    headings = Array.from(articleEl.querySelectorAll("h1"));
  }

  if (!headings.length) {
    tocAsideEl.hidden = true;
    return;
  }

  tocAsideEl.hidden = false;

  const items = headings.map((h, i) => {
    const slug = h.textContent
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const id = `sec-${i}-${slug || "section"}`;
    h.id = id;
    return { id, html: getCleanHeadingHtml(h), level: h.tagName.toLowerCase() };
  });

  tocNavEl.innerHTML = items
    .map(
      (item) => `
      <a href="#${item.id}" data-target="${item.id}" class="toc-link toc-${item.level}">
        ${item.html}
      </a>
    `
    )
    .join("");

  const links = Array.from(tocNavEl.querySelectorAll(".toc-link"));

  tocNavEl.addEventListener("click", (e) => {
    const link = e.target.closest(".toc-link");
    if (!link) return;
    e.preventDefault();
    const target = document.getElementById(link.dataset.target);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      tocAsideEl.classList.remove("mobile-open");
    }
  });

  let ticking = false;
  const updateActive = () => {
    let activeId = items[0].id;
    for (const h of headings) {
      if (h.getBoundingClientRect().top <= 130) {
        activeId = h.id;
      } else {
        break;
      }
    }
    links.forEach((a) => {
      a.classList.toggle("active", a.dataset.target === activeId);
    });
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateActive);
      ticking = true;
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  updateActive();

  tocScrollCleanup = () => window.removeEventListener("scroll", onScroll);
}

/* =========================
   6. VIEWS
   ========================= */
function renderHome() {
  clearTocListener();
  currentRoute = { view: "home" };
  app.className = "container";

  if (navBackBtn) navBackBtn.hidden = true;
  breadcrumbs.innerHTML = "";
  document.title = "NCERT Study Notes";

  const cards = Object.entries(SUBJECTS)
    .map(([key, subj]) => {
      const total = subj.class11.length + subj.class12.length;
      return `
        <a href="#subject/${key}" class="subject-card" style="--accent: ${subj.accent}">
          <div class="subject-bar"></div>
          <h2>${subj.name}</h2>
          <p>${subj.tagline}</p>
          <span class="badge">${total} Chapters (XI &amp; XII)</span>
        </a>
      `;
    })
    .join("");

  app.innerHTML = `
    <section class="hero">
      <h1>Class XI &amp; XII NCERT Notes</h1>
      <p>Select a subject below or use the search bar above to jump straight to any chapter.</p>
    </section>
    <section class="subject-grid">${cards}</section>
  `;
}

function renderSubject(subjectKey) {
  clearTocListener();
  const subj = SUBJECTS[subjectKey];
  if (!subj) return renderHome();

  currentRoute = { view: "subject", subjectKey };
  app.className = "container";
  if (navBackBtn) navBackBtn.hidden = false;

  document.title = `${subj.name} — NCERT Notes`;
  breadcrumbs.innerHTML = `<span class="crumb-sep">/</span> <span>${escapeHtml(subj.name)}</span>`;

  const buildList = (chapters, cls) =>
    chapters
      .map(
        (ch, i) => `
        <a class="chapter-card" href="#notes/${subjectKey}/${cls}/${encodeURIComponent(ch)}">
          <span class="ch-num">Ch ${i + 1}</span>
          <span class="ch-title">${escapeHtml(ch)}</span>
          <span class="ch-arrow">→</span>
        </a>
      `
      )
      .join("");

  app.innerHTML = `
    <div class="page-head" style="--accent: ${subj.accent}">
      <h1>${escapeHtml(subj.name)}</h1>
    </div>

    <section class="class-section" data-section="11">
      <h2 class="section-title">Class XI</h2>
      <div class="chapter-grid">${buildList(subj.class11, "11")}</div>
    </section>

    <section class="class-section" data-section="12">
      <h2 class="section-title">Class XII</h2>
      <div class="chapter-grid">${buildList(subj.class12, "12")}</div>
    </section>
  `;
}

async function renderNotes(subjectKey, cls, chapterName) {
  const subj = SUBJECTS[subjectKey];
  if (!subj || (cls !== "11" && cls !== "12")) return renderHome();

  currentRoute = { view: "notes", subjectKey, cls, chapterName };
  app.className = "container container-wide";
  if (navBackBtn) navBackBtn.hidden = false;

  const chapterList = cls === "11" ? subj.class11 : subj.class12;
  const idx = chapterList.indexOf(chapterName);
  const baseDir = `notes/${subjectKey}/class-${cls}`;
  const mdPath = `${baseDir}/${encodeURIComponent(chapterName)}.md`;
  const prettyMdPath = `${baseDir}/${chapterName}.md`;
  const prettyImgDir = `${baseDir}/${chapterName}/`;

  document.title = `${chapterName} — ${subj.name}`;
  breadcrumbs.innerHTML = `
    <span class="crumb-sep">/</span>
    <a href="#subject/${subjectKey}">${escapeHtml(subj.name)}</a>
    <span class="crumb-sep">/</span>
    <span>Class ${cls === "11" ? "XI" : "XII"}</span>
  `;

  const prevCh = idx > 0 ? chapterList[idx - 1] : null;
  const nextCh = idx >= 0 && idx < chapterList.length - 1 ? chapterList[idx + 1] : null;

  app.innerHTML = `
    <div class="notes-layout" style="--accent: ${subj.accent}">
      <aside id="tocSidebar" class="toc-sidebar" hidden>
        <button id="tocMobileToggle" class="toc-mobile-toggle" type="button">
          <span>Table of Contents</span>
          <span class="toc-chevron">▾</span>
        </button>
        <div class="toc-panel">
          <div class="toc-heading">On this page</div>
          <nav id="tocNav" class="toc-nav" aria-label="Table of contents"></nav>
        </div>
      </aside>

      <div class="notes-main">
        <div class="notes-header">
          <div class="notes-top-actions">
            <span class="meta-pill">${escapeHtml(subj.name)} · Class ${cls === "11" ? "XI" : "XII"}${idx >= 0 ? ` · Chapter ${idx + 1}` : ""}</span>
            <button id="toggleAllSolutions" class="pill-btn" type="button" hidden>Reveal All Solutions</button>
          </div>
          <h1>${escapeHtml(chapterName)}</h1>
        </div>

        <article id="markdown-output" class="markdown-body">
          <p class="loading">Loading notes...</p>
        </article>

        <div class="pager">
          ${prevCh ? `<a class="pager-btn" href="#notes/${subjectKey}/${cls}/${encodeURIComponent(prevCh)}">← ${escapeHtml(prevCh)}</a>` : `<span></span>`}
          ${nextCh ? `<a class="pager-btn" href="#notes/${subjectKey}/${cls}/${encodeURIComponent(nextCh)}">${escapeHtml(nextCh)} →</a>` : `<span></span>`}
        </div>
      </div>
    </div>
  `;

  const output = document.getElementById("markdown-output");
  const tocSidebar = document.getElementById("tocSidebar");
  const tocNav = document.getElementById("tocNav");
  const tocMobileToggle = document.getElementById("tocMobileToggle");
  const toggleAllBtn = document.getElementById("toggleAllSolutions");

  tocMobileToggle.addEventListener("click", () => {
    tocSidebar.classList.toggle("mobile-open");
  });

  try {
    const res = await fetch(`${mdPath}?v=${Date.now()}`);
    if (!res.ok) throw new Error("NOT_FOUND");

    const markdown = await res.text();
    output.innerHTML = renderMarkdownWithMath(markdown);
    fixImagePaths(output, baseDir, chapterName);
    buildTableOfContents(output, tocNav, tocSidebar);

    const solutionBoxes = Array.from(output.querySelectorAll("details"));
    if (solutionBoxes.length > 0) {
      toggleAllBtn.hidden = false;
      let allOpen = false;
      toggleAllBtn.addEventListener("click", () => {
        allOpen = !allOpen;
        solutionBoxes.forEach((d) => (d.open = allOpen));
        toggleAllBtn.textContent = allOpen ? "Hide All Solutions" : "Reveal All Solutions";
      });
    }

    // Typeset LaTeX in BOTH the notes body AND the TOC sidebar
    await typesetMath([output, tocNav]);
  } catch (err) {
    tocSidebar.hidden = true;
    output.innerHTML = `
      <div class="empty-state">
        <h3>Notes not uploaded yet</h3>
        <p>Drop your Markdown file and images folder into your GitHub repo at:</p>
        <pre><code>Markdown file: ${escapeHtml(prettyMdPath)}
Photos folder: ${escapeHtml(prettyImgDir)}</code></pre>
        <p>Once committed, refresh this page and the notes will appear automatically.</p>
      </div>
    `;
  }
}

/* =========================
   7. ROUTER & SCROLL TOP
   ========================= */
let isFirstLoad = true;

function router() {
  if (!isFirstLoad) {
    if (isGoingBack) {
      isGoingBack = false;
    } else {
      internalNavDepth++;
    }
  }
  isFirstLoad = false;

  const hash = decodeURIComponent(window.location.hash.replace(/^#\/?/, ""));
  window.scrollTo(0, 0);

  if (!hash) {
    renderHome();
    return;
  }

  const parts = hash.split("/");
  if (parts[0] === "subject" && parts[1]) {
    renderSubject(parts[1]);
  } else if (parts[0] === "notes" && parts[1] && parts[2] && parts[3]) {
    const chapterName = parts.slice(3).join("/");
    renderNotes(parts[1], parts[2], chapterName);
  } else {
    renderHome();
  }
}

window.addEventListener(
  "scroll",
  () => {
    if (scrollTopBtn) {
      scrollTopBtn.hidden = window.scrollY < 450;
    }
  },
  { passive: true }
);

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

window.addEventListener("hashchange", router);
if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", router);
} else {
  router();
}

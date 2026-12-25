const app = document.getElementById("app");
const breadcrumbs = document.getElementById("breadcrumbs");
const navBackBtn = document.getElementById("navBackBtn");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const globalSearch = document.getElementById("globalSearch");
const globalSearchResults = document.getElementById("globalSearchResults");
const scrollTopBtn = document.getElementById("scrollTopBtn");

/* =========================
   1. DARK / LIGHT THEME
   ========================= */
const SUN_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
const MOON_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  themeIcon.innerHTML = theme === "dark" ? SUN_SVG : MOON_SVG;
  themeToggle.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
}

applyTheme(document.documentElement.getAttribute("data-theme") || "light");

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

/* =========================
   2. BACK BUTTON NAVIGATION
   ========================= */
let internalNavCount = 0;
let isNavigatingBack = false;
let currentRoute = { view: "home" };

function goBack() {
  if (internalNavCount > 0) {
    isNavigatingBack = true;
    internalNavCount--;
    window.history.back();
    return;
  }
  // Smart fallback if user opened a deep link directly
  if (currentRoute.view === "notes") {
    window.location.hash = `#subject/${currentRoute.subjectKey}`;
  } else {
    window.location.hash = "";
  }
}

navBackBtn.addEventListener("click", goBack);

/* =========================
   3. GLOBAL SEARCH INDEX
   ========================= */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const SEARCH_INDEX = [];
Object.entries(SUBJECTS).forEach(([subjectKey, subj]) => {
  [
    { cls: "11", label: "Class XI", list: subj.class11 },
    { cls: "12", label: "Class XII", list: subj.class12 }
  ].forEach(({ cls, label, list }) => {
    list.forEach((title, i) => {
      SEARCH_INDEX.push({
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

function searchChapters(query) {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  return SEARCH_INDEX.filter((item) => tokens.every((tok) => item.searchText.includes(tok))).slice(0, 12);
}

function renderSearchDropdown(query, dropdownEl) {
  const q = query.trim();
  if (!q) {
    dropdownEl.classList.add("hidden");
    dropdownEl.innerHTML = "";
    return;
  }

  const matches = searchChapters(q);
  if (!matches.length) {
    dropdownEl.innerHTML = `<div class="search-empty">No matching chapters found.</div>`;
    dropdownEl.classList.remove("hidden");
    return;
  }

  dropdownEl.innerHTML = matches
    .map(
      (m) => `
      <a class="search-item" href="${m.href}">
        <span class="search-dot" style="background:${m.accent}"></span>
        <span class="search-item-main">
          <span class="search-item-title">${escapeHtml(m.title)}</span>
          <span class="search-item-meta">${escapeHtml(m.subjectName)} · ${m.clsLabel} · Ch ${m.chNum}</span>
        </span>
      </a>
    `
    )
    .join("");
  dropdownEl.classList.remove("hidden");
}

globalSearch.addEventListener("input", (e) => {
  renderSearchDropdown(e.target.value, globalSearchResults);
});

globalSearch.addEventListener("focus", (e) => {
  if (e.target.value.trim()) {
    renderSearchDropdown(e.target.value, globalSearchResults);
  }
});

globalSearchResults.addEventListener("click", () => {
  globalSearchResults.classList.add("hidden");
  globalSearch.value = "";
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".global-search-wrap")) {
    globalSearchResults.classList.add("hidden");
  }
});

// Press "/" to focus search, "Escape" to close
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
    e.preventDefault();
    globalSearch.focus();
  } else if (e.key === "Escape") {
    globalSearchResults.classList.add("hidden");
    globalSearch.blur();
  }
});

/* =========================
   4. MARKDOWN, MATH & ::: CONTAINERS
   ========================= */
function parseMarkdownSegment(md) {
  const codeBlocks = [];
  const mathBlocks = [];

  let text = md.replace(/```[\s\S]*?```|`[^`\n]+`/g, (m) => {
    codeBlocks.push(m);
    return `CODEBLOCKTOKEN${codeBlocks.length - 1}END`;
  });

  // Escape literal \$ without regex lookbehind (iOS Safari compatible)
  text = text.replace(/\\\$/g, "ESCAPEDDOLLARTOKEN");

  // Protect display math ($$...$$ and \[...\])
  text = text.replace(/\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]/g, (m) => {
    mathBlocks.push(m);
    return `MATHBLOCKTOKEN${mathBlocks.length - 1}END`;
  });

  // Protect inline math ($...$ and \(...\))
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

// Parses ::: details / ::: solution / ::: spoiler (hidden until clicked)
// and ::: info / ::: tip / ::: warning / ::: danger / ::: note (callouts)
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

      // Hidden solution / spoiler / details block (closed by default)
      let summary = "Show Solution";
      const isExplicitToggle = /^(details|solution|spoiler|answer|hint)$/i.test(keyword);

      if (!isExplicitToggle && rawType) {
        // Handles arbitrary ::: CustomTitle ... ::: as hidden toggle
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

// Maps relative image paths (including ../../../public/images/...) to chapter folder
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

/* =========================
   5. TABLE OF CONTENTS SIDEBAR
   ========================= */
let tocScrollCleanup = null;

function buildTableOfContents(articleEl, tocNavEl, tocAsideEl) {
  if (tocScrollCleanup) {
    tocScrollCleanup();
    tocScrollCleanup = null;
  }

  let headings = Array.from(articleEl.querySelectorAll("h2, h3"));
  if (!headings.length) {
    headings = Array.from(articleEl.querySelectorAll("h1"));
  }

  if (!headings.length) {
    tocAsideEl.classList.add("hidden");
    return;
  }

  tocAsideEl.classList.remove("hidden");

  const items = headings.map((h, i) => {
    const slug = h.textContent
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const id = `sec-${i}-${slug || "section"}`;
    h.id = id;
    return { id, text: h.textContent.trim(), level: h.tagName.toLowerCase() };
  });

  tocNavEl.innerHTML = items
    .map(
      (item) => `
      <a href="#${item.id}" data-target="${item.id}" class="toc-link toc-${item.level}">
        ${escapeHtml(item.text)}
      </a>
    `
    )
    .join("");

  const links = Array.from(tocNavEl.querySelectorAll(".toc-link"));

  tocNavEl.addEventListener("click", (e) => {
    const link = e.target.closest(".toc-link");
    if (!link) return;
    e.preventDefault(); // Prevent hashchange from breaking page router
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
   6. VIEWS (HOME / SUBJECT / NOTES)
   ========================= */
function renderHome() {
  if (tocScrollCleanup) {
    tocScrollCleanup();
    tocScrollCleanup = null;
  }

  currentRoute = { view: "home" };
  app.className = "container";
  navBackBtn.classList.add("hidden");
  breadcrumbs.innerHTML = `<span>Home</span>`;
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
      <p>Select a subject or search directly for any chapter.</p>
      <div class="hero-search-wrap">
        <input id="heroSearch" class="hero-search-input" type="search" placeholder="Search any chapter across Physics, Chemistry, Maths & Biology..." autocomplete="off" />
        <div id="heroSearchResults" class="search-dropdown hidden"></div>
      </div>
    </section>
    <section class="subject-grid">${cards}</section>
  `;

  const heroSearch = document.getElementById("heroSearch");
  const heroResults = document.getElementById("heroSearchResults");

  heroSearch.addEventListener("input", (e) => {
    renderSearchDropdown(e.target.value, heroResults);
  });

  heroSearch.addEventListener("focus", (e) => {
    if (e.target.value.trim()) renderSearchDropdown(e.target.value, heroResults);
  });

  heroResults.addEventListener("click", () => {
    heroResults.classList.add("hidden");
  });

  document.addEventListener(
    "click",
    (e) => {
      if (!e.target.closest(".hero-search-wrap") && heroResults) {
        heroResults.classList.add("hidden");
      }
    },
    { passive: true }
  );
}

function renderSubject(subjectKey) {
  if (tocScrollCleanup) {
    tocScrollCleanup();
    tocScrollCleanup = null;
  }

  const subj = SUBJECTS[subjectKey];
  if (!subj) return renderHome();

  currentRoute = { view: "subject", subjectKey };
  app.className = "container";
  navBackBtn.classList.remove("hidden");
  document.title = `${subj.name} — NCERT Notes`;
  breadcrumbs.innerHTML = `
    <a href="#">Home</a> <span>/</span> <span>${subj.name}</span>
  `;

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
      <div class="page-head-row">
        <h1>${subj.name}</h1>
        <input id="chapterFilter" class="search-input" type="search" placeholder="Filter ${subj.name} chapters..." />
      </div>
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

  const filterInput = document.getElementById("chapterFilter");
  filterInput.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll(".chapter-card").forEach((card) => {
      const title = card.querySelector(".ch-title").textContent.toLowerCase();
      card.style.display = title.includes(q) ? "" : "none";
    });
  });
}

async function renderNotes(subjectKey, cls, chapterName) {
  const subj = SUBJECTS[subjectKey];
  if (!subj || (cls !== "11" && cls !== "12")) return renderHome();

  currentRoute = { view: "notes", subjectKey, cls, chapterName };
  app.className = "container container-wide";
  navBackBtn.classList.remove("hidden");

  const chapterList = cls === "11" ? subj.class11 : subj.class12;
  const idx = chapterList.indexOf(chapterName);
  const baseDir = `notes/${subjectKey}/class-${cls}`;
  const mdPath = `${baseDir}/${encodeURIComponent(chapterName)}.md`;
  const prettyMdPath = `${baseDir}/${chapterName}.md`;
  const prettyImgDir = `${baseDir}/${chapterName}/`;

  document.title = `${chapterName} — ${subj.name}`;
  breadcrumbs.innerHTML = `
    <a href="#">Home</a> <span>/</span>
    <a href="#subject/${subjectKey}">${subj.name}</a> <span>/</span>
    <span>Class ${cls === "11" ? "XI" : "XII"}</span>
  `;

  const prevCh = idx > 0 ? chapterList[idx - 1] : null;
  const nextCh = idx >= 0 && idx < chapterList.length - 1 ? chapterList[idx + 1] : null;

  app.innerHTML = `
    <div class="notes-layout" style="--accent: ${subj.accent}">
      <aside id="tocSidebar" class="toc-sidebar hidden">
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
            <span class="meta-pill">${subj.name} · Class ${cls === "11" ? "XI" : "XII"}${idx >= 0 ? ` · Chapter ${idx + 1}` : ""}</span>
            <button id="toggleAllSolutions" class="pill-btn hidden" type="button">Reveal All Solutions</button>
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

    // Enable "Reveal / Hide All Solutions" button if chapter has hidden solutions
    const solutionBoxes = Array.from(output.querySelectorAll("details"));
    if (solutionBoxes.length > 0) {
      toggleAllBtn.classList.remove("hidden");
      let allOpen = false;
      toggleAllBtn.addEventListener("click", () => {
        allOpen = !allOpen;
        solutionBoxes.forEach((d) => (d.open = allOpen));
        toggleAllBtn.textContent = allOpen ? "Hide All Solutions" : "Reveal All Solutions";
      });
    }

    if (window.MathJax && window.MathJax.typesetPromise) {
      await MathJax.typesetPromise([output]);
    }
  } catch (err) {
    tocSidebar.classList.add("hidden");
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
   7. ROUTER & SCROLL-TO-TOP
   ========================= */
let isFirstLoad = true;

function router() {
  if (!isFirstLoad) {
    if (isNavigatingBack) {
      isNavigatingBack = false;
    } else {
      internalNavCount++;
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

window.addEventListener("scroll", () => {
  scrollTopBtn.classList.toggle("hidden", window.scrollY < 450);
}, { passive: true });

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", router);

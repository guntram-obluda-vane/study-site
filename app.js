const app = document.getElementById("app");
const breadcrumbs = document.getElementById("breadcrumbs");

function encodePath(path) {
  return path
    .split("/")
    .map((seg) => {
      try {
        return encodeURIComponent(decodeURIComponent(seg));
      } catch {
        return encodeURIComponent(seg);
      }
    })
    .join("/");
}

// Protects LaTeX ($...$, $$...$$) from being altered by Marked.js
function renderMarkdownWithMath(md) {
  const codeBlocks = [];
  const mathBlocks = [];

  let text = md.replace(/```[\s\S]*?```|`[^`\n]+`/g, (m) => {
    codeBlocks.push(m);
    return `CODEBLOCKTOKEN${codeBlocks.length - 1}END`;
  });

  text = text.replace(/\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]/g, (m) => {
    mathBlocks.push(m);
    return `MATHBLOCKTOKEN${mathBlocks.length - 1}END`;
  });

  text = text.replace(/(?<!\\)\$(?!\s)(?:\\.|[^$\n])+?(?<!\s)\$|\\\([\s\S]+?\\\)/g, (m) => {
    mathBlocks.push(m);
    return `MATHBLOCKTOKEN${mathBlocks.length - 1}END`;
  });

  text = text.replace(/CODEBLOCKTOKEN(\d+)END/g, (_, i) => codeBlocks[i]);

  let html = marked.parse(text);

  html = html.replace(/MATHBLOCKTOKEN(\d+)END/g, (_, i) =>
    mathBlocks[i].replace(/</g, "&lt;").replace(/>/g, "&gt;")
  );

  return html;
}

// Rewrites relative image paths inside Markdown to point into the chapter's folder
function fixImagePaths(container, baseDir, chapterName) {
  container.querySelectorAll("img").forEach((img) => {
    const rawSrc = img.getAttribute("src");
    if (!rawSrc || /^(https?:|data:|\/)/i.test(rawSrc)) return;

    let cleanSrc = rawSrc.replace(/^\.\//, "");
    let decodedSrc = cleanSrc;
    try {
      decodedSrc = decodeURIComponent(cleanSrc);
    } catch {}

    let resolvedPath;
    if (decodedSrc.startsWith(chapterName + "/")) {
      // Example in .md: ![fig](Units and Measurements/fig1.png)
      resolvedPath = `${baseDir}/${encodePath(decodedSrc)}`;
    } else if (!decodedSrc.includes("/")) {
      // Example in .md: ![fig](fig1.png) -> auto-looks inside chapter photo folder
      resolvedPath = `${baseDir}/${encodeURIComponent(chapterName)}/${encodeURIComponent(decodedSrc)}`;
    } else {
      // Any other relative subfolder inside notes/<subject>/class-XX/
      resolvedPath = `${baseDir}/${encodePath(decodedSrc)}`;
    }

    img.setAttribute("src", resolvedPath);
    img.setAttribute("loading", "lazy");

    img.onerror = () => {
      const note = document.createElement("div");
      note.className = "img-missing";
      note.textContent = `Image not found: ${resolvedPath}`;
      img.replaceWith(note);
    };
  });
}

// 1 & 2. Front Landing Page (4 Subjects)
function renderHome() {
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
      <p>Select a subject to browse chapter-wise notes and diagrams.</p>
    </section>
    <section class="subject-grid">${cards}</section>
  `;
}

// 3. Subject Page (Class XI & Class XII Chapter Lists)
function renderSubject(subjectKey) {
  const subj = SUBJECTS[subjectKey];
  if (!subj) return renderHome();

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
          <span class="ch-title">${ch}</span>
          <span class="ch-arrow">→</span>
        </a>
      `
      )
      .join("");

  app.innerHTML = `
    <div class="page-head" style="--accent: ${subj.accent}">
      <a href="#" class="back-btn">← All Subjects</a>
      <h1>${subj.name}</h1>
      <input id="chapterFilter" class="search-input" type="search" placeholder="Filter ${subj.name} chapters..." />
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

// 4 & 5. Chapter Notes Page (Fetches .md + Photos from notes/)
async function renderNotes(subjectKey, cls, chapterName) {
  const subj = SUBJECTS[subjectKey];
  if (!subj || (cls !== "11" && cls !== "12")) return renderHome();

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
    <div class="notes-header" style="--accent: ${subj.accent}">
      <a href="#subject/${subjectKey}" class="back-btn">← Back to ${subj.name}</a>
      <span class="meta-pill">${subj.name} · Class ${cls === "11" ? "XI" : "XII"}${idx >= 0 ? ` · Chapter ${idx + 1}` : ""}</span>
      <h1>${chapterName}</h1>
    </div>
    <article id="markdown-output" class="markdown-body">
      <p class="loading">Loading notes...</p>
    </article>
    <div class="pager">
      ${prevCh ? `<a class="pager-btn" href="#notes/${subjectKey}/${cls}/${encodeURIComponent(prevCh)}">← ${prevCh}</a>` : `<span></span>`}
      ${nextCh ? `<a class="pager-btn" href="#notes/${subjectKey}/${cls}/${encodeURIComponent(nextCh)}">${nextCh} →</a>` : `<span></span>`}
    </div>
  `;

  const output = document.getElementById("markdown-output");

  try {
    // ?v=Date.now() ensures live updates show immediately without stale cache
    const res = await fetch(`${mdPath}?v=${Date.now()}`);
    if (!res.ok) throw new Error("NOT_FOUND");

    const markdown = await res.text();
    output.innerHTML = renderMarkdownWithMath(markdown);
    fixImagePaths(output, baseDir, chapterName);

    if (window.MathJax && window.MathJax.typesetPromise) {
      await MathJax.typesetPromise([output]);
    }
  } catch (err) {
    output.innerHTML = `
      <div class="empty-state">
        <h3>Notes not uploaded yet</h3>
        <p>Drop your Markdown file and images folder into your GitHub repo at:</p>
        <pre><code>Markdown file: ${prettyMdPath}
Photos folder: ${prettyImgDir}</code></pre>
        <p>Once committed, refresh this page and the notes will appear automatically.</p>
      </div>
    `;
  }
}

// URL Hash Router
function router() {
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

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", router);

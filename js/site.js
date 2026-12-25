/* ==========================================================================
   Menu bar and footer, shared by every page.
   To add / rename / reorder a tab, edit MENU below (one place for all pages).
   ========================================================================== */

const MENU = [
  { label: "CV", href: "cv.html" },
  { label: "About", children: [
      { label: "My journey", href: "journey.html", note: "From Dong Nai/Saigon to Stockholm" },
      // hidden for now (pages still exist); to show again, remove the // at the start of the line
      // { label: "A dog lover", href: "dogs.html", note: "Marie, and the dogs I helped in Taiwan" },
      // { label: "My hobbies", href: "hobbies.html", note: "Stand-up comedy, cooking, hiking" },
    ] },
  { label: "Research", href: "research.html" },
  // collaborators page hidden for now; to bring the drop-down back, use these 3 lines instead of the one above:
  // { label: "Research", children: [
  //     { label: "Research", href: "research.html", note: "What I work on, and selected papers" },
  //     { label: "My Mentors/Collaborators", href: "collaborators.html", note: "The people I learn from and work with" } ] },
  { label: "Publications", href: "publications.html" },
  { label: "Talks", href: "talks.html" },
  { label: "Mentoring", href: "mentoring.html" },
  { label: "Outreach & Press", href: "outreach.html" },
  { label: "Blog", href: "blog.html" },
  { label: "Contact", href: "contact.html" },
];

const FOOTER = `
  <div class="wrap footer-grid">
    <p><strong>Thong Nguyen</strong><br>
      Fysikum, Stockholm University, Roslagstullsbacken 21A, 106 91 Stockholm, Sweden<br>
      <a href="mailto:thong.nguyen@fysik.su.se">thong.nguyen@fysik.su.se</a></p>
    <p class="footer-links">
      <a href="https://inspirehep.net/authors/2142152">INSPIRE</a>
      <a href="https://scholar.google.com/citations?user=ibOam0UAAAAJ">Google Scholar</a>
      <a href="https://orcid.org/0000-0002-8460-0219">ORCID</a>
      <a href="https://github.com/thongtqnguyen">GitHub</a>
      <a href="https://www.linkedin.com/in/thong-t-q-nguyen-bb83521b8/">LinkedIn</a><br>
      <span>Updated December 2026</span></p>
  </div>`;

/* ---------- build the bar (no need to edit below) ---------- */
// Pages in a sub-folder (blog/...) load this script with data-root="../" so links still work.
const ROOT = (document.currentScript && document.currentScript.dataset.root) || "";
(function () {
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const inBlog = /\/blog\/[^/]+$/.test(location.pathname);
  const isHere = (href) => href.toLowerCase() === here || (inBlog && href === "blog.html");
  const esc = (s) => s.replace(/&/g, "&amp;");

  const items = MENU.map((item, i) => {
    if (!item.children) {
      const cur = isHere(item.href) ? ' aria-current="page"' : "";
      return `<li><a class="tab" href="${ROOT}${item.href}"${cur}>${esc(item.label)}</a></li>`;
    }
    const active = item.children.some((c) => isHere(c.href)) ? " active" : "";
    const subs = item.children.map((c) => {
      const cur = isHere(c.href) ? ' aria-current="page"' : "";
      return `<li><a href="${ROOT}${c.href}"${cur}><span class="sub-label">${esc(c.label)}</span>` +
             `<span class="sub-note">${esc(c.note || "")}</span></a></li>`;
    }).join("");
    return `<li class="has-sub${active}">
        <button class="tab" type="button" aria-expanded="false" aria-controls="sub${i}">${esc(item.label)}<span class="caret" aria-hidden="true"></span></button>
        <ul class="sub" id="sub${i}">${subs}</ul></li>`;
  }).join("");

  const header = document.getElementById("site-header");
  header.className = "bar";
  header.innerHTML = `
    <div class="wrap bar-inner">
      <a class="home" href="${ROOT}index.html"${isHere("index.html") ? ' aria-current="page"' : ""}>Thong Nguyen</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-menu">Menu</button>
      <nav aria-label="Main"><ul class="tabs" id="main-menu">${items}</ul></nav>
    </div>`;

  const footer = document.getElementById("site-footer");
  if (footer) { footer.className = "site-footer"; footer.innerHTML = FOOTER; }

  // drop-downs: click / tap to open, Escape or click outside to close
  const subs = header.querySelectorAll(".has-sub");
  const closeAll = (except) => subs.forEach((li) => {
    if (li !== except) { li.classList.remove("open"); li.querySelector("button").setAttribute("aria-expanded", "false"); }
  });
  subs.forEach((li) => {
    const btn = li.querySelector("button");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = !li.classList.contains("open");
      closeAll(li);
      li.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  document.addEventListener("click", () => closeAll());
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });

  // phone: Menu button shows / hides the whole list
  const toggle = header.querySelector(".menu-toggle");
  const list = header.querySelector(".tabs");
  toggle.addEventListener("click", () => {
    const open = !list.classList.contains("show");
    list.classList.toggle("show", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
})();

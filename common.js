/* Builds the header/navigation on every page — edit the menu here once. */
const PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="280"><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" fill="#aaa" font-family="sans-serif" font-size="18" text-anchor="middle">Add image</text></svg>');
const FALLBACK = `onerror="this.onerror=null;this.src=PLACEHOLDER"`;

(function () {
  const pages = [
    ["index.html", "About"], ["publications.html", "Publications"], ["research.html", "Research"],
    ["awards.html", "Awards"], ["project.html", "Project"], ["hobbies.html", "Hobbies"],
    ["certifications.html", "Certifications"], ["cv.html", "CV"]
  ];
  const current = location.pathname.split("/").pop() || "index.html";
  const P = DATA_PERSONAL;
  document.title = document.title + " - " + P.fullName;
  const header = document.getElementById("site-header");
  header.className = "navbar-container";
  header.innerHTML = `
    <div class="header-content">
      <img src="${P.photo}" alt="Site Logo" class="header-logo" ${FALLBACK}>
      <h1 class="name-header">${P.firstName} <span>${P.lastName}</span></h1>
    </div>
    <nav><ul class="nav-links">
      ${pages.map(([h, l]) => `<li><a href="${h}"${h === current ? ' class="active"' : ""}>${l}</a></li>`).join("")}
    </ul></nav>`;
})();

/* Shared publication helpers */
function wireAbstract(entry) {           // Publications page (animated)
  const btn = entry.querySelector(".abs-btn"), box = entry.querySelector(".abstract");
  btn.addEventListener("click", () => {
    if (box.style.maxHeight) { box.style.maxHeight = null; btn.textContent = "ABS"; }
    else { box.style.maxHeight = box.scrollHeight + "px"; btn.textContent = "HIDE"; }
  });
}

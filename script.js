/* PERSONALIZE HERE. Social URLs initially open the platform homepages.
   Replace them with your own profile URLs. Leave email/CV empty until ready.
   Use full https:// URLs for profiles. For the CV, add your PDF and set
   cv: "assets/documents/Bikramarka-S-Choudhury-CV.pdf". All paths are relative for GitHub Pages. */
const portfolio = {
  introduction: "A space for my work, ideas, and everything in between.",
  about: "Welcome. I’m Bikramarka S Choudhury, and this is my corner of the web.",
  aboutDetail: "Here you’ll find a place for my academic work, visual moments, and things I share along the way.",
  bioComplete: false,
  email: "",
  cv: "",
  scholar: "https://scholar.google.com/citations?user=fKTtmj8AAAAJ&hl=en",
  youtube: "https://www.youtube.com/@KiByaparBikramarka",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  instagram: "https://www.instagram.com/",
  x: "https://x.com/",
  youtubeDescription: "Another space to share ideas.",
  portrait: "", // e.g. assets/images/portrait.jpg
  portraitAlt: "Portrait of Bikramarka S Choudhury",
  portraitCaption: "Bikramarka S Choudhury",
  galleryNote: "Illustrative studies. Personal photographs to follow.",
  images: [
    { src: "assets/images/horizon.svg", alt: "Abstract landscape with layered hills and a pale sun", caption: "Quiet horizons", type: "Illustration" },
    { src: "assets/images/forms.svg", alt: "Minimal architectural illustration of light falling across an arch", caption: "Light & form", type: "Illustration" }
  ]
};

const labels = { cv: "View CV (PDF)", scholar: "Visit Google Scholar", youtube: "YouTube", github: "GitHub", linkedin: "LinkedIn", instagram: "Instagram", x: "X" };
function safeURL(value) {
  try {
    const parsed = new URL(value, document.baseURI);
    return ["https:", "http:", "file:"].includes(parsed.protocol) ? parsed.href : null;
  } catch { return null; }
}
document.querySelectorAll("[data-profile]").forEach(placeholder => {
  const key = placeholder.dataset.profile;
  const value = portfolio[key].trim();
  if (!value) return;
  const href = key === "email" ? (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? `mailto:${value}` : null) : safeURL(value);
  if (!href) return;
  const link = document.createElement("a");
  link.className = placeholder.className;
  link.href = href;
  link.textContent = key === "email" ? value : labels[key];
  if (key !== "email") { link.target = "_blank"; link.rel = "noopener noreferrer"; }
  if (["github", "linkedin", "instagram", "youtube", "x", "scholar"].includes(key)) {
    const icon = document.createElement("img");
    icon.src = `assets/images/${key}.svg`;
    icon.alt = "";
    icon.width = 18;
    icon.height = 18;
    icon.className = "social-icon";
    link.prepend(icon);
    link.classList.add("icon-link");
  }
  placeholder.replaceWith(link);
});
const textFields = { introduction: "introduction", about: "about-text", aboutDetail: "about-detail", youtubeDescription: "youtube-description", galleryNote: "gallery-note" };
Object.entries(textFields).forEach(([key, id]) => { const element = document.getElementById(id); if (element) element.textContent = portfolio[key]; });
const bioNote = document.getElementById("bio-note");
if (bioNote) bioNote.hidden = portfolio.bioComplete;
if (document.getElementById("portrait") && portfolio.portrait && safeURL(portfolio.portrait)) {
  document.getElementById("portrait").src = portfolio.portrait;
  document.getElementById("portrait").alt = portfolio.portraitAlt;
  document.getElementById("portrait-caption").textContent = portfolio.portraitCaption;
}
portfolio.images.slice(0, 2).forEach((item, index) => {
  const suffix = index === 0 ? "one" : "two";
  const img = document.getElementById(`gallery-${suffix}`);
  if (!img) return;
  if (safeURL(item.src)) img.src = item.src;
  img.alt = item.alt;
  const caption = document.getElementById(`caption-${suffix}`);
  const type = document.createElement("span");
  type.textContent = item.type;
  caption.replaceChildren(document.createTextNode(item.caption + " "), type);
});
document.getElementById("year").textContent = new Date().getFullYear();
const menu = document.querySelector(".menu-toggle");
const nav = document.getElementById("navigation");
menu.hidden = !window.matchMedia("(max-width: 760px)").matches;
nav.classList.add("collapsed");
function closeMenu() { menu.setAttribute("aria-expanded", "false"); nav.classList.add("collapsed"); }
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("collapsed", !open);
});
nav.addEventListener("click", event => { if (event.target.closest("a")) closeMenu(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { closeMenu(); menu.focus(); } });
window.matchMedia("(max-width: 760px)").addEventListener("change", event => { menu.hidden = !event.matches; closeMenu(); });

// Sample portfolio site: gallery, filters, lightbox, lazy video, enquiry form.

// Placeholder photos from Lorem Picsum (id, width, height, category, caption).
const photos = [
  [129, 800, 1000, "prewedding", "Quiet moments, Shimla"],
  [21, 800, 540, "wedding", "The bride's heels"],
  [195, 800, 1000, "events", "Sangeet under fairy lights"],
  [152, 800, 540, "wedding", "Mandap florals"],
  [173, 800, 1100, "maternity", "Golden hour glow"],
  [112, 800, 540, "prewedding", "Wheat fields, Punjab"],
  [106, 800, 1050, "wedding", "Bougainvillea details"],
  [158, 800, 540, "events", "Reception night"],
  [177, 800, 1000, "prewedding", "Valley trek"],
  [25, 800, 560, "maternity", "Spring blossoms"],
  [174, 800, 1100, "prewedding", "Balloon ride at dawn"],
  [42, 800, 540, "events", "Brunch tablescape"],
];

const gallery = document.getElementById("gallery");
photos.forEach(([id, w, h, cat, caption], i) => {
  const fig = document.createElement("figure");
  fig.dataset.cat = cat;
  fig.dataset.index = i;
  fig.className = "reveal";
  fig.innerHTML = `<img src="https://picsum.photos/id/${id}/${w}/${h}" width="${w}" height="${h}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption>`;
  gallery.appendChild(fig);
});

// Category filters
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    gallery.querySelectorAll("figure").forEach((fig) => {
      fig.classList.toggle("hide", f !== "all" && fig.dataset.cat !== f);
    });
  });
});

// Lightbox
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
let current = 0;
const visible = () => [...gallery.querySelectorAll("figure:not(.hide)")];
function show(i) {
  const list = visible();
  current = (i + list.length) % list.length;
  const [id, w, h, , caption] = photos[list[current].dataset.index];
  lbImg.src = `https://picsum.photos/id/${id}/${w * 2}/${h * 2}`;
  lbImg.alt = caption;
}
gallery.addEventListener("click", (e) => {
  const fig = e.target.closest("figure");
  if (!fig) return;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  show(visible().indexOf(fig));
});
function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }
lb.querySelector(".lb-close").onclick = closeLb;
lb.querySelector(".lb-prev").onclick = () => show(current - 1);
lb.querySelector(".lb-next").onclick = () => show(current + 1);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});

// Films: load the video only when someone presses play.
// Sample clip is a CC0 video from MDN; in the real site this becomes a YouTube/Vimeo embed.
const SAMPLE_VIDEO = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
document.querySelectorAll(".film").forEach((film) => {
  film.querySelector(".play").addEventListener("click", () => {
    const v = document.createElement("video");
    v.src = SAMPLE_VIDEO;
    v.controls = true;
    v.autoplay = true;
    v.playsInline = true;
    film.appendChild(v);
    film.classList.add("playing");
  });
});

// Light / dark theme switch (remembered on this device)
document.querySelector(".theme-toggle").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

// Enquiry form opens WhatsApp with the details filled in.
document.getElementById("enquiry").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const text = `Hi! We are ${d.get("name")}. Planning: ${d.get("type")}. Date: ${d.get("date") || "TBD"}. City: ${d.get("city") || "-"}. ${d.get("msg") || ""}`;
  window.open(`https://wa.me/919000000000?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

// Reveal sections as they scroll into view
document.querySelectorAll(".section-head, .package, blockquote, .about > *").forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Social icons: copy into the footer; links not shared yet do nothing when clicked.
document.getElementById("footer-social").innerHTML = document.querySelector(".contact .social").innerHTML;
document.querySelectorAll(".social a.soon").forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));

document.getElementById("year").textContent = new Date().getFullYear();

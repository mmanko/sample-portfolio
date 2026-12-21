// Page-specific rendering. Each page sets <body data-page="...">.

const $ = (s, el = document) => el.querySelector(s);
const catName = (slug) => (CATEGORIES.find((c) => c.slug === slug) || {}).name || "";

function albumCard(a, extra = "") {
  return `<a class="album-card ${extra}" href="album.html?a=${a.slug}" data-cat="${a.cat}">
    <div class="photo"><img src="${pic(a.cover, 760, 950)}" alt="${a.title}" loading="lazy"><span class="tag">${catName(a.cat)}</span></div>
    <h3>${a.title}</h3><div class="meta">${a.place} · ${a.photos.length} photos</div></a>`;
}

function reelCard(f) {
  return `<div class="reel reveal" role="button" tabindex="0" aria-label="Play ${f.title}">
    <img src="${pic(f.poster, 450, 800)}" alt="" loading="lazy">
    <span class="reel-views">▶ ${f.views} views</span>
    <span class="reel-play">${ICONS.play}</span>
    <div class="reel-meta"><h4>${f.title}</h4><span>${f.kind} · ${f.place} · ${f.length}</span></div></div>`;
}

function wireFilms() {
  document.querySelectorAll(".reel, .film-feature").forEach((el) => {
    const go = () => playFilm(el);
    el.addEventListener("click", go);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
  });
}

// Drag-to-scroll for horizontal strips, plus arrow buttons
function wireStrip(strip, prev, next) {
  let down = false, startX = 0, startScroll = 0, moved = false;
  strip.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; startX = e.clientX; startScroll = strip.scrollLeft; });
  addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - startX; if (Math.abs(dx) > 5) { moved = true; strip.classList.add("dragging"); } strip.scrollLeft = startScroll - dx; });
  addEventListener("pointerup", () => { down = false; strip.classList.remove("dragging"); });
  strip.addEventListener("click", (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
  const step = () => strip.clientWidth * 0.7;
  prev && prev.addEventListener("click", () => strip.scrollBy({ left: -step(), behavior: "smooth" }));
  next && next.addEventListener("click", () => strip.scrollBy({ left: step(), behavior: "smooth" }));
}

const pages = {
  home() {
    // Hero slideshow
    const hero = $(".hero");
    hero.insertAdjacentHTML("afterbegin", HERO_SLIDES.map((s, i) =>
      `<div class="slide${i === 0 ? " active" : ""}"><img src="${pic(s.id, 1920, 1200)}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></div>`).join(""));
    const slides = hero.querySelectorAll(".slide"), bar = $(".hero-bar i"), num = $(".hero-count b");
    const kicker = $(".hero-content .eyebrow"), title = $(".hero h1");
    let cur = 0, timer;
    const go = (i) => {
      slides[cur].classList.remove("active");
      cur = (i + slides.length) % slides.length;
      slides[cur].classList.add("active");
      num.textContent = String(cur + 1).padStart(2, "0");
      kicker.textContent = HERO_SLIDES[cur].kicker;
      const [l1, l2] = HERO_SLIDES[cur].title.split("<br>");
      title.innerHTML = `<span class="line"><span>${l1}</span></span><span class="line"><span>${l2}</span></span>`;
      bar.classList.remove("run"); void bar.offsetWidth; bar.classList.add("run");
      clearTimeout(timer); timer = setTimeout(() => go(cur + 1), 6000);
    };
    $(".hero-prev").onclick = () => go(cur - 1);
    $(".hero-next").onclick = () => go(cur + 1);
    $(".hero-total").textContent = String(slides.length).padStart(2, "0");
    go(0);

    // Categories
    $("#cats").innerHTML = CATEGORIES.map((c, i) => `
      <a class="cat reveal d${i % 3}" href="portfolio.html#${c.slug}">
        <img class="photo" src="${pic(c.cover, 900, 1100)}" alt="" loading="lazy">
        <span class="cat-num">0${i + 1}</span><span class="cat-go">${ICONS.arrow}</span>
        <div class="cat-body"><h3>${c.name}</h3><p>${c.blurb}</p></div></a>`).join("");

    // Album strip
    $("#strip").innerHTML = ALBUMS.map((a) => albumCard(a)).join("");
    wireStrip($("#strip"), $(".strip-prev"), $(".strip-next"));

    // Films
    $("#reels").innerHTML = FILMS.slice(1, 5).map(reelCard).join("");
    wireFilms();

    // Testimonials carousel
    const qs = $("#quotes");
    qs.innerHTML = TESTIMONIALS.map((t, i) => `<blockquote class="quote${i ? "" : " active"}"><div class="stars">★★★★★</div><p>“${t.quote}”</p><cite>${t.who} · ${t.place}</cite></blockquote>`).join("");
    $("#quote-dots").innerHTML = TESTIMONIALS.map((_, i) => `<button aria-label="Show review ${i + 1}"${i ? "" : ' class="active"'}></button>`).join("");
    let q = 0, qt;
    const showQ = (i) => {
      qs.children[q].classList.remove("active"); $("#quote-dots").children[q].classList.remove("active");
      q = i % TESTIMONIALS.length;
      qs.children[q].classList.add("active"); $("#quote-dots").children[q].classList.add("active");
      clearTimeout(qt); qt = setTimeout(() => showQ(q + 1), 6500);
    };
    [...$("#quote-dots").children].forEach((b, i) => (b.onclick = () => showQ(i)));
    qt = setTimeout(() => showQ(1), 6500);

    // Instagram grid
    $("#insta").innerHTML = INSTA_GRID.map((id) => `<a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Open SB Films on Instagram"><img class="photo" src="${pic(id, 500, 500)}" alt="" loading="lazy"><span class="ig">${ICONS.instagram}</span></a>`).join("");
  },

  portfolio() {
    const grid = $("#albums"), filters = $("#filters");
    grid.innerHTML = ALBUMS.map((a) => albumCard(a, "reveal")).join("");
    const count = (slug) => ALBUMS.filter((a) => slug === "all" || a.cat === slug).length;
    filters.innerHTML = [["all", "All work"], ...CATEGORIES.map((c) => [c.slug, c.name])]
      .map(([slug, name]) => `<button class="filter" data-f="${slug}">${name}<sup>${count(slug)}</sup></button>`).join("");
    const apply = (f) => {
      filters.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b.dataset.f === f));
      grid.classList.toggle("filtered", f !== "all");
      grid.querySelectorAll(".album-card").forEach((c) => c.classList.toggle("hide", f !== "all" && c.dataset.cat !== f));
    };
    filters.addEventListener("click", (e) => { const b = e.target.closest(".filter"); if (!b) return; history.replaceState(null, "", b.dataset.f === "all" ? "portfolio.html" : "#" + b.dataset.f); apply(b.dataset.f); });
    const start = location.hash.slice(1);
    apply(CATEGORIES.some((c) => c.slug === start) ? start : "all");
  },

  album() {
    const slug = new URLSearchParams(location.search).get("a");
    const i = Math.max(0, ALBUMS.findIndex((a) => a.slug === slug));
    const a = ALBUMS[i], next = ALBUMS[(i + 1) % ALBUMS.length];
    document.title = `${a.title} · SB Films (Sample Site)`;
    $(".page-hero img").src = pic(a.cover, 1920, 1100);
    $(".page-hero h1").innerHTML = a.title.replace("&", "<em>&amp;</em>");
    $(".page-hero .crumbs").innerHTML = `<a href="portfolio.html">Portfolio</a> / <a href="portfolio.html#${a.cat}">${catName(a.cat)}</a>`;
    $("#story").textContent = a.story;
    $("#facts").innerHTML = `<div><span>Location</span><b>${a.place}</b></div><div><span>When</span><b>${a.date}</b></div><div><span>Photos</span><b>${a.photos.length}</b></div>`;
    const sizes = [[800, 1100], [800, 540], [800, 1000], [800, 600], [800, 1050], [800, 560]];
    $("#masonry").innerHTML = a.photos.map((id, k) => { const [w, h] = sizes[k % sizes.length]; return `<figure class="reveal" data-k="${k}"><img class="photo" src="${pic(id, w, h)}" width="${w}" height="${h}" alt="${a.title}, photo ${k + 1}" loading="lazy"></figure>`; }).join("");
    $("#masonry").addEventListener("click", (e) => { const f = e.target.closest("figure"); if (f) openLightbox(a.photos, +f.dataset.k); });
    $("#next").href = `album.html?a=${next.slug}`;
    $("#next img").src = pic(next.cover, 1600, 700);
    $("#next h3").textContent = next.title;
  },

  films() {
    $("#reels").innerHTML = FILMS.map(reelCard).join("");
    wireFilms();
  },

  contact() {
    const params = new URLSearchParams(location.search);
    if (params.get("pkg")) { const r = document.querySelector(`.chips input[value="${params.get("pkg")}"]`); if (r) r.checked = true; }
    $("#enquiry").addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(e.target);
      const text = `Hi SB Films! We are ${d.get("name")}. Looking for: ${d.get("type")}. Date: ${d.get("date") || "TBD"}. City: ${d.get("city") || "-"}. ${d.get("msg") || ""}`;
      window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  },
};

(pages[document.body.dataset.page] || (() => {}))();
window.observeReveals && window.observeReveals();

// Shared on every page: header, footer, theme switch, menu, scroll reveals, lightbox.

(function () {
  const page = document.body.dataset.page;
  const links = [
    ["index.html", "Home", "home"],
    ["portfolio.html", "Portfolio", "portfolio"],
    ["films.html", "Films", "films"],
    ["about.html", "About", "about"],
    ["packages.html", "Packages", "packages"],
    ["contact.html", "Contact", "contact"],
  ];
  const active = page === "album" ? "portfolio" : page;

  // Header
  const header = document.createElement("header");
  header.className = "site-header" + (document.body.classList.contains("has-hero") ? " over-hero" : "");
  header.innerHTML = `
    <a class="logo" href="index.html"><img src="assets/logo-mark.jpg" alt="SB Films logo" width="44" height="44"><span class="logo-text">SB <em>Films</em></span></a>
    <nav class="nav" aria-label="Main">
      ${links.map(([href, label, key]) => `<a href="${href}"${key === active ? ' class="active" aria-current="page"' : ""}>${label}</a>`).join("")}
    </nav>
    <div class="header-actions">
      <button class="theme-toggle" aria-label="Switch between light and dark mode" title="Light / dark mode">${ICONS.sun}${ICONS.moon}</button>
      <a class="btn btn-small book-btn" href="contact.html">Book your date</a>
      <button class="nav-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
    </div>`;
  document.body.prepend(header);

  // Full-screen mobile menu
  const menu = document.createElement("div");
  menu.className = "menu-overlay";
  menu.innerHTML = `<nav>${links.map(([href, label], i) => `<a href="${href}" style="--i:${i}">${label}</a>`).join("")}</nav>
    <div class="social">${socialLinks()}</div>`;
  document.body.appendChild(menu);
  const toggle = header.querySelector(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", open);
  });

  // Theme switch (remembered on this device)
  header.querySelector(".theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  // Header turns solid after scrolling past the hero
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Footer
  const footer = document.createElement("footer");
  footer.className = "footer";
  footer.innerHTML = `
    <div class="footer-cta">
      <p class="eyebrow">Now booking 2027</p>
      <h2>Let us tell <em>your</em> story</h2>
      <a class="btn" href="contact.html">Check your date ${ICONS.arrow}</a>
    </div>
    <div class="container footer-grid">
      <div>
        <a class="logo" href="index.html"><img src="assets/logo-mark.jpg" alt="" width="44" height="44"><span class="logo-text">SB <em>Films</em></span></a>
        <p class="muted">Candid wedding photography and cinematic films from ${SITE.city}, travelling across India.</p>
        <div class="social">${socialLinks()}</div>
      </div>
      <div>
        <h4>Explore</h4>
        ${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}
      </div>
      <div>
        <h4>Portfolio</h4>
        ${CATEGORIES.map((c) => `<a href="portfolio.html#${c.slug}">${c.name}</a>`).join("")}
      </div>
      <div>
        <h4>Say hello</h4>
        <a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp ${SITE.phone}</a>
        <a href="mailto:${SITE.email}">${SITE.email}</a>
        <a href="${SITE.instagram}" target="_blank" rel="noopener">${SITE.instagramHandle}</a>
      </div>
    </div>
    <div class="container footer-bottom">
      <p>© ${new Date().getFullYear()} SB Films. Sample website: photos are Lorem Picsum placeholders; phone and email are placeholders.</p>
      <a href="#" class="to-top">Back to top ↑</a>
    </div>`;
  document.body.appendChild(footer);
  footer.querySelector(".to-top").addEventListener("click", (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); });

  // Floating WhatsApp button
  document.body.insertAdjacentHTML("beforeend", `
    <a class="whatsapp" href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi SB Films, I'd like to check a date")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICONS.whatsapp}</a>`);

  // Fixed "back to top" button that appears once you scroll down
  const up = document.createElement("button");
  up.className = "to-top-fab";
  up.setAttribute("aria-label", "Back to top");
  up.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
  up.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(up);
  const upState = () => up.classList.toggle("show", scrollY > 500);
  addEventListener("scroll", upState, { passive: true });
  upState();

  // Moving word marquee (gold script) under the hero on every page.
  const ph = document.querySelector(".page-hero, .hero");
  if (ph) {
    const words = ["Weddings", "Pre-wedding", "Song shoots", "Haldi", "Mehendi", "Film shoots", "Maternity", "Reels"];
    const band = (cls) => `<div class="marquee ${cls}" aria-hidden="true"><div class="marquee-track">${[...words, ...words].map((w) => `<span>${w}</span>`).join("")}</div></div>`;
    ph.insertAdjacentHTML("afterend", band("m-script"));
  }

  // Collage photos get a small random tilt once, as the page loads
  document.querySelectorAll(".collage .photo").forEach((el, i) => {
    const deg = i === 0 ? -(1 + Math.random() * 2.5) : 2 + Math.random() * 4;
    setTimeout(() => el.style.setProperty("--tilt", deg.toFixed(1) + "deg"), 700 + i * 250);
  });

  // Viewfinder timecode (home page): runs at 24 frames per second
  const tc = document.querySelector(".vf-tc");
  if (tc) {
    // Loops a 30-second "take": 00:00:00:00 to 00:00:29:23, then starts again.
    const t0 = performance.now();
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      const ms = (performance.now() - t0) % 30000, s = Math.floor(ms / 1000);
      tc.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(Math.floor((ms % 1000) / (1000 / 24)))}`;
      requestAnimationFrame(tick);
    };
    tick();
  }

  // Fill any empty social rows on the page
  document.querySelectorAll(".social:empty").forEach((el) => (el.innerHTML = socialLinks()));

  // Social links that are not shared yet do nothing when clicked
  document.querySelectorAll(".social a.soon").forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));

  // Reveal elements as they scroll into view
  window.observeReveals = function () {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal:not(.in), .reveal-img:not(.in)").forEach((el) => io.observe(el));
  };
  addEventListener("DOMContentLoaded", () => window.observeReveals());

  // Count-up numbers: <span data-count="350" data-suffix="+">
  const counters = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, end = parseFloat(el.dataset.count), dec = (el.dataset.count.split(".")[1] || "").length;
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / 1600, 1), v = end * (1 - Math.pow(1 - p, 3));
        el.textContent = v.toFixed(dec) + (el.dataset.suffix || "");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counters.unobserve(el);
    });
  }, { threshold: 0.5 });
  addEventListener("DOMContentLoaded", () => document.querySelectorAll("[data-count]").forEach((el) => counters.observe(el)));

  // Lightbox: openLightbox(arrayOfPicsumIds, startIndex)
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.hidden = true;
  lb.innerHTML = `<button class="lb-close" aria-label="Close">×</button><button class="lb-prev" aria-label="Previous photo">‹</button>
    <figure><img alt=""><figcaption></figcaption></figure><button class="lb-next" aria-label="Next photo">›</button>`;
  document.body.appendChild(lb);
  let list = [], cur = 0;
  const lbImg = lb.querySelector("img"), lbCap = lb.querySelector("figcaption");
  const show = (i) => { cur = (i + list.length) % list.length; lbImg.src = pic(list[cur], 1600, 1067); lbCap.textContent = `${cur + 1} / ${list.length}`; };
  window.openLightbox = (ids, i) => { list = ids; lb.hidden = false; document.body.style.overflow = "hidden"; show(i); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  lb.querySelector(".lb-close").onclick = close;
  lb.querySelector(".lb-prev").onclick = () => show(cur - 1);
  lb.querySelector(".lb-next").onclick = () => show(cur + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { close(); document.body.classList.remove("menu-open"); }
    if (lb.hidden) return;
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });

  // Film player: playFilm(container) swaps a poster for a sample video
  window.playFilm = (box) => {
    if (box.querySelector("video")) return;
    const v = document.createElement("video");
    v.src = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"; // CC0 sample clip
    v.controls = true; v.autoplay = true; v.playsInline = true;
    box.appendChild(v);
    box.classList.add("playing");
  };

  function socialLinks() {
    const items = [
      ["Instagram", SITE.instagram, ICONS.instagram],
      ["Facebook", SITE.facebook, ICONS.facebook],
      ["YouTube", SITE.youtube, ICONS.youtube],
      ["WhatsApp", `https://wa.me/${SITE.whatsapp}`, ICONS.whatsapp],
      ["Google Maps", SITE.maps, ICONS.maps],
      ["Email", `mailto:${SITE.email}`, ICONS.email],
    ];
    return items.map(([name, href, icon]) => href
      ? `<a href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""} aria-label="${name}" title="${name}">${icon}</a>`
      : `<a href="#" class="soon" aria-label="${name} (link coming soon)" title="${name} (link coming soon)">${icon}</a>`).join("");
  }
})();

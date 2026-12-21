"""Writes the site's HTML pages from one shared <head> and per-page bodies.
Run after editing:  /opt/homebrew/bin/python3 tools/build_pages.py
Bump V to make browsers fetch fresh CSS/JS after a change."""
from pathlib import Path

V = "12"
ROOT = Path(__file__).resolve().parent.parent

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{desc}">
  <meta property="og:image" content="https://picsum.photos/id/110/1200/630">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <script>
    (function () {{
      var t = localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      document.documentElement.setAttribute("data-theme", t);
    }})();
  </script>
  <link rel="stylesheet" href="css/site.css?v={v}">
  <link rel="icon" href="assets/logo-mark.jpg">
  <link rel="apple-touch-icon" href="assets/logo-mark.jpg">
</head>
<body data-page="{page}"{body_class}>
"""

TAIL = """
  <script src="js/data.js?v={v}"></script>
  <script src="js/common.js?v={v}"></script>
  <script src="js/pages.js?v={v}"></script>
</body>
</html>
"""

ARROW = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
PLAY = '<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5Z"/></svg>'


def page_hero(img, eyebrow, title, text="", crumbs=""):
    return f"""
  <section class="page-hero">
    <img class="photo" src="https://picsum.photos/id/{img}/1920/1100" alt="">
    <div class="container">
      <div class="crumbs">{crumbs}</div>
      <p class="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {f'<p>{text}</p>' if text else ''}
    </div>
  </section>"""


PAGES = {}

PAGES["index.html"] = dict(page="home", hero=True, title="SB Films · Wedding Photography & Films (Sample Site)",
  desc="Wedding photography, song shoots and film shoots. A sample website with placeholder content.", body=f"""
  <section class="hero">
    <div class="hero-content">
      <p class="eyebrow">Pre-wedding · Punjab</p>
      <h1></h1>
      <p class="lead">Weddings, pre-weddings, song shoots and films. Photography and cinema that remember how it felt, not just how it looked.</p>
      <div class="hero-actions">
        <a href="portfolio.html" class="btn">View portfolio {ARROW}</a>
        <a href="films.html" class="btn btn-ghost">Watch films</a>
      </div>
    </div>
    <div class="hero-couples">
      <div class="faces"><img src="https://picsum.photos/id/129/80/80" alt=""><img src="https://picsum.photos/id/177/80/80" alt=""><img src="https://picsum.photos/id/173/80/80" alt=""></div>
      <div><b><span data-count="350" data-suffix="+">0</span></b>happy couples</div>
    </div>
    <div class="hero-controls">
      <div class="hero-count"><b>01</b> / <span class="hero-total">04</span></div>
      <div class="hero-bar"><i></i></div>
      <div class="hero-arrows"><button class="hero-prev" aria-label="Previous slide">‹</button> <button class="hero-next" aria-label="Next slide">›</button></div>
    </div>
    <div class="scroll-cue" aria-hidden="true"></div>
  </section>

  <div class="marquee" aria-hidden="true"><div class="marquee-track">
    {''.join(f'<span>{w}</span>' for w in ['Weddings','Pre-wedding','Song shoots','Haldi','Mehendi','Film shoots','Maternity','Reels']*2)}
  </div></div>

  <section class="section">
    <div class="container intro-grid">
      <div class="collage reveal">
        <div class="photo p1 reveal-img"><img src="https://picsum.photos/id/152/900/1000" alt="" loading="lazy"></div>
        <div class="photo p2 reveal-img"><img src="https://picsum.photos/id/21/700/700" alt="" loading="lazy"></div>
        <div class="badge-spin" aria-hidden="true">
          <svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="60"/><defs><path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs>
          <text><textPath href="#circ">SB Films • Stories in light • </textPath></text></svg>
          <div class="mid"><img src="assets/logo-mark.jpg" alt=""></div>
        </div>
      </div>
      <div class="reveal d1">
        <p class="eyebrow">More than photos</p>
        <h2>We don't just take pictures. <em>We keep feelings.</em></h2>
        <p class="muted">SB Films is a small team of photographers and filmmakers: weddings and pre-weddings, maternity, music videos for artists and short films for brands. We stay out of the way, notice the quiet moments and turn three days of chaos into a story your grandchildren will want to watch.</p>
        <a href="about.html" class="link-arrow">Meet the team {ARROW}</a>
        <div class="stats">
          <div><strong data-count="350" data-suffix="+">0</strong><span>Weddings</span></div>
          <div><strong data-count="12">0</strong><span>Years</span></div>
          <div><strong data-count="4.9" data-suffix="★">0</strong><span>Google rating</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="split-head">
        <div class="section-head reveal"><p class="eyebrow">Explore</p><h2>Find your <em>kind</em> of story</h2></div>
        <a href="portfolio.html" class="link-arrow reveal">All galleries {ARROW}</a>
      </div>
      <div class="cats" id="cats"></div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="container split-head">
      <div class="section-head reveal"><p class="eyebrow">Recent albums</p><h2>Fresh from the <em>edit desk</em></h2><p class="muted">Drag or use the arrows to browse.</p></div>
      <div class="strip-nav"><button class="strip-prev" aria-label="Previous albums">‹</button><button class="strip-next" aria-label="Next albums">›</button></div>
    </div>
    <div class="strip" id="strip"></div>
  </section>

  <section class="section film-band">
    <div class="container">
      <div class="split-head">
        <div class="section-head reveal"><p class="eyebrow">Moments in motion</p><h2>Films that feel like <em>the day</em></h2></div>
        <a href="films.html" class="link-arrow reveal">All films {ARROW}</a>
      </div>
      <div class="film-feature reveal" role="button" tabindex="0" aria-label="Play wedding film">
        <img src="https://picsum.photos/id/142/1800/780" alt="" loading="lazy">
        <span class="play-btn">{PLAY}</span>
        <div class="cap"><h3>Ishita &amp; Karan</h3><span class="muted">Jaipur · Wedding film · 6:12</span></div>
      </div>
      <div class="reels" id="reels"></div>
    </div>
  </section>

  <div class="photo-marquee" aria-hidden="true"><div class="marquee-track">
    {"".join(f'<img src="https://picsum.photos/id/{i}/420/300" alt="" loading="lazy">' for i in [129, 21, 195, 152, 173, 112, 106, 158, 177, 25, 174, 42, 129, 21, 195, 152, 173, 112, 106, 158, 177, 25, 174, 42])}
  </div></div>

  <section class="section">
    <div class="container center">
      <p class="eyebrow">Kind words</p>
      <div class="quote-mark">“</div>
      <div class="quotes" id="quotes"></div>
      <div class="quote-dots" id="quote-dots"></div>
    </div>
  </section>

  <section class="section" style="padding-top:0; padding-bottom:0">
    <div class="container insta-head">
      <div class="section-head reveal" style="margin:0"><p class="eyebrow">On Instagram</p><h2>Follow <em>@sb_films_official</em></h2></div>
      <a href="https://www.instagram.com/sb_films_official/" target="_blank" rel="noopener" class="btn btn-line">Follow us {ARROW}</a>
    </div>
    <div class="insta" id="insta"></div>
  </section>
""")

PAGES["portfolio.html"] = dict(page="portfolio", hero=False, title="Portfolio · SB Films (Sample Site)",
  desc="Wedding, pre-wedding, haldi, maternity and event albums.", body=page_hero(106, "Portfolio", "Every album, <em>a story</em>",
  "Pick a category, open an album, and step into someone's day.", '<a href="index.html">Home</a> / Portfolio') + """
  <section class="section">
    <div class="container">
      <div class="filters" id="filters"></div>
      <div class="album-grid" id="albums"></div>
    </div>
  </section>
""")

PAGES["album.html"] = dict(page="album", hero=False, title="Album · SB Films (Sample Site)",
  desc="A wedding album by SB Films.", body=page_hero(152, "Album", "", "", "") + f"""
  <section class="section">
    <div class="container">
      <div class="album-intro reveal">
        <div><p class="eyebrow">The story</p><p id="story" style="font-family:var(--serif);font-size:1.7rem;line-height:1.35"></p></div>
        <div><div class="album-facts" id="facts"></div>
          <p class="muted" style="margin-top:18px">Tap any photo to view it full screen. Use the arrow keys or swipe through.</p>
          <a class="btn" href="contact.html">Plan a shoot like this {ARROW}</a></div>
      </div>
    </div>
  </section>
  <section class="container" style="padding-bottom:90px">
    <div class="masonry" id="masonry"></div>
  </section>
  <section class="container" style="padding-bottom:110px">
    <a class="next-album reveal" id="next" href="#"><img class="photo" src="" alt=""><div><p class="eyebrow" style="color:var(--gold-soft);justify-content:center">Next album</p><h3></h3></div></a>
  </section>
""")

PAGES["films.html"] = dict(page="films", hero=False, title="Films · SB Films (Sample Site)",
  desc="Wedding films, teasers and reels.", body=page_hero(164, "Films", "Moments in <em>motion</em>",
  "Wedding films, song shoots, short films and reels. Press play on any of them.", '<a href="index.html">Home</a> / Films') + f"""
  <section class="section film-band">
    <div class="container">
      <div class="film-feature reveal" role="button" tabindex="0" aria-label="Play featured film">
        <img src="https://picsum.photos/id/193/1800/780" alt="" loading="lazy">
        <span class="play-btn">{PLAY}</span>
        <div class="cap"><p class="eyebrow" style="color:var(--gold-soft)">Featured film</p><h3>Aanya &amp; Rohan</h3><span class="muted">Udaipur · 6:12</span></div>
      </div>
      <div class="split-head" style="margin:70px 0 10px"><div class="section-head"><p class="eyebrow">Reels &amp; teasers</p><h2>Short, sweet, <em>shareable</em></h2></div></div>
      <div class="reels" id="reels"></div>
      <p class="muted" style="margin-top:30px;font-size:.85rem">Sample clips play a placeholder video. On the real site these are SB Films' own YouTube or Vimeo films, loaded only when someone presses play so the page stays fast.</p>
    </div>
  </section>
""")

PAGES["about.html"] = dict(page="about", hero=False, title="About · SB Films (Sample Site)",
  desc="The people behind SB Films and how we work.", body=page_hero(91, "About us", "The people behind <em>the lens</em>",
  "", '<a href="index.html">Home</a> / About') + f"""
  <section class="section">
    <div class="container intro-grid">
      <div class="reveal">
        <p class="eyebrow">Our story</p>
        <h2>It started with one camera and <em>a cousin's wedding</em></h2>
        <p class="muted">Twelve years and 350 weddings later, we still shoot every wedding as if it were family. We work in small teams, plan everything with you beforehand, and deliver on time.</p>
        <p class="muted">We're based in Chandigarh and travel wherever the story is: palaces in Rajasthan, beaches in Goa, hill stations up north.</p>
      </div>
      <div class="collage reveal d1">
        <div class="photo p1 reveal-img"><img src="https://picsum.photos/id/91/900/1000" alt="" loading="lazy"></div>
        <div class="photo p2 reveal-img"><img src="https://picsum.photos/id/42/700/700" alt="" loading="lazy"></div>
      </div>
    </div>
  </section>
  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="section-head center reveal"><p class="eyebrow">The team</p><h2>Small team, <em>big hearts</em></h2></div>
      <div class="team">
        <div class="member reveal"><div class="photo"><img src="https://picsum.photos/id/1005/600/750" alt="" loading="lazy"></div><h3>Founder name</h3><span>Lead photographer</span></div>
        <div class="member reveal d1"><div class="photo"><img src="https://picsum.photos/id/1011/600/750" alt="" loading="lazy"></div><h3>Team member</h3><span>Cinematographer</span></div>
        <div class="member reveal d2"><div class="photo"><img src="https://picsum.photos/id/1027/600/750" alt="" loading="lazy"></div><h3>Team member</h3><span>Editor &amp; colourist</span></div>
      </div>
    </div>
  </section>
  <section class="section film-band">
    <div class="container">
      <div class="section-head reveal"><p class="eyebrow">How it works</p><h2>From hello to <em>heirloom</em></h2></div>
      <div class="process">
        <div class="step reveal"><h3>Say hello</h3><p class="muted">Tell us your dates and city on WhatsApp or the form. We reply within a day.</p></div>
        <div class="step reveal d1"><h3>Plan together</h3><p class="muted">A call to understand your families, rituals and the shots that matter most.</p></div>
        <div class="step reveal d2"><h3>The big days</h3><p class="muted">We arrive early, stay late and keep out of the way.</p></div>
        <div class="step reveal d3"><h3>Relive it</h3><p class="muted">Online gallery in three weeks, film in six, albums printed after you pick.</p></div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="section-head center reveal"><p class="eyebrow">Questions</p><h2>Things couples <em>ask us</em></h2></div>
      <div class="faq reveal">
        <details open><summary>How far in advance should we book?</summary><p>Peak wedding season dates go 6 to 9 months ahead. Message us as soon as you have a date.</p></details>
        <details><summary>Do you travel for destination weddings?</summary><p>Yes, anywhere in India and abroad. Travel and stay are added at cost.</p></details>
        <details><summary>When do we get our photos and film?</summary><p>A sneak peek within a week, the full gallery in about three weeks and the film in about six.</p></details>
        <details><summary>Can we choose which photos go in the album?</summary><p>Of course. You pick favourites from your online gallery and we design the album around them.</p></details>
      </div>
    </div>
  </section>
""")

PAGES["packages.html"] = dict(page="packages", hero=False, title="Packages · SB Films (Sample Site)",
  desc="Sample packages and prices.", body=page_hero(112, "Packages", "Simple, honest <em>pricing</em>",
  "Sample prices to show the layout. Every wedding is different, so we always send a custom quote.", '<a href="index.html">Home</a> / Packages') + f"""
  <section class="section">
    <div class="container">
      <div class="packages">
        <div class="package reveal">
          <p class="eyebrow">Pre-wedding</p><h3>Golden Hour</h3>
          <p class="price">₹35,000 <small>onwards</small></p>
          <ul><li>One day, two locations</li><li>40 edited photos</li><li>60-second reel</li><li>Outfit and location ideas</li></ul>
          <a href="contact.html?pkg=Pre-wedding" class="btn btn-line">Enquire</a>
        </div>
        <div class="package featured reveal d1">
          <span class="badge">Most loved</span>
          <p class="eyebrow">Wedding</p><h3>The Full Story</h3>
          <p class="price">₹1,50,000 <small>onwards</small></p>
          <ul><li>Two days, two photographers</li><li>Candid + traditional coverage</li><li>Cinematic highlight film</li><li>Premium printed album</li><li>Drone (where permitted)</li></ul>
          <a href="contact.html?pkg=Wedding" class="btn">Enquire {ARROW}</a>
        </div>
        <div class="package reveal d2">
          <p class="eyebrow">Events &amp; maternity</p><h3>Little Moments</h3>
          <p class="price">₹15,000 <small>onwards</small></p>
          <ul><li>Up to four hours</li><li>Online gallery</li><li>Edited highlights</li><li>Same-week delivery</li></ul>
          <a href="contact.html?pkg=Event" class="btn btn-line">Enquire</a>
        </div>
      </div>
    </div>
  </section>
  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="section-head reveal"><p class="eyebrow">Add-ons</p><h2>Make it <em>yours</em></h2></div>
      <div class="addons">
        <div class="addon reveal"><b>Extra day</b><span>₹40,000</span></div>
        <div class="addon reveal d1"><b>Same-day edit</b><span>₹25,000</span></div>
        <div class="addon reveal d2"><b>Drone coverage</b><span>₹12,000</span></div>
        <div class="addon reveal d3"><b>Extra album</b><span>₹18,000</span></div>
      </div>
      <div class="section-head reveal" style="margin-top:80px"><p class="eyebrow">Beyond weddings</p><h2>Song &amp; <em>film shoots</em></h2><p class="muted">Music videos for artists and labels, short films, ads and brand stories. Every project is quoted after a call about the script, locations and crew.</p></div>
      <div class="addons">
        <div class="addon reveal"><b>Song shoot</b><span>₹60,000 onwards</span></div>
        <div class="addon reveal d1"><b>Short film / ad</b><span>Custom quote</span></div>
        <div class="addon reveal d2"><b>Behind the scenes</b><span>₹15,000</span></div>
        <div class="addon reveal d3"><b>Your project</b><a class="link-arrow" href="contact.html?pkg=Song shoot">Discuss it</a></div>
      </div>
    </div>
  </section>
""")

PAGES["contact.html"] = dict(page="contact", hero=False, title="Contact · SB Films (Sample Site)",
  desc="Check your date with SB Films.", body=page_hero(195, "Contact", "Let's talk about <em>your day</em>",
  "", '<a href="index.html">Home</a> / Contact') + """
  <section class="section">
    <div class="container contact-grid">
      <div class="reveal">
        <p class="eyebrow">Say hello</p>
        <h2>We reply within <em>a day</em></h2>
        <p class="muted">Share your date and city. WhatsApp is the quickest way to reach us.</p>
        <ul class="contact-list">
          <li><span>WhatsApp</span> +91 90000 00000 (placeholder)</li>
          <li><span>Email</span> hello@example.com (placeholder)</li>
          <li><span>Studio</span> Chandigarh</li>
          <li><span>Instagram</span> <a href="https://www.instagram.com/sb_films_official/" target="_blank" rel="noopener">@sb_films_official</a></li>
        </ul>
        <div class="social" id="contact-social"></div>
        <div class="map-card"><img src="https://picsum.photos/id/57/900/440" alt="" loading="lazy"><div><b style="font-family:var(--serif);font-size:1.4rem">Find the studio</b><span class="muted">Google Maps link coming soon</span></div></div>
      </div>
      <form class="form reveal d1" id="enquiry">
        <h3>Check your date</h3>
        <label>Your names<input name="name" required placeholder="Aanya & Rohan"></label>
        <div class="row">
          <label>Event date<input type="date" name="date"></label>
          <label>City<input name="city" placeholder="Jaipur"></label>
        </div>
        <div><p style="font-size:.82rem;font-weight:500;margin:0 0 8px">What are you planning?</p>
          <div class="chips">
            <label><input type="radio" name="type" value="Wedding" checked><span>Wedding</span></label>
            <label><input type="radio" name="type" value="Pre-wedding"><span>Pre-wedding</span></label>
            <label><input type="radio" name="type" value="Maternity"><span>Maternity</span></label>
            <label><input type="radio" name="type" value="Event"><span>Event</span></label>
            <label><input type="radio" name="type" value="Song shoot"><span>Song shoot</span></label>
            <label><input type="radio" name="type" value="Film shoot"><span>Film shoot</span></label>
          </div></div>
        <label>Anything else?<textarea name="msg" rows="4" placeholder="Number of days, functions, ideas…"></textarea></label>
        <button class="btn" type="submit">Send on WhatsApp</button>
        <p class="form-note">Demo form: it opens WhatsApp with your message filled in. Nothing is stored.</p>
      </form>
    </div>
  </section>
""")

for name, p in PAGES.items():
    html = HEAD.format(title=p["title"].replace("&", "&amp;"), desc=p["desc"], v=V, page=p["page"],
                       body_class=' class="has-hero"' if p["hero"] else "") + p["body"] + TAIL.format(v=V)
    (ROOT / name).write_text(html)
    print("wrote", name)

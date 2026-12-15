(function () {
  var c = window.SITE_CONFIG || {};
  document.querySelectorAll("[data-brand]").forEach(function (e) { e.textContent = c.name || e.textContent; });
  document.querySelectorAll("[data-brand-en]").forEach(function (e) { e.textContent = c.nameEn || e.textContent; });
  document.querySelectorAll("[data-tagline]").forEach(function (e) { e.textContent = c.tagline || e.textContent; });
  if (c.name) document.title = c.name + " | " + (c.nameEn || "") + " — Entertainment";
  document.getElementById("year").textContent = new Date().getFullYear();

  var btn = document.getElementById("menuBtn"), nav = document.getElementById("mainNav");
  btn.addEventListener("click", function () { nav.classList.toggle("open"); });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); }); });

  /* ── Analytics: signup-free visitor + outbound-click counting (Abacus) ──
     Counts: pageviews, clicks-total, ep-<n>. Read proof at:
     https://abacus.jasoncameron.dev/info/duniyatakargolam-picteeai/pageviews
     (same URL with clicks-total / ep-59 etc.)
     Optional upgrade: set ga4 / goatcounter in SITE_CONFIG (index.html). */
  var NS = "duniyatakargolam-picteeai";
  function count(key) {
    try {
      var url = "https://abacus.jasoncameron.dev/hit/" + NS + "/" + key;
      if (navigator.sendBeacon) navigator.sendBeacon(url);
      else fetch(url, { mode: "no-cors", keepalive: true }).catch(function () {});
    } catch (e) {}
  }
  function trackEvent(name, ep) {
    count(ep ? "ep-" + ep : name);
    if (ep) count("clicks-total");
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, episode: ep || null });
    if (typeof gtag === "function") gtag("event", name, { episode: ep || "" });
    if (window.goatcounter && goatcounter.count) goatcounter.count({ path: name + (ep ? "-ep-" + ep : ""), event: true });
  }
  if (!/bot|crawl|spider/i.test(navigator.userAgent)) count("pageviews");
  if (c.ga4) {
    var gs = document.createElement("script");
    gs.async = true; gs.src = "https://www.googletagmanager.com/gtag/js?id=" + c.ga4;
    document.head.appendChild(gs);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date()); gtag("config", c.ga4);
  }
  if (c.goatcounter) {
    var gc = document.createElement("script");
    gc.async = true; gc.src = "//gc.zgo.at/count.js";
    gc.setAttribute("data-goatcounter", "https://" + c.goatcounter + ".goatcounter.com/count");
    document.head.appendChild(gc);
  }

  /* UTM on every YouTube link (idempotent; data.js links already carry it) */
  function ytLink(d) {
    var u = d.link || "#";
    if (u.indexOf("youtube.com") > -1 && u.indexOf("utm_source=") === -1) {
      u += (u.indexOf("?") > -1 ? "&" : "?") +
        "utm_source=duniyatakargolam.picteeai.online&utm_medium=website&utm_campaign=duniya-takar-golam" +
        (d.ep ? "&utm_content=ep-" + d.ep : "");
    }
    return u;
  }
  function epAttrs(d) { return ' data-ep="' + d.ep + '" class="ep-link"'; }

  function poster(d) {
    if (d.poster) return '<img src="' + d.poster + '" alt="' + d.title + '" loading="lazy">';
    var hue = d.hue || 350;
    return '<div class="poster-art" style="background:linear-gradient(150deg,hsl(' + hue + ',72%,42%),hsl(' + ((hue + 45) % 360) + ',80%,18%))">' +
      '<span class="poster-play">▶</span><b>' + d.title + '</b><small>' + (d.en || "") + '</small></div>';
  }

  /* ★ Episode 60 hero poster flow (owner plan):
     - youtubeLink empty (now): poster click -> Adsterra Smartlink only.
     - youtubeLink set: 1st poster click -> ad opens new tab AND
       "▶ ভিডিও দেখুন" button appears; button click (or 2nd poster
       click) -> YouTube video. Both clicks counted in analytics. */
  var heroLink = document.getElementById("heroAdLink");
  var heroYtBtn = document.getElementById("heroYtBtn");
  if (heroLink) {
    var adLink = (c.adsterraLink || "").trim();
    var ytLink60 = (c.youtubeLink || "").trim();
    if (ytLink60 && ytLink60.indexOf("youtube.com") > -1 && ytLink60.indexOf("utm_source=") === -1) {
      ytLink60 += (ytLink60.indexOf("?") > -1 ? "&" : "?") +
        "utm_source=duniyatakargolam.picteeai.online&utm_medium=website&utm_campaign=duniya-takar-golam&utm_content=ep-60";
    }
    var adShown = false;
    if (heroYtBtn && ytLink60) heroYtBtn.href = ytLink60;
    if (heroYtBtn) heroYtBtn.addEventListener("click", function () { trackEvent("hero_youtube_click", 60); });
    heroLink.addEventListener("click", function (e) {
      e.preventDefault();
      if (ytLink60 && adShown) {           /* 2nd click -> YouTube */
        trackEvent("hero_youtube_click", 60);
        window.open(ytLink60, "_blank", "noopener");
        return;
      }
      trackEvent("hero_ad_click", 60);     /* 1st click -> ad */
      if (adLink) window.open(adLink, "_blank", "noopener");
      adShown = true;
      if (ytLink60 && heroYtBtn) heroYtBtn.hidden = false;
    });
  }

  document.getElementById("dramaGrid").innerHTML = EPISODES.map(function (d) {
    return '<a class="card ep-link" data-ep="' + d.ep + '" href="' + ytLink(d) + '" target="_blank" rel="noopener">' + poster(d) +
      '<div class="card-body"><h3>' + d.title + '</h3><p>Prank King Entertainment</p>' +
      '<span class="badge">পর্ব ' + d.ep + '</span> <span class="views">▶ দেখুন</span></div></a>';
  }).join("");

  /* Top Ten = latest 10 episodes (bug fix: episode data has no `en` field) */
  document.getElementById("topList").innerHTML = EPISODES.slice(-10).reverse().map(function (d, i) {
    return '<li><span class="rank">' + (i + 1) + '</span><a class="ep-link" data-ep="' + d.ep + '" href="' + ytLink(d) +
      '" target="_blank" rel="noopener">' + d.title + ' <small>পর্ব ' + d.ep + '</small></a></li>';
  }).join("");

  document.getElementById("teamGrid").innerHTML = TEAM.map(function (t) {
    return '<div class="card team-card"><div class="avatar" style="background:linear-gradient(150deg,hsl(' + t.hue + ',65%,45%),hsl(' + ((t.hue + 40) % 360) + ',70%,22%))">' +
      t.name.charAt(0) + '</div><div class="card-body"><h3>' + t.name + '</h3><p>' + t.role + '</p></div></div>';
  }).join("");

  /* Outbound click counting (hero + grid + top ten) */
  document.querySelectorAll(".ep-link").forEach(function (a) {
    a.addEventListener("click", function () { trackEvent("youtube_click", a.getAttribute("data-ep")); });
  });
})();

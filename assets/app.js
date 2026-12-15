(function () {
  var c = window.SITE_CONFIG || {};
  document.querySelectorAll("[data-brand]").forEach(function (e) { e.textContent = c.name || e.textContent; });
  document.querySelectorAll("[data-brand-en]").forEach(function (e) { e.textContent = c.nameEn || e.textContent; });
  document.querySelectorAll("[data-tagline]").forEach(function (e) { e.textContent = c.tagline || e.textContent; });
  if (c.name) document.title = c.name + " | " + (c.nameEn || "") + " — Entertainment";
  document.getElementById("year").textContent = new Date().getFullYear();

  var wa = (c.whatsapp || "").replace(/\D/g, "");
  if (wa) {
    document.getElementById("waBtn").href = "https://wa.me/88" + wa;
    document.getElementById("waNum").textContent = "WhatsApp: " + c.whatsapp;
  }

  var btn = document.getElementById("menuBtn"), nav = document.getElementById("mainNav");
  btn.addEventListener("click", function () { nav.classList.toggle("open"); });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); }); });

  function poster(d) {
    if (d.poster) return '<img src="' + d.poster + '" alt="' + d.title + '" loading="lazy">';
    return '<div class="poster-art" style="background:linear-gradient(150deg,hsl(' + d.hue + ',72%,42%),hsl(' + ((d.hue + 45) % 360) + ',80%,18%))">' +
      '<span class="poster-play">▶</span><b>' + d.title + '</b><small>' + d.en + '</small></div>';
  }

  var hero=document.getElementById("heroEpisode");
  if(hero&&typeof HERO_EPISODE!=="undefined"){hero.innerHTML='<a class="hero-ep" href="'+HERO_EPISODE.link+'" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/'+HERO_EPISODE.id+'/maxresdefault.jpg" onerror="this.src=\''+HERO_EPISODE.poster+'\'" alt="'+HERO_EPISODE.title+'"><div class="hero-ep-body"><span class="badge">সর্বশেষ পর্ব</span><h2>'+HERO_EPISODE.title+'</h2><p>▶ YouTube-এ দেখুন</p></div></a>';}
  document.getElementById("dramaGrid").innerHTML = EPISODES.map(function (d) {
    return '<a class="card" href="' + d.link + '" target="_blank" rel="noopener">' + poster(d) +
      '<div class="card-body"><h3>' + d.title + '</h3><p>Prank King Entertainment</p>' +
      '<span class="badge">পর্ব ' + d.ep + '</span> <span class="views">▶ দেখুন</span></div></a>';
  }).join("");

  document.getElementById("topList").innerHTML = EPISODES.slice(-10).reverse().map(function (d, i) {
    return '<li><span class="rank">' + (i + 1) + '</span><a href="' + d.link + '" target="_blank" rel="noopener">' + d.title +
      ' <small>' + d.en + ' · ' + d.ep + '</small></a></li>';
  }).join("");

  document.getElementById("teamGrid").innerHTML = TEAM.map(function (t) {
    return '<div class="card team-card"><div class="avatar" style="background:linear-gradient(150deg,hsl(' + t.hue + ',65%,45%),hsl(' + ((t.hue + 40) % 360) + ',70%,22%))">' +
      t.name.charAt(0) + '</div><div class="card-body"><h3>' + t.name + '</h3><p>' + t.role + '</p></div></div>';
  }).join("");
})();

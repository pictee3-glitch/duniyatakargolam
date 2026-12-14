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

  document.getElementById("dramaGrid").innerHTML = DRAMAS.map(function (d) {
    return '<a class="card" href="' + d.link + '">' + poster(d) +
      '<div class="card-body"><h3>' + d.title + '</h3><p>' + d.en + '</p>' +
      '<span class="badge">' + d.ep + '</span> <span class="views">' + d.views + '</span></div></a>';
  }).join("");

  document.getElementById("topList").innerHTML = DRAMAS.slice(0, 10).map(function (d, i) {
    return '<li><span class="rank">' + (i + 1) + '</span><a href="' + d.link + '">' + d.title +
      ' <small>' + d.en + ' · ' + d.ep + '</small></a></li>';
  }).join("");

  document.getElementById("teamGrid").innerHTML = TEAM.map(function (t) {
    return '<div class="card team-card"><div class="avatar" style="background:linear-gradient(150deg,hsl(' + t.hue + ',65%,45%),hsl(' + ((t.hue + 40) % 360) + ',70%,22%))">' +
      t.name.charAt(0) + '</div><div class="card-body"><h3>' + t.name + '</h3><p>' + t.role + '</p></div></div>';
  }).join("");
})();

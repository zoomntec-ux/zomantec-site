/* زومانتك — تحميل محتوى الموقع من content.json */
(function () {
  var WA_DEFAULT = "201018696507";
  var C = null;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function media(p) {
    if (!p) return "";
    p = String(p);
    if (/^(https?:)?\/\//i.test(p) || p.indexOf("data:") === 0) return p;
    return p.replace(/^\.?\//, "");
  }

  function setText(key, val) {
    if (val == null || val === "") return;
    var els = document.querySelectorAll('[data-c="' + key + '"]');
    for (var i = 0; i < els.length; i++) els[i].textContent = val;
  }

  function waLinks(number) {
    var n = String(number || WA_DEFAULT).replace(/[^0-9]/g, "");
    var links = document.querySelectorAll("[data-wa]");
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      a.href = "https://wa.me/" + n + "?text=" + encodeURIComponent(a.getAttribute("data-wa"));
      a.target = "_blank";
      a.rel = "noopener";
    }
  }

  function renderStats(list) {
    var el = document.querySelector('[data-list="stats"]');
    if (!el || !list || !list.length) return;
    el.innerHTML = list.map(function (s) {
      var v = esc(s.value);
      if (/\+$/.test(v)) v = v.slice(0, -1) + "<i>+</i>";
      return '<div class="stat"><b>' + v + "</b><span>" + esc(s.label) + "</span></div>";
    }).join('<div class="sep"></div>');
  }

  function renderPackages(list) {
    var els = document.querySelectorAll('[data-list="packages"]');
    if (!els.length || !list || !list.length) return;
    var html = list.map(function (p, i) {
      var hot = !!(p.badge && p.badge.trim());
      var wa = "أهلاً زومانتك، مهتم بـ" + (p.name || "") + (p.price ? " (" + p.price + ")" : "");
      return '<div class="card pack p' + ((i % 3) + 1) + '">' +
        (hot ? '<span class="badge">' + esc(p.badge) + "</span>" : "") +
        '<div class="name">' + esc(p.name) + "</div>" +
        '<div class="price">' + esc(p.price) + "</div>" +
        '<div class="cur">جنيه</div>' +
        (p.desc && p.desc.trim() ? '<div class="desc">' + esc(p.desc) + "</div>" : "") +
        '<a class="btn ' + (hot ? "btn-wa" : "btn-ghost") + '" data-wa="' + esc(wa) + '">اطلبها الآن</a></div>';
    }).join("");
    for (var i = 0; i < els.length; i++) els[i].innerHTML = html;
  }

  function initials(name) {
    var parts = String(name || "").replace(/[\/|]/g, " ").trim().split(/\s+/).filter(function (w) { return w.length > 1; });
    return esc((parts[0] || "").charAt(0) + "." + (parts[1] || "").charAt(0));
  }

  function renderTeam(list) {
    var el = document.querySelector('[data-list="team"]');
    if (!el) return;
    if (!list || !list.length) { el.innerHTML = ""; return; }
    el.innerHTML = list.map(function (m) {
      var pic = m.photo
        ? '<img src="' + esc(media(m.photo)) + '" alt="' + esc(m.name) + '">'
        : '<div class="mono">' + initials(m.name) + "</div>";
      return '<div class="portrait">' + pic +
        '<div class="plate"><b>' + esc(m.name) + "</b><span>" + esc(m.role) + "</span></div></div>";
    }).join("");
  }

  function renderWorks(list) {
    var sec = document.getElementById("works-sec");
    var el = document.querySelector('[data-list="works"]');
    if (!el) return;
    if (!list || !list.length) {
      el.innerHTML = "";
      if (sec) sec.classList.add("opt");
      return;
    }
    if (sec) sec.classList.remove("opt");
    el.innerHTML = list.map(function (w) {
      return '<div class="card work">' +
        (w.image ? '<div class="wimg"><img src="' + esc(media(w.image)) + '" alt="' + esc(w.title) + '"></div>' : "") +
        "<h3>" + esc(w.title) + "</h3><p>" + esc(w.text) + "</p></div>";
    }).join("");
  }

  function renderFaq(list) {
    var el = document.querySelector('[data-list="faq"]');
    if (!el || !list || !list.length) return;
    el.innerHTML = list.map(function (f) {
      return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
    }).join("");
  }

  function optRow(id, val, key) {
    var row = document.getElementById(id);
    if (!row) return;
    if (val && String(val).trim()) {
      row.classList.remove("opt");
      var el = row.querySelector('[data-c="' + key + '"]');
      if (el) el.textContent = val;
    } else {
      row.classList.add("opt");
    }
  }

  function apply(data) {
    var c = data.contact || {};
    var h = data.home || {};

    setText("home.tag", h.tag);
    setText("home.hero1", h.hero1);
    setText("home.hero2", h.hero2);
    setText("home.lead", h.lead);
    setText("home.amazon_title", h.amazon_title);
    setText("home.amazon_text", h.amazon_text);

    setText("contact.phone", c.phone);
    setText("contact.address", c.address);
    setText("contact.hours", c.hours);

    var mails = document.querySelectorAll('[data-c="contact.email"]');
    for (var i = 0; i < mails.length; i++) {
      if (c.email) {
        mails[i].textContent = c.email;
        if (mails[i].tagName === "A") mails[i].href = "mailto:" + c.email;
      }
    }

    var story = document.querySelector('[data-html="about.story"]');
    if (story && data.about && data.about.story) {
      story.innerHTML = String(data.about.story).split(/\n\s*\n/).map(function (p) {
        return "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>";
      }).join("");
    }

    renderStats(data.stats);
    renderPackages(data.packages);
    renderTeam(data.team);
    renderWorks(data.works);
    renderFaq(data.faq);
    optRow("row-phone2", c.phone2, "contact.phone2");
    optRow("row-hours", c.hours, "contact.hours");

    waLinks(c.whatsapp);
  }

  waLinks(WA_DEFAULT);

  fetch("content.json?t=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data) return;
      C = data;
      try { apply(data); } catch (e) { /* الموقع يفضل شغال بالمحتوى الأصلي */ }
    })
    .catch(function () { /* offline أو الملف مش موجود */ });
})();

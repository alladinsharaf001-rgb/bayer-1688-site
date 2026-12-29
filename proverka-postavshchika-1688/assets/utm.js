// UTM persistence, payment placeholder handler, mobile menu, reveal, and buyer request form
(function () {
  var KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  var params = new URLSearchParams(location.search);
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem("utm") || "{}"); } catch (e) { saved = {}; }
  var found = false;
  KEYS.forEach(function (k) { if (params.get(k)) { saved[k] = params.get(k); found = true; } });
  if (found) { try { localStorage.setItem("utm", JSON.stringify(saved)); } catch (e) {} }

  document.querySelectorAll("a[data-keep-utm]").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    if (!href) return;
    try {
      var u = new URL(href, location.href);
      if (u.hostname === "t.me") return;
      KEYS.forEach(function (k) { if (saved[k] && !u.searchParams.get(k)) u.searchParams.set(k, saved[k]); });
      a.setAttribute("href", u.toString());
    } catch (e) {}
  });

  function showToast(msg) {
    var el = document.getElementById("site-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "site-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("show"); }, 4200);
  }

  // Mobile nav toggle
  var menuBtn = document.querySelector("[data-menu-btn]");
  var nav = document.querySelector("[data-nav]");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Tariff quick-pick buttons prefill the request form
  document.querySelectorAll("[data-pick-tariff]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sel = document.getElementById("f-tariff");
      if (sel) sel.value = btn.getAttribute("data-pick-tariff");
    });
  });

  // Buyer request form -> lead bot + copy
  var form = document.getElementById("lead-form");
  if (form) {
    function buildLeadText() {
      var g = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; };
      var lines = [
        "Заявка на поиск товара на 1688",
        "Тариф: " + (g("f-tariff") || "Предварительная оценка (0 ₽)"),
        "1. Товар / ссылка: " + (g("f-product") || "—"),
        "2. Характеристики: " + (g("f-specs") || "—"),
        "3. Объём / бюджет: " + (g("f-volume") || "—"),
        "4. Желаемая цена закупки: " + (g("f-target-price") || "—"),
        "5. Срочность: " + (g("f-urgency") || "—"),
        "6. Склад / консолидация в Китае: " + (g("f-warehouse") || "Нет"),
        "7. Контакт: " + (g("f-contact") || "—")
      ];
      if (saved.utm_source) lines.push("Источник: " + saved.utm_source + (saved.utm_content ? " / " + saved.utm_content : ""));
      return lines.join("\n");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var text = buildLeadText();
      var botUrl = "https://t.me/bayer_china_zayavki_bot?start=site_index";
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () {});
      window.open(botUrl, "_blank", "noopener");
      showToast("Текст заявки скопирован. Открываем бота — вставьте заявку в чат.");
    });

    var mailBtn = document.getElementById("lead-mailto");
    if (mailBtn) {
      mailBtn.addEventListener("click", function (e) {
        e.preventDefault();
        var text = buildLeadText();
        var href = mailBtn.getAttribute("href") || "https://t.me/bayer_china_zayavki_bot?start=site_index";
        if (href.indexOf("t.me/") !== -1) {
          if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () {});
          window.open(href, "_blank", "noopener");
          showToast("Текст заявки скопирован. Открываем бота — вставьте заявку в чат.");
          return;
        }
        var email = mailBtn.getAttribute("data-email") || "";
        if (!email) {
          if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () {});
          showToast("Почта ещё не указана — текст заявки скопирован, отправьте в Telegram.");
          return;
        }
        location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Заявка на поиск товара на 1688") + "&body=" + encodeURIComponent(text);
      });
    }

    var copyBtn = document.getElementById("lead-copy");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = buildLeadText();
        if (navigator.clipboard) {
          navigator.clipboard.writeText(text).then(function () {
            showToast("Текст заявки скопирован в буфер обмена.");
          }).catch(function () { showToast("Не удалось скопировать — нажмите «Отправить в Telegram»."); });
        }
      });
    }
  }

  // Subtle reveal
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js-ready");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  }
})();

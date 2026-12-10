/* Elm House Tree Services — main.js
   Menu sheet, entrance motion, and the enquiry builder (mailto with the
   visitor's choices filled in). Everything works without JS: the phone
   number and email are always visible on the page. */

(function () {
  "use strict";

  /* ---------- mobile menu sheet ---------- */
  var sheet = document.getElementById("sheet");
  if (sheet) {
    var openBtn = document.querySelector("[data-menu-open]");
    var closeBtn = sheet.querySelector("[data-menu-close]");
    function setSheet(open) {
      sheet.setAttribute("data-open", open ? "true" : "false");
      if (openBtn) openBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
      if (open) {
        var first = sheet.querySelector("a, button");
        if (first) first.focus();
      } else if (openBtn) {
        openBtn.focus();
      }
    }
    if (openBtn) openBtn.addEventListener("click", function () { setSheet(true); });
    if (closeBtn) closeBtn.addEventListener("click", function () { setSheet(false); });
    sheet.addEventListener("click", function (e) {
      if (e.target.closest("a")) setSheet(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setSheet(false);
    });
  }

  /* ---------- entrance motion ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var risers = document.querySelectorAll(
    ".hero__copy > *, .facts .fact, .svc__head > *, .price-list li, .svc__photo img, " +
    ".commercial__photo img, .commercial__grid h2, .commercial__grid .lead, .commercial__list li, " +
    ".reviews__score, .review, .work__photo img, .work__grid h2, .work__grid .lead, .work__list li, " +
    ".areas__list li, .contact__facts > div, .enquiry label, .enquiry button, .contact__grid h2, .contact__grid .lead, .areas__grid h2, #areas h2, #areas .lead"
  );
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = Math.min(i * 70, 280);
          el.style.transitionDelay = delay + "ms";
          el.classList.add("risen");
          io.unobserve(el);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -20px 0px" });
    Array.prototype.forEach.call(risers, function (el) {
      el.classList.add("rise");
      io.observe(el);
    });
    // Safety net: nothing may stay hidden. If anything is still waiting after 1.5s
    // (e.g. the observer missed, or the tab was background), reveal it all.
    setTimeout(function () {
      Array.prototype.forEach.call(risers, function (el) {
        el.classList.add("risen");
      });
    }, 1500);
  }

  /* ---------- enquiry builder (mailto) ---------- */
  var form = document.getElementById("enquiry");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = (data.get("name") || "").toString().trim();
      var phone = (data.get("phone") || "").toString().trim();
      var location = (data.get("location") || "").toString().trim();
      var message = (data.get("message") || "").toString().trim();

      if (!name || !phone) {
        alert("Please add your name and a contact number so we can get back to you.");
        return;
      }

      var subject = "Quote request" + (location ? " (" + location + ")" : "") + " via elmhousetreeservices.co.uk";
      var bodyLines = [
        "Name: " + name,
        "Phone: " + phone,
        location ? "Location: " + location : null,
        "",
        message ? "Job details:" : "Please could you give me a quote.",
        message
      ].filter(function (l) { return l !== null; });

      var mailto = "mailto:hello@elmhousetreeservices.co.uk" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(bodyLines.join("\n"));
      window.location.href = mailto;

      var submit = form.querySelector('button[type="submit"]');
      if (submit) {
        var original = submit.textContent;
        submit.textContent = "Opening your email app…";
        setTimeout(function () { submit.textContent = original; }, 4000);
      }
    });
  }

  /* ---------- current year in footer ---------- */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());
})();

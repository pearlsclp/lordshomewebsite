/* ============================================================
   Lord's Home Nepal — interactions
   Vanilla JS, no dependencies
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  var header = document.querySelector("#siteHeader");

  /* ---------- Smooth scroll with sticky offset ---------- */
  function headerOffset() { return header ? header.offsetHeight : 0; }
  $all('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      closeMobileNav();
      var top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset() + 2;
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
      history.replaceState(null, "", id);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMobileNav();
  });

  /* ---------- Mobile menu ---------- */
  var navToggle = $("#navToggle");
  var primaryNav = $("#primaryNav");
  function closeMobileNav() {
    if (!navToggle || !primaryNav) return;
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  }
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var open = !primaryNav.classList.contains("is-open");
      primaryNav.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    });
  }

  /* ---------- Gallery lightbox ---------- */
  var galleryItems = $all("[data-lightbox]");
  var lightbox = $("#lightbox");
  var lbImage = $("#lbImage");
  var lbClose = $("#lbClose");
  var lbPrev = $("#lbPrev");
  var lbNext = $("#lbNext");
  var lbIndex = 0;
  var lbLastFocus = null;

  function openLightbox(i) {
    if (!lightbox || !lbImage || !galleryItems.length) return;
    lbIndex = (i + galleryItems.length) % galleryItems.length;
    var item = galleryItems[lbIndex];
    lbImage.src = item.getAttribute("data-src") || $("img", item).src;
    lbImage.alt = item.getAttribute("data-alt") || $("img", item).alt || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lbClose) lbClose.focus();
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lbLastFocus) { lbLastFocus.focus(); lbLastFocus = null; }
  }
  galleryItems.forEach(function (item, i) {
    item.addEventListener("click", function () {
      lbLastFocus = item;
      openLightbox(i);
    });
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", function () { openLightbox(lbIndex - 1); });
  if (lbNext) lbNext.addEventListener("click", function () { openLightbox(lbIndex + 1); });
  if (lightbox) lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });

  /* ---------- Modals (news + policy) ---------- */
  var newsModal = $("#newsModal");
  var newsTitle = $("#newsModalTitle");
  var newsBody = $("#newsModalBody");
  var policyModal = $("#policyModal");
  var policyTitle = $("#policyTitle");
  var policyBody = $("#policyBody");

  var newsContent = {
    award: {
      title: "A young artist from our home wins first place at the Rotaract drawing contest",
      body: "<p>On 13 September 2026, to mark Children's Day, the Rotaract Club of Dharan held a drawing contest at Shree Shikshya Jyoti Basic School. One of our students took first place — a moment of real pride for the whole home.</p><p>His creativity and imagination were recognised with a trophy and a certificate of achievement. Moments like this remind us why we invest in arts, encouragement and confidence. Thank you to the Rotaract Club of Dharan for celebrating our children.</p>"
    },
    arts: {
      title: "Creative arts and Nepal Scouts build confidence",
      body: "<p>Every week our children take part in art sessions and Nepal Scouts activities. From painting to teamwork challenges, these programmes give them room to express themselves, try new things and build friendships.</p><p>Supporters make these activities possible — thank you for giving our children a childhood full of colour and possibility.</p>"
    },
    health: {
      title: "Health and dental screening for every child",
      body: "<p>This month every child at Lord's Home Nepal received a full health and dental check-up. Regular screening helps us catch small problems early and keep our children healthy, happy and ready to learn.</p><p>Your donations fund medicines, check-ups and nutrition. Thank you for caring for the whole child.</p>"
    }
  };

  var policyContent = {
    child: {
      title: "Child Protection Policy",
      body: "<p>Lord's Home Nepal is committed to the safety, dignity and wellbeing of every child in our care. Our child protection policy sets out how we prevent harm, respond to concerns, and hold ourselves accountable.</p><p>The full policy document is available on request — please email <a href=\"mailto:lordshomenepal585@gmail.com\">lordshomenepal585@gmail.com</a>.</p>"
    },
    privacy: {
      title: "Privacy",
      body: "<p>We respect your privacy. Contact details you share with us are used only to respond to you, and are never sold.</p><p>To ask about your data, email <a href=\"mailto:lordshomenepal585@gmail.com\">lordshomenepal585@gmail.com</a>. Children in our care are never named publicly.</p>"
    }
  };

  var modalLastFocus = null;
  function showModal(modal) {
    if (!modal) return;
    modalLastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var closeBtn = $("[data-close-modal]", modal);
    if (closeBtn) closeBtn.focus();
  }
  function hideModal(modal) {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (modalLastFocus) { modalLastFocus.focus(); modalLastFocus = null; }
  }
  $all("[data-news-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-news-open");
      var data = newsContent[key];
      if (!data || !newsModal) return;
      if (newsTitle) newsTitle.textContent = data.title;
      if (newsBody) newsBody.innerHTML = data.body;
      showModal(newsModal);
    });
  });
  $all("[data-policy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-policy");
      var data = policyContent[key];
      if (!data || !policyModal) return;
      if (policyTitle) policyTitle.textContent = data.title;
      if (policyBody) policyBody.innerHTML = data.body;
      showModal(policyModal);
    });
  });
  $all("[data-close-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      hideModal(btn.closest(".modal"));
    });
  });
  [newsModal, policyModal].forEach(function (modal) {
    if (!modal) return;
    modal.addEventListener("click", function (e) {
      if (e.target === modal) hideModal(modal);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (lightbox && !lightbox.hidden) closeLightbox();
    if (newsModal && !newsModal.hidden) hideModal(newsModal);
    if (policyModal && !policyModal.hidden) hideModal(policyModal);
  });

  /* ---------- Year ---------- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Keyboard nav for lightbox ---------- */
  document.addEventListener("keydown", function (e) {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "ArrowLeft") openLightbox(lbIndex - 1);
    if (e.key === "ArrowRight") openLightbox(lbIndex + 1);
  });
})();

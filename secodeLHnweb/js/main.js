/* ============================================================
   Lord's Home Nepal — interactions
   Vanilla JS, no dependencies
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------- Toast ---------- */
  var toast = $("#toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 6500);
  }

  /* ---------- Sticky header shadow + back to top ---------- */
  var header = $("#siteHeader");
  var toTop = $("#toTop");
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (toTop) toTop.hidden = y < 600;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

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
      closeAllDropdowns();
      var top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset() + 2;
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
      history.replaceState(null, "", id);
    });
  });

  /* ---------- Dropdowns (desktop) + accordions (mobile) ---------- */
  var dropdownItems = $all(".nav-item[data-dropdown]");
  function closeAllDropdowns(except) {
    dropdownItems.forEach(function (item) {
      if (item === except) return;
      item.classList.remove("is-open");
      var btn = $(".nav-link", item);
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }
  dropdownItems.forEach(function (item) {
    var btn = $(".nav-link", item);
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var open = item.classList.contains("is-open");
      closeAllDropdowns(item);
      item.classList.toggle("is-open", !open);
      btn.setAttribute("aria-expanded", String(!open));
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-item[data-dropdown]")) closeAllDropdowns();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllDropdowns();
      closeMobileNav();
    }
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
      if (open) primaryNav.style.maxHeight = "";
    });
  }

  /* ---------- Count-up stats ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count-to")) || 0;
    if (reduceMotion) { el.textContent = String(target); return; }
    var start = performance.now();
    var dur = 1400;
    function frame(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = String(target);
    }
    requestAnimationFrame(frame);
  }
  var statsBox = $(".stats");
  if (statsBox) {
    var counted = false;
    var runCount = function () {
      if (counted) return;
      counted = true;
      $all("[data-count-to]", statsBox).forEach(animateCount);
    };
    if ("IntersectionObserver" in window) {
      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { runCount(); co.disconnect(); } });
      }, { threshold: 0.4 });
      co.observe(statsBox);
    } else { runCount(); }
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
      title: "A Young Artist From Our Home Wins 1st Place at the Rotaract Drawing Contest",
      body: "<p>On 13 September 2026, to mark Children's Day, the Rotaract Club of Dharan held a drawing contest at Shree Shikshya Jyoti Basic School. One of our students took first place — a moment of real pride for the whole home.</p><p>His creativity and imagination were recognised with a trophy and a certificate of achievement. Moments like this remind us why we invest in arts, encouragement and confidence. Thank you to the Rotaract Club of Dharan for celebrating our children.</p>"
    },
    arts: {
      title: "Creative Arts & Nepal Scouts Build Confidence",
      body: "<p>Every week our children take part in art sessions and Nepal Scouts activities. From painting to teamwork challenges, these programmes give them room to express themselves, try new things and build friendships.</p><p>Supporters make these activities possible — thank you for giving our children a childhood full of colour and possibility.</p>"
    },
    health: {
      title: "Routine Health & Dental Screening for Every Child",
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
      body: "<p>We respect your privacy. Contact details you share with us are used only to respond to you and to share news about the home, and are never sold.</p><p>To ask about your data, or to be removed from our list, email <a href=\"mailto:lordshomenepal585@gmail.com\">lordshomenepal585@gmail.com</a>. Children in our care are never named publicly.</p>"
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

  /* ---------- Donation form ---------- */
  var donateForm = $("#donateForm");
  var amountInput = $("#amount");
  var amountError = $("#amountError");
  var donateMessage = $("#donateMessage");
  var monthly = $("#monthly");
  var frequency = $("#frequency");
  var presets = $all(".preset");
  var impactTiles = $all("[data-impact-amount]");
  var MAX_AMOUNT = 1000000;
  var MIN_AMOUNT = 100;

  function setActivePreset(value) {
    presets.forEach(function (p) {
      var amt = p.getAttribute("data-amount");
      p.classList.toggle("is-active", String(amt) === String(value) && amt !== null);
    });
  }
  function formatNPR(n) {
    try { return new Intl.NumberFormat("en-IN").format(n); }
    catch (err) { return String(n); }
  }

  presets.forEach(function (p) {
    p.addEventListener("click", function () {
      if (p.hasAttribute("data-custom")) {
        presets.forEach(function (x) { x.classList.remove("is-active"); });
        if (amountInput) { amountInput.value = ""; amountInput.focus(); }
        if (amountError) amountError.textContent = "";
        return;
      }
      var amt = p.getAttribute("data-amount");
      if (amountInput) amountInput.value = amt;
      setActivePreset(amt);
      if (amountError) amountError.textContent = "";
    });
  });

  if (amountInput) {
    amountInput.addEventListener("input", function () {
      if (amountError) amountError.textContent = "";
      setActivePreset(amountInput.value);
    });
  }

  impactTiles.forEach(function (tile) {
    tile.addEventListener("click", function () {
      var amt = tile.getAttribute("data-impact-amount");
      if (amountInput) amountInput.value = amt;
      setActivePreset(amt);
      if (amountError) amountError.textContent = "";
      if (donateForm) {
        var top = donateForm.getBoundingClientRect().top + window.pageYOffset - headerOffset() - 12;
        window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
        if (amountInput) setTimeout(function () { amountInput.focus(); }, reduceMotion ? 0 : 450);
      }
      showToast("रू " + formatNPR(Number(amt)) + " selected. Continue below to give.");
    });
  });

  if (monthly && frequency) {
    monthly.addEventListener("change", function () {
      frequency.disabled = !monthly.checked;
    });
  }

  if (donateForm) {
    donateForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var raw = amountInput ? amountInput.value.trim() : "";
      var value = Number(raw);
      var error = "";
      if (!raw) error = "Please enter a donation amount.";
      else if (!isFinite(value)) error = "Please enter a valid number.";
      else if (value < MIN_AMOUNT) error = "Minimum donation is रू " + formatNPR(MIN_AMOUNT) + ".";
      else if (value > MAX_AMOUNT) error = "Please enter an amount under रू " + formatNPR(MAX_AMOUNT) + ".";
      else if (!Number.isInteger(value)) error = "Please enter a whole rupee amount.";

      if (error) {
        if (amountError) amountError.textContent = error;
        if (donateMessage) { donateMessage.textContent = ""; donateMessage.classList.remove("is-ok"); }
        if (amountInput) amountInput.focus();
        return;
      }
      if (amountError) amountError.textContent = "";
      var cadence = (monthly && monthly.checked) ? "monthly" : "one-time";
      var msg = "Thank you! Your " + cadence + " gift of रू " + formatNPR(value) +
        " is noted. This preview isn't connected to payments yet — email lordshomenepal585@gmail.com or call +977 9851041095 to give today.";
      if (donateMessage) { donateMessage.textContent = msg; donateMessage.classList.add("is-ok"); }
      showToast("Thank you! This demo isn't connected to payments — contact us to give today.");
    });
  }

  /* ---------- Newsletter form ---------- */
  var nlForm = $("#newsletterForm");
  var nlEmail = $("#nlEmail");
  var nlError = $("#nlError");
  var nlMessage = $("#nlMessage");
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  if (nlForm) {
    nlForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = nlEmail ? nlEmail.value.trim() : "";
      if (!v) {
        if (nlError) nlError.textContent = "Please enter your email address.";
        if (nlEmail) nlEmail.focus();
        return;
      }
      if (!validEmail(v)) {
        if (nlError) nlError.textContent = "Please enter a valid email address.";
        if (nlEmail) nlEmail.focus();
        return;
      }
      if (nlError) nlError.textContent = "";
      if (nlMessage) nlMessage.textContent = "Thanks! This is a demo sign-up — email us to be added to the list.";
      showToast("Thanks for subscribing! (Demo — email us to be added.)");
      nlForm.reset();
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = $all(".section-head, .about-copy, .about-media, .cards-grid, .gallery-grid, .news-grid, .donate-grid, .footer-grid");
  revealEls.forEach(function (el) { el.classList.add("reveal"); });
  if ("IntersectionObserver" in window && !reduceMotion) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); ro.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { ro.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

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

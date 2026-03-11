/**
 * ============================================================
 *  SUDHA DRIVING SCHOOL – Main JavaScript
 * ============================================================
 *  Features:
 *  - Dynamic contact info from config.js
 *  - Mobile navigation
 *  - Scroll animations (fade-up)
 *  - Counter animations
 *  - Gallery filter & lightbox
 *  - Contact form with validation & anti-spam
 *  - Back to top button
 *  - Rate limiting for form
 * ============================================================
 */

(function () {
  "use strict";

  /* ══════════════════════════════════════════════════════ */
  /*  1. APPLY CONFIG (editable contact details)           */
  /* ══════════════════════════════════════════════════════ */
  function applyConfig() {
    const c = window.SITE_CONFIG;
    if (!c) return;

    // Phone links
    const phoneEls = document.querySelectorAll(
      "#topPhone, #heroCallBtn, #ctaCallBtn, #contactCallBtn, #contactPhone"
    );
    phoneEls.forEach((el) => {
      if (!el) return;
      const a = el.tagName === "A" ? el : el.querySelector("a");
      if (a) {
        a.href = `tel:${c.phone}`;
        const span = a.querySelector("span");
        if (span) span.textContent = c.phoneDisplay;
        else if (
          a.id === "contactPhone" ||
          a.id === "heroCallBtn" ||
          a.id === "ctaCallBtn" ||
          a.id === "contactCallBtn"
        ) {
          // keep icon, update text
        }
      }
    });

    // Footer phone
    const fp = document.querySelector("#footerPhone a");
    if (fp) {
      fp.href = `tel:${c.phone}`;
      fp.textContent = c.phoneDisplay;
    }

    // WhatsApp links
    const waMsg = encodeURIComponent(
      "Hi, I want to know about driving courses"
    );
    const waUrl = `https://wa.me/${c.whatsapp}?text=${waMsg}`;
    const waEls = document.querySelectorAll(
      "#heroWhatsAppBtn, #whatsappFloat, #contactWhatsApp, #contactWhatsAppBtn, #ctaWhatsApp"
    );
    waEls.forEach((el) => {
      if (el) el.href = waUrl;
    });

    // Footer WhatsApp
    const fwa = document.querySelector("#footerWhatsApp a");
    if (fwa) fwa.href = `https://wa.me/${c.whatsapp}`;

    // Email
    const emailEls = document.querySelectorAll("#topEmail, #contactEmail");
    emailEls.forEach((el) => {
      if (!el) return;
      const a = el.tagName === "A" ? el : el.querySelector("a");
      if (a) {
        a.href = `mailto:${c.email}`;
        const span = a.querySelector("span");
        if (span) span.textContent = c.email;
        else if (a.id === "contactEmail") a.textContent = c.email;
      }
    });

    const fe = document.querySelector("#footerEmail a");
    if (fe) {
      fe.href = `mailto:${c.email}`;
      fe.textContent = c.email;
    }

    // Address
    const fullAddr = `${c.address.line1}, ${c.address.line2}, ${c.address.city}, ${c.address.state} ${c.address.pincode}`;
    const ca = document.getElementById("contactAddress");
    if (ca) ca.innerHTML = fullAddr.replace(/, /g, ",<br />");
    const fa = document.querySelector("#footerAddress span");
    if (fa) fa.textContent = fullAddr;

    // Google Maps
    const mapIframes = document.querySelectorAll(".map-container iframe");
    mapIframes.forEach((iframe) => {
      if (c.googleMapsEmbed) iframe.src = c.googleMapsEmbed;
    });

    // Stats / counter targets
    if (c.stats) {
      document.querySelectorAll(".counter").forEach((el) => {
        const label = el
          .closest(".stat-item, .hero-stat")
          ?.querySelector(".stat-label, .label")
          ?.textContent?.toLowerCase();
        if (!label) return;
        if (label.includes("student"))
          el.dataset.target = c.stats.studentsTrainedTarget;
        if (label.includes("year"))
          el.dataset.target = c.stats.yearsExperienceTarget;
        if (label.includes("pass"))
          el.dataset.target = c.stats.passRateTarget;
        if (label.includes("vehicle"))
          el.dataset.target = c.stats.vehiclesTarget;
      });
    }
  }

  /* ══════════════════════════════════════════════════════ */
  /*  2. MOBILE NAVIGATION                                 */
  /* ══════════════════════════════════════════════════════ */
  function initMobileNav() {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    const overlay = document.getElementById("mobileOverlay");
    if (!hamburger || !navLinks) return;

    function toggleNav() {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
      if (overlay) overlay.classList.toggle("active");
      document.body.style.overflow = navLinks.classList.contains("active")
        ? "hidden"
        : "";
    }

    function closeNav() {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");
      if (overlay) overlay.classList.remove("active");
      document.body.style.overflow = "";
    }

    hamburger.addEventListener("click", toggleNav);
    if (overlay) overlay.addEventListener("click", closeNav);

    // Close on link click
    navLinks.querySelectorAll("a:not(.btn)").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ══════════════════════════════════════════════════════ */
  /*  3. HEADER SCROLL EFFECT                              */
  /* ══════════════════════════════════════════════════════ */
  function initHeaderScroll() {
    const header = document.getElementById("header");
    if (!header) return;

    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          header.classList.toggle("scrolled", window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  /* ══════════════════════════════════════════════════════ */
  /*  4. SCROLL ANIMATIONS (Intersection Observer)         */
  /* ══════════════════════════════════════════════════════ */
  function initScrollAnimations() {
    const fadeEls = document.querySelectorAll(".fade-up");
    if (!fadeEls.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    fadeEls.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 0.1}s`;
      observer.observe(el);
    });
  }

  /* ══════════════════════════════════════════════════════ */
  /*  5. COUNTER ANIMATION                                 */
  /* ══════════════════════════════════════════════════════ */
  function initCounters() {
    const counters = document.querySelectorAll(".counter, .hero-stat .number");
    if (!counters.length) return;

    const animated = new Set();

    function animateCounter(el) {
      if (animated.has(el)) return;
      animated.add(el);

      const target = parseInt(el.dataset.target, 10) || 0;
      const suffix = el.dataset.suffix || "";
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      function update() {
        current += increment;
        if (current >= target) {
          el.textContent = target.toLocaleString() + suffix;
          return;
        }
        el.textContent = Math.floor(current).toLocaleString() + suffix;
        requestAnimationFrame(update);
      }
      update();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) animateCounter(entry.target);
        });
      },
      { threshold: 0.3 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  /* ══════════════════════════════════════════════════════ */
  /*  6. GALLERY FILTER & LIGHTBOX                         */
  /* ══════════════════════════════════════════════════════ */
  function initGallery() {
    // Filter
    const filterBtns = document.querySelectorAll(".gallery-filter-btn");
    const items = document.querySelectorAll(".gallery-item");
    if (!filterBtns.length) return;

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.dataset.filter;

        items.forEach((item) => {
          if (filter === "all" || item.dataset.category === filter) {
            item.style.display = "";
          } else {
            item.style.display = "none";
          }
        });
      });
    });

    // Lightbox
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxClose = document.getElementById("lightboxClose");
    if (!lightbox) return;

    items.forEach((item) => {
      item.addEventListener("click", () => {
        const img = item.querySelector("img");
        if (img) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          lightbox.classList.add("active");
          document.body.style.overflow = "hidden";
        }
      });
    });

    function closeLightbox() {
      lightbox.classList.remove("active");
      document.body.style.overflow = "";
      lightboxImg.src = "";
    }

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  /* ══════════════════════════════════════════════════════ */
  /*  7. CONTACT FORM (Validation + Anti-Spam)             */
  /* ══════════════════════════════════════════════════════ */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    // Rate limiting
    let lastSubmit = 0;
    const RATE_LIMIT_MS = 30000; // 30 seconds between submissions

    // Timestamp bot detection
    const formLoadTime = Date.now();

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // ── Anti-spam checks ──────────────────────────
      // 1. Honeypot
      const honeypot = document.getElementById("website");
      if (honeypot && honeypot.value.trim() !== "") {
        showStatus("success", "Thank you! We will contact you soon.");
        return;
      }

      // 2. Time-based bot detection (< 3 seconds = bot)
      if (Date.now() - formLoadTime < 3000) {
        showStatus("success", "Thank you! We will contact you soon.");
        return;
      }

      // 3. Rate limiting
      if (Date.now() - lastSubmit < RATE_LIMIT_MS) {
        showStatus(
          "error",
          "Please wait before submitting again."
        );
        return;
      }

      // ── Validation ────────────────────────────────
      let isValid = true;

      // Name
      const name = document.getElementById("name");
      if (!name.value.trim() || name.value.trim().length < 2) {
        setError(name);
        isValid = false;
      } else if (!/^[a-zA-Z\s.'-]+$/.test(name.value.trim())) {
        setError(name, "Name contains invalid characters");
        isValid = false;
      } else {
        clearError(name);
      }

      // Phone
      const phone = document.getElementById("phone");
      const phoneVal = phone.value.replace(/[\s\-]/g, "");
      if (!phoneVal || !/^[+]?[0-9]{10,15}$/.test(phoneVal)) {
        setError(phone, "Please enter a valid phone number (10-15 digits)");
        isValid = false;
      } else {
        clearError(phone);
      }

      // Email (optional but validate if provided)
      const email = document.getElementById("email");
      if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        setError(email, "Please enter a valid email address");
        isValid = false;
      } else {
        clearError(email);
      }

      // Course
      const course = document.getElementById("course");
      if (!course.value) {
        setError(course);
        isValid = false;
      } else {
        clearError(course);
      }

      // Message - sanitize
      const message = document.getElementById("message");
      if (message.value.length > 1000) {
        setError(message, "Message is too long (max 1000 characters)");
        isValid = false;
      } else {
        clearError(message);
      }

      if (!isValid) return;

      // ── XSS Prevention: sanitize inputs ───────────
      const sanitize = (str) =>
        str
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#x27;");

      const formData = {
        name: sanitize(name.value.trim()),
        phone: sanitize(phone.value.trim()),
        email: sanitize(email.value.trim()),
        course: sanitize(course.value),
        message: sanitize(message.value.trim()),
        timestamp: new Date().toISOString(),
      };

      // ── Submit (static site – show success + WhatsApp) ─
      lastSubmit = Date.now();
      const submitBtn = document.getElementById("submitBtn");
      submitBtn.disabled = true;
      submitBtn.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i> Sending...';

      // Simulate async (for when you add a backend)
      setTimeout(() => {
        // Build WhatsApp message with form data
        const c = window.SITE_CONFIG || {};
        const waNumber = c.whatsapp || "919876543210";
        const waText = encodeURIComponent(
          `Hello! I'm interested in your driving courses.\n\n` +
            `Name: ${formData.name}\n` +
            `Phone: ${formData.phone}\n` +
            `Email: ${formData.email || "Not provided"}\n` +
            `Course: ${formData.course}\n` +
            `Message: ${formData.message || "No message"}`
        );
        const waLink = `https://wa.me/${waNumber}?text=${waText}`;

        showStatus(
          "success",
          `Thank you, ${formData.name}! Your enquiry has been received. ` +
            `<a href="${waLink}" target="_blank" rel="noopener noreferrer" style="color:#16a34a;text-decoration:underline;font-weight:600;">` +
            `Click here to also reach us on WhatsApp</a> for a faster response.`
        );

        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML =
          '<i class="fas fa-paper-plane"></i> Send Message';
      }, 1500);
    });

    function setError(input, customMsg) {
      const group = input.closest(".form-group");
      if (group) {
        group.classList.add("error");
        if (customMsg) {
          const errEl = group.querySelector(".error-message");
          if (errEl) errEl.textContent = customMsg;
        }
      }
    }

    function clearError(input) {
      const group = input.closest(".form-group");
      if (group) group.classList.remove("error");
    }

    function showStatus(type, msg) {
      const status = document.getElementById("formStatus");
      if (!status) return;
      status.className = `form-status ${type}`;
      status.innerHTML = msg;
      status.style.display = "block";

      if (type === "success") {
        setTimeout(() => {
          status.style.display = "none";
        }, 15000);
      }
    }

    // Real-time validation
    form.querySelectorAll("input, select, textarea").forEach((input) => {
      input.addEventListener("input", () => clearError(input));
    });
  }

  /* ══════════════════════════════════════════════════════ */
  /*  8. BACK TO TOP                                       */
  /* ══════════════════════════════════════════════════════ */
  function initBackToTop() {
    const btn = document.getElementById("backToTop");
    if (!btn) return;

    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          btn.classList.toggle("visible", window.scrollY > 400);
          ticking = false;
        });
        ticking = true;
      }
    });

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ══════════════════════════════════════════════════════ */
  /*  9. CURRENT YEAR IN FOOTER                            */
  /* ══════════════════════════════════════════════════════ */
  function setCurrentYear() {
    const el = document.getElementById("currentYear");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ══════════════════════════════════════════════════════ */
  /*  10. INIT ALL                                         */
  /* ══════════════════════════════════════════════════════ */
  document.addEventListener("DOMContentLoaded", () => {
    applyConfig();
    initMobileNav();
    initHeaderScroll();
    initScrollAnimations();
    initCounters();
    initGallery();
    initContactForm();
    initBackToTop();
    setCurrentYear();
  });
})();

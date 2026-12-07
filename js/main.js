/*
 * Muhammad Nabil Dhaifullah — Portfolio
 * Vanilla JavaScript, no dependencies. Every feature checks that its markup
 * exists, so the same file works on index.html and on project detail pages.
 */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function $all(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function scrollBehavior() {
    return reduceMotion.matches ? "auto" : "smooth";
  }

  /* ------------------------------------------------------------------
   * 1. Header state + mobile navigation
   * ------------------------------------------------------------------ */
  function initHeader() {
    var header = $("[data-header]");
    if (!header) return;

    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initMobileNav() {
    var toggle = $("[data-nav-toggle]");
    var nav = $("[data-nav]");
    if (!toggle || !nav) return;

    var label = $("[data-nav-toggle-label]", toggle);
    var desktop = window.matchMedia("(min-width: 900px)");

    function setOpen(open, options) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("is-locked", open);
      if (label) label.textContent = open ? "Close" : "Menu";

      // Hidden menu links must not be reachable with Tab on small screens.
      if (desktop.matches) {
        nav.removeAttribute("inert");
      } else if (open) {
        nav.removeAttribute("inert");
      } else {
        nav.setAttribute("inert", "");
      }

      if (open) {
        var firstLink = $("a", nav);
        if (firstLink) firstLink.focus({ preventScroll: true });
      } else if (options && options.returnFocus) {
        toggle.focus({ preventScroll: true });
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Close after choosing a link.
    $all("a", nav).forEach(function (link) {
      link.addEventListener("click", function () {
        if (!desktop.matches) setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false, { returnFocus: true });
      }
    });

    function onBreakpoint() {
      setOpen(false);
    }
    if (desktop.addEventListener) {
      desktop.addEventListener("change", onBreakpoint);
    } else if (desktop.addListener) {
      desktop.addListener(onBreakpoint);
    }
    setOpen(false);
  }

  /* ------------------------------------------------------------------
   * 2. Scroll-spy: marks the nav / table-of-contents link of the
   *    section currently in view with aria-current="true".
   * ------------------------------------------------------------------ */
  function initScrollSpy() {
    var links = $all("[data-spy]").filter(function (link) {
      var hash = link.getAttribute("href");
      return hash && hash.charAt(0) === "#" && document.getElementById(hash.slice(1));
    });
    if (!links.length) return;

    var sections = links.map(function (link) {
      return document.getElementById(link.getAttribute("href").slice(1));
    });

    var ticking = false;

    function update() {
      ticking = false;
      var marker = window.innerHeight * 0.35;
      var activeIndex = 0;

      sections.forEach(function (section, index) {
        if (section.getBoundingClientRect().top - marker <= 0) activeIndex = index;
      });

      // At the very bottom of the page, the last section is active.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        activeIndex = sections.length - 1;
      }

      links.forEach(function (link, index) {
        if (index === activeIndex) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
  }

  /* ------------------------------------------------------------------
   * 3. Reveal-on-scroll (skipped entirely when reduced motion is on)
   * ------------------------------------------------------------------ */
  function initReveal() {
    var items = $all(".reveal");
    if (!items.length) return;

    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    items.forEach(function (item) { observer.observe(item); });

    // Content reached by an anchor link (or printed) must never stay hidden.
    window.addEventListener("beforeprint", function () {
      items.forEach(function (item) { item.classList.add("is-visible"); });
    });
  }

  /* ------------------------------------------------------------------
   * 4. YouTube "facade": the iframe is only loaded after a click, which
   *    keeps the page fast. Without JavaScript, the play link simply
   *    opens the video on YouTube.
   * ------------------------------------------------------------------ */
  function activateVideo(container) {
    if (!container || container.classList.contains("is-playing")) return;

    var id = container.getAttribute("data-youtube");
    if (!id) return;

    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
    iframe.title = container.getAttribute("data-video-title") || "YouTube video";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");

    container.innerHTML = "";
    container.appendChild(iframe);
    container.classList.add("is-playing");
    iframe.focus({ preventScroll: true });
  }

  function initVideos() {
    // YouTube embeds refuse to play from file:// pages; keep the links instead.
    var canEmbed = window.location.protocol === "http:" || window.location.protocol === "https:";

    $all("[data-video-play]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        if (!canEmbed || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        activateVideo(link.closest("[data-youtube]"));
      });
    });

    $all("[data-video-trigger]").forEach(function (button) {
      button.addEventListener("click", function (event) {
        var target = document.getElementById(button.getAttribute("data-video-trigger"));
        if (!canEmbed || !target || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
        activateVideo(target);
      });
    });
  }

  /* ------------------------------------------------------------------
   * 5. Gallery lightbox (native <dialog>)
   *    Keyboard: Enter/Space opens, ←/→ navigate, Esc closes.
   * ------------------------------------------------------------------ */
  function initLightbox() {
    var dialog = $("[data-lightbox]");
    var gallery = $("[data-gallery]");
    if (!dialog || !gallery || typeof dialog.showModal !== "function") return;

    var triggers = $all("[data-full]", gallery);
    var image = $("[data-lightbox-img]", dialog);
    var caption = $("[data-lightbox-caption]", dialog);
    var counter = $("[data-lightbox-counter]", dialog);
    var current = 0;
    var lastTrigger = null;

    function pad(number) {
      return number < 10 ? "0" + number : String(number);
    }

    function preload(index) {
      var trigger = triggers[(index + triggers.length) % triggers.length];
      var img = new Image();
      img.src = trigger.getAttribute("data-full");
    }

    function show(index) {
      current = (index + triggers.length) % triggers.length;
      var trigger = triggers[current];
      var thumb = $("img", trigger);

      image.src = trigger.getAttribute("data-full");
      image.alt = thumb ? thumb.alt : "";
      if (thumb) {
        image.width = thumb.width;
        image.height = thumb.height;
      }
      caption.textContent = trigger.getAttribute("data-caption") || "";
      counter.textContent = pad(current + 1) + " / " + pad(triggers.length);

      preload(current + 1);
      preload(current - 1);
    }

    function open(index, trigger) {
      lastTrigger = trigger;
      show(index);
      dialog.showModal();
      document.body.classList.add("is-locked");
    }

    triggers.forEach(function (trigger, index) {
      trigger.addEventListener("click", function () {
        open(index, trigger);
      });
    });

    $("[data-lightbox-close]", dialog).addEventListener("click", function () {
      dialog.close();
    });
    $("[data-lightbox-prev]", dialog).addEventListener("click", function () {
      show(current - 1);
    });
    $("[data-lightbox-next]", dialog).addEventListener("click", function () {
      show(current + 1);
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        show(current + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        show(current - 1);
      }
    });

    // Clicking the dark area around the image closes the viewer.
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog || event.target.classList.contains("lightbox__stage")) {
        dialog.close();
      }
    });

    dialog.addEventListener("close", function () {
      document.body.classList.remove("is-locked");
      image.src = "data:,";
      if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    });
  }

  /* ------------------------------------------------------------------
   * 6. Back-to-top button
   * ------------------------------------------------------------------ */
  function initToTop() {
    var button = $("[data-to-top]");
    if (!button) return;

    var onScroll = function () {
      button.classList.toggle("is-visible", window.scrollY > window.innerHeight * 1.2);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    button.addEventListener("click", function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: scrollBehavior() });
      var target = document.getElementById("main") || document.body;
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    });
  }

  initHeader();
  initMobileNav();
  initScrollSpy();
  initReveal();
  initVideos();
  initLightbox();
  initToTop();
})();

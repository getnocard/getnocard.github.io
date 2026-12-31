/* NoCard UI effects: scroll-reveal animations + sticky glass header shadow.
   Progressive enhancement only: if this file fails to load, or the visitor
   prefers reduced motion, all content stays fully visible. */
(function () {
  "use strict";

  var header = document.querySelector("header.site");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) return;

  var SELECTOR =
    ".hero, .controls, .card, .guides, .note, .empty, table.req, .cta-row, " +
    "main.page > h1, main.page > h2, main.page > p, main.page > ul, main.page > ol, " +
    "footer.site";

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        observer.unobserve(el);
        el.classList.add("inview");
        var done = function () {
          el.classList.remove("reveal", "inview");
          el.style.removeProperty("--reveal-delay");
        };
        el.addEventListener("animationend", done, { once: true });
        window.setTimeout(done, 1600);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  function prepare(el, index) {
    if (el.classList.contains("reveal")) return;
    if (el.parentElement && el.parentElement.closest(".card")) return;
    el.classList.add("reveal");
    if (el.classList.contains("card") && index) {
      el.style.setProperty("--reveal-delay", Math.min(index % 6, 5) * 70 + "ms");
    }
    observer.observe(el);
  }

  function prepareAll(root) {
    var cards = 0;
    root.querySelectorAll(SELECTOR).forEach(function (el) {
      prepare(el, el.classList.contains("card") ? cards++ : 0);
    });
  }

  prepareAll(document);

  /* Offer cards are re-rendered by app.js on search/filter: animate new ones too. */
  if ("MutationObserver" in window) {
    new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        var cards = 0;
        mutation.addedNodes.forEach(function (node) {
          if (node.nodeType !== 1) return;
          if (node.matches && node.matches(SELECTOR)) {
            prepare(node, node.classList.contains("card") ? cards++ : 0);
          }
          if (node.querySelectorAll) prepareAll(node);
        });
      });
    }).observe(document.body, { childList: true, subtree: true });
  }
})();

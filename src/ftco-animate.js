// Small utility to trigger animations for elements with the `ftco-animate` class.
// Adds a `ftco-animated` class when the element enters the viewport. Optional
// data-delay attribute (ms) can be used to stagger animations.

function initFtcoAnimate(options = {}) {
  const selector = options.selector || ".ftco-animate";
  const animatedClass = options.animatedClass || "ftco-animated";
  const defaultDelay = options.defaultDelay || 0;

  const elems = Array.from(document.querySelectorAll(selector));
  if (!elems.length) return;

  // add the animated class (and optional effect class) with optional delay
  const applyAnimation = (el) => {
    const delayAttr = el.getAttribute("data-delay");
    const delay = delayAttr ? parseInt(delayAttr, 10) : defaultDelay;
    const effect = el.getAttribute("data-animate-effect") || null;

    // mark for staggered processing
    el.classList.add("item-animate");

    // We'll let the stagger loop add the final classes. Store delay on element
    if (delay) {
      el.dataset.ftcoDelay = String(delay);
    }
    if (effect) {
      el.dataset.ftcoEffect = effect;
    }
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            applyAnimation(entry.target);
            observer.unobserve(entry.target);
          }
        });
        // after marking elements as item-animate, process the stagger
        processStagger();
      },
      { root: null, rootMargin: "0px", threshold: 0.15 }
    );

    elems.forEach((el) => io.observe(el));
  } else {
    // Fallback for browsers without IntersectionObserver
    const onScroll = () => {
      elems.forEach((el) => {
        if (el.classList.contains(animatedClass)) return;
        const rect = el.getBoundingClientRect();
        if (
          rect.top <=
          (window.innerHeight || document.documentElement.clientHeight) * 0.85
        ) {
          applyAnimation(el);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // run once in case some elements are already visible
    setTimeout(onScroll, 50);
    // process any already-marked items
    setTimeout(processStagger, 100);
  }

  // Stagger processor similar to the original template
  function processStagger() {
    const items = Array.from(
      document.querySelectorAll(".ftco-animate.item-animate")
    );
    if (!items.length) return;

    items.forEach((el, k) => {
      const delay = el.dataset.ftcoDelay
        ? parseInt(el.dataset.ftcoDelay, 10)
        : 0;
      const effect =
        el.dataset.ftcoEffect || el.getAttribute("data-animate-effect") || null;

      setTimeout(() => {
        if (effect === "fadeIn") {
          el.classList.add("fadeIn", animatedClass);
        } else if (effect === "fadeInLeft") {
          el.classList.add("fadeInLeft", animatedClass);
        } else if (effect === "fadeInRight") {
          el.classList.add("fadeInRight", animatedClass);
        } else {
          el.classList.add("fadeInUp", animatedClass);
        }
        el.classList.remove("item-animate");
        // cleanup dataset
        delete el.dataset.ftcoDelay;
        delete el.dataset.ftcoEffect;
      }, 100 + k * 50 + delay);
    });
  }
}

// Init when DOM is ready. If document already loaded, init immediately.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => initFtcoAnimate());
} else {
  initFtcoAnimate();
}

export default initFtcoAnimate;

/* Homepage "From your laptop to your cloud" (#laptop-to-cloud).

   CSS does all the drawing and morphing; this only sets attributes on .bf
   (see the "Build flow" notes in css/main.css):

   - data-scene 1…8 from scroll: each step is as tall as its scenes need
     (data-scenes on the step), and how far a reading line has travelled
     through it picks the scene. data-step, data-mode and data-items follow
     from the scene, and --p on the rail tracks overall progress.
   - The start screen's prompt types itself the first time the window shows.
   - Scene 2 ticks the backend checklist (data-building, then data-built);
     moving past it finishes the list at once.
   - Scene 8 toggles data-live every few seconds: a lead turns into a
     customer, as if someone just edited it.
   The rail buttons scroll to the first scene of their step, and the step
   texts (stacked in .bf-copy) crossfade from data-step. */
(() => {
  const root = document.querySelector(".bf");
  if (!root) return;

  // What each scene shows: the window and how the contacts are drawn.
  const SCENES = {
    1: { mode: "app", items: "none" },  // start screen
    2: { mode: "app", items: "none" },  // backend checklist
    3: { mode: "app", items: "rows" },  // admin grid
    4: { mode: "app", items: "rows" },  // asking for a frontend
    5: { mode: "web", items: "none" },  // frontend being built
    6: { mode: "web", items: "cards" }, // the frontend
    7: { mode: "app", items: "rows" },  // the database secret
    8: { mode: "web", items: "cards" }, // deployed
  };
  const TOTAL = Object.keys(SCENES).length;

  const steps = [...root.querySelectorAll(".bf-step")];
  const counts = steps.map((s) => Number(s.dataset.scenes) || 1);
  const firstScene = counts.map((_, i) => counts.slice(0, i).reduce((a, b) => a + b, 0) + 1);
  const stick = root.querySelector(".bf-stick");
  const rail = root.querySelector(".bf-rail");
  const checks = [...root.querySelectorAll(".bf-check li")];
  const typeEl = root.querySelector(".bf-type");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktop = matchMedia("(min-width: 64rem)");
  let scene = 0;
  let liveTimer = null;
  let buildTimer = null;

  // ── Scene 1: the prompt types itself ───────────────────────────────
  const typePrompt = () => {
    const text = typeEl.dataset.text;
    if (reduceMotion) {
      typeEl.textContent = text;
      return;
    }
    let i = 0;
    const next = () => {
      typeEl.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(next, 35 + Math.random() * 45);
    };
    setTimeout(next, 400);
  };

  if ("IntersectionObserver" in window) {
    const seen = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          typePrompt();
          seen.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    seen.observe(root.querySelector(".bf-frame"));
  } else {
    typeEl.textContent = typeEl.dataset.text;
  }

  // ── Scene 2: backend checklist ─────────────────────────────────────
  const finishBuild = () => {
    clearTimeout(buildTimer);
    checks.forEach((li) => {
      li.classList.remove("is-now");
      li.classList.add("is-done");
    });
    root.setAttribute("data-built", "");
  };

  const startBuild = () => {
    if (root.hasAttribute("data-building") || root.hasAttribute("data-built")) return;
    if (reduceMotion) return finishBuild();
    root.setAttribute("data-building", "");
    let i = 0;
    const tick = () => {
      if (i > 0) checks[i - 1].classList.replace("is-now", "is-done");
      if (i === checks.length) return finishBuild();
      checks[i].classList.add("is-now");
      i += 1;
      buildTimer = setTimeout(tick, 320);
    };
    tick();
  };

  // ── Scenes ─────────────────────────────────────────────────────────
  const setScene = (n) => {
    if (n === scene) return;
    scene = n;
    const step = firstScene.findLastIndex((f) => f <= n) + 1;
    Object.assign(root.dataset, { scene: n, step, ...SCENES[n] });
    rail.style.setProperty("--p", (n - 1) / (TOTAL - 1));
    rail.querySelectorAll("[data-goto]").forEach((b) => {
      if (Number(b.dataset.goto) === step) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });

    if (n === 2) startBuild();
    else if (n > 2) finishBuild();

    clearInterval(liveTimer);
    root.removeAttribute("data-live");
    if (n === 8 && !reduceMotion) {
      liveTimer = setInterval(() => root.toggleAttribute("data-live"), 2800);
    }
  };

  // The line that travels through the steps: the middle of the viewport on
  // desktop; on mobile, a third of the way into the space left below the
  // pinned window.
  const readingLine = () => {
    const vh = innerHeight;
    if (desktop.matches) return vh * 0.5;
    const pinned = stick.getBoundingClientRect().bottom;
    return pinned + (vh - pinned) * 0.35;
  };

  const update = () => {
    const line = readingLine();
    let n = 1;
    steps.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      if (r.top > line) return;
      const through = Math.min((line - r.top) / r.height, 0.999);
      n = firstScene[i] + Math.floor(through * counts[i]);
    });
    setScene(n);
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  };

  root.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const step = steps[Number(btn.dataset.goto) - 1];
      const y = scrollY + step.getBoundingClientRect().top - readingLine() + 8;
      scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
    });
  });

  // Pin the step text: on mobile just below the pinned window (--bf-pin);
  // on desktop centred on the window. The margins make the text start and
  // stop scrolling together with the window, so the two stay level.
  const copy = root.querySelector(".bf-copy");
  const frame = root.querySelector(".bf-frame");
  const measurePin = () => {
    const stickTop = parseFloat(getComputedStyle(stick).top) || 0;
    root.style.setProperty("--bf-pin", `${stickTop + stick.offsetHeight}px`);

    if (!desktop.matches) {
      Object.assign(copy.style, { top: "", marginTop: "", marginBottom: "" });
      return;
    }
    // .bf-stick is sticky, so it is the frame's offsetParent.
    const copyH = copy.offsetHeight;
    const off = frame.offsetTop + (frame.offsetHeight - copyH) / 2;
    Object.assign(copy.style, {
      top: `${stickTop + off}px`,
      marginTop: `${Math.max(0, off)}px`,
      marginBottom: `${Math.max(0, stick.offsetHeight - off - copyH)}px`,
    });
  };

  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => {
    measurePin();
    onScroll();
  });
  measurePin();
  document.fonts?.ready.then(() => {
    measurePin();
    update();
  });
  update();
})();

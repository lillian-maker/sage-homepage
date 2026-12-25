/* ==========================================================================
   Sage Official Website — Shared Lightweight Motion Runtime
   Zero external dependencies · Zero hardcoded colors · Idempotent init
   ========================================================================== */
(function () {
  "use strict";

  if (window.__SAGE_MOTION_INIT__) return;
  window.__SAGE_MOTION_INIT__ = true;

  var REDUCED =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE_POINTER =
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var VIS = (window.__SAGE_MOTION_VIS__ = window.__SAGE_MOTION_VIS__ || {});

  /* ------------------------------------------------------------------------
     1. Helper: trigger CSS animation cleanly
     ------------------------------------------------------------------------ */
  function replayClass(el, cls) {
    if (!el || REDUCED) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  /* ------------------------------------------------------------------------
     2. L1 · Viewport Staggered Reveal (Triple anti-blank safety net)
     ------------------------------------------------------------------------ */
  function initReveals() {
    if (REDUCED) return;

    document.documentElement.classList.add("sm-ready");

    var groupSelectors = [
      ".tm-contracts-grid .tm-contract-card",
      ".tm-bento-layout .tm-gcard",
      ".tm-anatomy-wrap .tm-gcard",
      ".en-sec-grid .en-scard",
      ".en-tier-cols .en-tier-col",
      ".en-assure-cards .en-assure-card",
      ".en-hub-col .en-hub-card",
      ".pr-grid .pr-card",
      ".pr-extra-strip .pr-extra-item",
      ".pr-dual .pr-panel",
      ".dl-grid .ds-sheet",
      ".pp-lattice li",
      ".dl-checklist .dl-check-row",
      ".deploy-spec-card, .deploy-cta-card",
    ];

    var thresholdY = window.innerHeight * 0.92;
    var revealEls = [];

    groupSelectors.forEach(function (sel) {
      var list = document.querySelectorAll(sel);
      var idxInGroup = 0;
      list.forEach(function (el) {
        if (el.closest("#hero")) return;
        if (el.classList.contains("sm-reveal")) return;
        var rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;
        // Never hide above-the-fold elements on initial load
        if (rect.top <= thresholdY) return;
        el.classList.add("sm-reveal");
        var delay = Math.min(idxInGroup, 5) * 45;
        el.style.setProperty("--sm-delay", delay + "ms");
        idxInGroup += 1;
        revealEls.push(el);
      });
    });

    function markVisible(el) {
      if (!el.classList.contains("is-in")) {
        el.classList.add("is-in");
      }
    }

    function sweepPassed() {
      var vh = window.innerHeight;
      for (var i = 0; i < revealEls.length; i++) {
        var el = revealEls[i];
        if (el.classList.contains("is-in")) continue;
        var r = el.getBoundingClientRect();
        if (r.top <= vh + 40) {
          markVisible(el);
        }
      }
    }

    if ("IntersectionObserver" in window && revealEls.length) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              markVisible(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.03, rootMargin: "0px 0px 60px 0px" }
      );
      revealEls.forEach(function (el) {
        io.observe(el);
      });
    } else {
      revealEls.forEach(markVisible);
    }

    var scrollRaf = 0;
    window.addEventListener(
      "scroll",
      function () {
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(function () {
          scrollRaf = 0;
          sweepPassed();
        });
      },
      { passive: true }
    );

    // Safety fallback for fast jumps / dynamic resizes
    setTimeout(sweepPassed, 120);
    setTimeout(sweepPassed, 900);
  }

  /* ------------------------------------------------------------------------
     3. L1 · Delegated 1px Spotlight Border Tracking (rAF-throttled)
     ------------------------------------------------------------------------ */
  var SPOT_SELECTOR = [
    ".sm-spot",
    ".sm-spot-dark",
    ".eco-node-hub",
    ".eco-node-card",
    ".eco-pedestal-dark",
    ".team-stage-card",
    ".team-expert-card",
    ".decision-card-optimal",
    ".decision-card-blindspot",
    ".deploy-spec-card",
    ".deploy-cta-card",
    ".trust-lock-pod",
    ".contact-path-card",
    ".contact-form-pod",
    ".tm-node",
    ".tm-contract-card",
    ".tm-role-card",
    ".tm-gcard",
    ".en-hub-card",
    ".en-vault-card",
    ".en-phase",
    ".en-scard",
    ".en-tier-col",
    ".en-assure-card",
    ".en-form-chamber",
    ".pr-card",
    ".dl-pkg-card",
    ".dl-preview-card",
    ".au-card",
    ".ck-summary",
    ".ck-pay-card",
    ".tr-track-card",
    ".ac-info-card",
  ].join(",");

  function initSpotlight() {
    if (!FINE_POINTER || REDUCED) return;
    var lastX = 0;
    var lastY = 0;
    var activeTarget = null;
    var raf = 0;

    function flush() {
      raf = 0;
      if (!activeTarget) return;
      var rect = activeTarget.getBoundingClientRect();
      var x = (lastX - rect.left).toFixed(1) + "px";
      var y = (lastY - rect.top).toFixed(1) + "px";
      activeTarget.style.setProperty("--sm-mx", x);
      activeTarget.style.setProperty("--sm-my", y);
    }

    document.addEventListener(
      "pointermove",
      function (e) {
        var el = e.target && e.target.closest ? e.target.closest(SPOT_SELECTOR) : null;
        if (!el) {
          activeTarget = null;
          return;
        }
        activeTarget = el;
        lastX = e.clientX;
        lastY = e.clientY;
        if (!raf) raf = requestAnimationFrame(flush);
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     4. L1 · Gliding Indicator Engine (Tabs & Segmented Controls)
     ------------------------------------------------------------------------ */
  function attachGlide(container, options) {
    if (!container || container.hasAttribute("data-sm-glide")) return;
    container.setAttribute("data-sm-glide", "true");

    var bar = document.createElement("span");
    bar.className = "sm-glide-bar";
    bar.setAttribute("aria-hidden", "true");
    container.appendChild(bar);

    var isVerticalFn =
      options && options.isVertical
        ? options.isVertical
        : function () {
            return false;
          };

    function getActive() {
      return (
        container.querySelector('[aria-pressed="true"]') ||
        container.querySelector('[aria-selected="true"]') ||
        container.querySelector('[data-state="active"]') ||
        container.querySelector(".is-active") ||
        container.querySelector("label:has(input:checked)")
      );
    }

    function position() {
      var active = getActive();
      if (!active) {
        bar.classList.remove("is-ready");
        return;
      }
      var vertical = Boolean(isVerticalFn());
      bar.classList.toggle("is-vertical", vertical);
      if (vertical) {
        bar.style.width = "2px";
        bar.style.height = active.offsetHeight + "px";
        bar.style.transform =
          "translate3d(0, " + active.offsetTop + "px, 0)";
      } else {
        var inset = 6;
        var w = Math.max(16, active.offsetWidth - inset * 2);
        var x = active.offsetLeft + inset;
        bar.style.height = "2px";
        bar.style.width = w + "px";
        bar.style.transform = "translate3d(" + x + "px, 0, 0)";
      }
      bar.classList.add("is-ready");
    }

    var raf = 0;
    function schedule() {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        position();
      });
    }

    if ("ResizeObserver" in window) {
      new ResizeObserver(schedule).observe(container);
    }
    window.addEventListener("resize", schedule, { passive: true });

    var mo = new MutationObserver(schedule);
    mo.observe(container, {
      attributes: true,
      subtree: true,
      attributeFilter: ["aria-pressed", "aria-selected", "data-state", "class"],
    });

    container.addEventListener("change", schedule);
    container.addEventListener("click", function () {
      schedule();
      setTimeout(schedule, 30);
    });

    schedule();
    setTimeout(schedule, 120);
  }

  function initGlides() {
    document
      .querySelectorAll(
        ".ent-mode-group"
      )
      .forEach(function (el) {
        attachGlide(el);
      });

    document.querySelectorAll(".en-con-nav").forEach(function (el) {
      attachGlide(el, {
        isVertical: function () {
          return window.innerWidth >= 780;
        },
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. L1 · Viewport Count-Up Metrics
     ------------------------------------------------------------------------ */
  function initCountUps() {
    var nodes = document.querySelectorAll("[data-sm-count]");
    if (!nodes.length) return;

    function formatNum(val, decimals, useComma) {
      var fixed = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
      if (!useComma) return fixed;
      var parts = fixed.split(".");
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return parts.join(".");
    }

    function run(el) {
      if (el.dataset.smCounted === "true") return;
      el.dataset.smCounted = "true";

      var raw = el.getAttribute("data-sm-count") || "";
      var target = Number(raw.replace(/,/g, ""));
      if (!isFinite(target)) return;
      var decimals = (raw.split(".")[1] || "").length;
      var useComma = el.textContent.indexOf(",") !== -1 || target >= 1000;
      var finalStr = formatNum(target, decimals, useComma);
      el.setAttribute("aria-label", finalStr);

      if (REDUCED) {
        el.textContent = finalStr;
        return;
      }

      var start = target * 0.72;
      var dur = 620;
      var t0 = performance.now();

      function tick(now) {
        var p = Math.min(1, (now - t0) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        var cur = start + (target - start) * eased;
        el.textContent = formatNum(cur, decimals, useComma);
        if (p < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = finalStr;
        }
      }
      requestAnimationFrame(tick);
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              run(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      nodes.forEach(function (n) {
        io.observe(n);
      });
    } else {
      nodes.forEach(run);
    }
  }

  /* ------------------------------------------------------------------------
     6. Offscreen Pause Manager (60fps GPU hygiene)
     ------------------------------------------------------------------------ */
  function initOffscreenManager() {
    var ids = [
      "ecosystem",
      "tm-orch",
      "tm-graphs",
      "roster",
      "en-hub",
      "en-console",
      "roadmap",
    ];
    var targets = ids
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);
    if (!targets.length || !("IntersectionObserver" in window)) return;

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var visible = entry.isIntersecting;
          var el = entry.target;
          el.classList.toggle("sm-offscreen", !visible);
          if (el.id) VIS[el.id] = visible;
        });
      },
      { threshold: 0.01, rootMargin: "0px" }
    );

    targets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      var initialVis = rect.bottom > 0 && rect.top < window.innerHeight - 1;
      el.classList.toggle("sm-offscreen", !initialVis);
      if (el.id) VIS[el.id] = initialVis;
      io.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     7. L2 · Team Page — 3D Tilt, Gate Ripple, Roster Stagger & Duty Tooltip
     ------------------------------------------------------------------------ */
  function initTeamEnhancements() {
    if (document.body.getAttribute("data-nav-active") !== "team") return;

    // 7a. Three Graphs Z-axis hover parallax
    if (FINE_POINTER && !REDUCED) {
      var gcards = document.querySelectorAll("#tm-graphs .tm-gcard");
      gcards.forEach(function (card) {
        var raf = 0;
        var lastEvent = null;

        card.addEventListener("pointerenter", function () {
          card.classList.add("is-tilting");
        });
        card.addEventListener(
          "pointermove",
          function (e) {
            lastEvent = e;
            if (raf) return;
            raf = requestAnimationFrame(function () {
              raf = 0;
              if (!lastEvent) return;
              var r = card.getBoundingClientRect();
              var nx = (lastEvent.clientX - r.left) / Math.max(1, r.width) - 0.5;
              var ny = (lastEvent.clientY - r.top) / Math.max(1, r.height) - 0.5;
              card.style.setProperty("--sm-ry", (nx * 4.4).toFixed(2) + "deg");
              card.style.setProperty("--sm-rx", (-ny * 4.4).toFixed(2) + "deg");
              card.style.setProperty("--sm-px", (-nx * 7).toFixed(1) + "px");
              card.style.setProperty("--sm-py", (-ny * 5).toFixed(1) + "px");
            });
          },
          { passive: true }
        );
        card.addEventListener("pointerleave", function () {
          card.classList.remove("is-tilting");
          card.style.setProperty("--sm-ry", "0deg");
          card.style.setProperty("--sm-rx", "0deg");
          card.style.setProperty("--sm-px", "0px");
          card.style.setProperty("--sm-py", "0px");
        });
      });
    }

    // 7b. Gate release ripple on delivery node
    var gateBtn = document.getElementById("tm-gate-approve");
    if (gateBtn) {
      gateBtn.addEventListener("click", function () {
        var doneNode = document.querySelector('.tm-node[data-nid="done"]');
        var gateNode = document.getElementById("tm-gate");
        replayClass(gateNode, "tm-gate-approved-pop");
        setTimeout(function () {
          replayClass(doneNode, "tm-gate-approved-pop");
        }, 120);
      });
    }

    // 7c. Roster HD role card stagger entrance on tab switch
    var rosterPanel = document.getElementById("tm-roster-panel");
    if (rosterPanel) {
      function bindRoleCards(animate) {
        var cards = rosterPanel.querySelectorAll(".tm-role-card");
        cards.forEach(function (card, i) {
          if (animate && !REDUCED) {
            card.style.setProperty("--sm-row-delay", Math.min(i, 8) * 30 + "ms");
            replayClass(card, "sm-row-in");
          }
        });
      }

      bindRoleCards(false);
      var mo = new MutationObserver(function () {
        bindRoleCards(true);
      });
      mo.observe(rosterPanel, { childList: true });
    }
  }

  /* ------------------------------------------------------------------------
     8. L2 · Enterprise Page — Wire Hover Focus & Progressive Phase Rail
     ------------------------------------------------------------------------ */
  function initEnterpriseEnhancements() {
    if (document.body.getAttribute("data-nav-active") !== "enterprise") return;

    // 8a. Hub card hover -> highlight matching SVG wire, dim others
    var hub = document.getElementById("en-hub");
    var hubSvg = document.getElementById("en-hub-wires");
    var order = ["l0", "l1", "l2", "l3", "r0", "r1", "r2", "r3"];

    function setWireFocus(nodeId) {
      if (!hubSvg) return;
      var pulses = hubSvg.querySelectorAll(".en-wire-pulse");
      var bases = hubSvg.querySelectorAll(".en-wire-base");
      var idx = order.indexOf(nodeId);
      pulses.forEach(function (p, i) {
        p.classList.toggle("is-focus", idx >= 0 && i === idx);
        p.classList.toggle("is-dim", idx >= 0 && i !== idx);
      });
      bases.forEach(function (b, i) {
        b.classList.toggle("is-dim", idx >= 0 && i !== idx);
      });
    }

    if (hub) {
      hub.querySelectorAll(".en-hub-card[data-node]").forEach(function (card) {
        card.addEventListener("pointerenter", function () {
          setWireFocus(card.getAttribute("data-node"));
        });
        card.addEventListener("pointerleave", function () {
          setWireFocus(null);
        });
      });
    }

    // 8b. Progressive 4-phase rail above #en-phases
    var phases = document.getElementById("en-phases");
    if (phases) {
      var rail = document.createElement("div");
      rail.className = "sm-phase-rail";
      rail.setAttribute("aria-hidden", "true");
      var fill = document.createElement("div");
      fill.className = "sm-phase-rail-fill";
      rail.appendChild(fill);
      phases.parentNode.insertBefore(rail, phases);

      function syncRail() {
        var btns = phases.querySelectorAll(".en-phase");
        var total = Math.max(1, btns.length);
        var active = 0;
        btns.forEach(function (b, i) {
          if (b.getAttribute("aria-selected") === "true") active = i;
        });
        var ratio = (active + 1) / total;
        fill.style.transform = "scaleX(" + ratio.toFixed(2) + ")";
      }

      syncRail();
      var pmo = new MutationObserver(syncRail);
      pmo.observe(phases, {
        attributes: true,
        subtree: true,
        attributeFilter: ["aria-selected"],
      });
    }

    // 8c. Console table swap smoothness
    var conTbody = document.getElementById("en-con-tbody");
    if (conTbody) {
      var cmo = new MutationObserver(function () {
        if (REDUCED) return;
        replayClass(conTbody, "sm-panel-swap");
      });
      cmo.observe(conTbody, { childList: true });
    }
  }

  /* ------------------------------------------------------------------------
     9. L2 · Pricing Page — Price Pop & Damped FAQ Accordion
     ------------------------------------------------------------------------ */
  function initPricingEnhancements() {
    if (document.body.getAttribute("data-nav-active") !== "pricing") return;

    var grid = document.getElementById("plans-grid");
    if (grid) {
      var hasMounted = false;
      var gmo = new MutationObserver(function () {
        if (!hasMounted) {
          hasMounted = true;
          return;
        }
        if (REDUCED) return;
        grid.querySelectorAll(".pr-price-val").forEach(function (el) {
          replayClass(el, "sm-num-pop");
        });
      });
      gmo.observe(grid, { childList: true });
    }

    // Smooth damped accordion for .pr-faq-wrap details.ds-faq-item
    var faqItems = document.querySelectorAll(".pr-faq-wrap details.ds-faq-item");
    faqItems.forEach(function (details) {
      var summary = details.querySelector("summary");
      var body = details.querySelector(".ds-faq-body");
      if (!summary || !body || typeof body.animate !== "function") return;
      var currentAnim = null;

      summary.addEventListener("click", function (e) {
        if (REDUCED) return;
        e.preventDefault();
        if (currentAnim) {
          currentAnim.cancel();
          currentAnim = null;
        }

        var isOpen = details.hasAttribute("open");
        if (isOpen) {
          var startH = body.offsetHeight;
          currentAnim = body.animate(
            [
              { height: startH + "px", opacity: 1, paddingBottom: "22px" },
              { height: "0px", opacity: 0, paddingBottom: "0px" },
            ],
            { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
          currentAnim.onfinish = function () {
            details.removeAttribute("open");
            currentAnim = null;
          };
        } else {
          details.setAttribute("open", "");
          var endH = body.offsetHeight;
          currentAnim = body.animate(
            [
              { height: "0px", opacity: 0, paddingBottom: "0px" },
              { height: endH + "px", opacity: 1, paddingBottom: "22px" },
            ],
            { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
          currentAnim.onfinish = function () {
            currentAnim = null;
          };
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. L2 · Download Page — Subtle Copy Button Tactile Feedback
     ------------------------------------------------------------------------ */
  function initDownloadEnhancements() {
    document.querySelectorAll(".dl-copy-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        btn.classList.add("sm-copied");
        setTimeout(function () {
          btn.classList.remove("sm-copied");
        }, 220);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function boot() {
    initOffscreenManager();
    initReveals();
    initSpotlight();
    initGlides();
    initCountUps();
    initTeamEnhancements();
    initEnterpriseEnhancements();
    initPricingEnhancements();
    initDownloadEnhancements();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

(function () {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  gsap.registerPlugin(ScrollTrigger);

  var easeOut = "power3.out";
  var easeScroll = "power2.out";

  /* —— Header —— */
  /* Do not fade in drawer nav links on mobile: the panel is off-screen but tweens still
     run; opening the menu before the stagger finishes leaves links invisible (autoAlpha 0). */
  var headerDesktop = window.matchMedia("(min-width: 961px)");
  var headerTl = gsap.timeline({
    defaults: { ease: easeOut },
    onComplete: function () {
      gsap.set(".site-header .brand, .site-header .site-nav ul a, .site-header .header-cta, .site-header .nav-toggle", {
        clearProps: "opacity,visibility",
      });
    },
  });
  headerTl.from(".site-header .brand", { autoAlpha: 0, y: -12, duration: 0.55 }, 0);
  if (headerDesktop.matches) {
    headerTl.from(".site-header .site-nav ul a", { autoAlpha: 0, y: -10, duration: 0.42, stagger: 0.05 }, 0.06);
  }
  headerTl
    .from(".site-header .header-cta", { autoAlpha: 0, y: -8, duration: 0.42 }, "-=0.2")
    .from(".site-header .nav-toggle", { autoAlpha: 0, duration: 0.35 }, "-=0.35");

  /* —— Hero: staggered entrance —— */
  gsap
    .timeline({ defaults: { ease: easeOut } })
    .from(".hero-eyebrow", { autoAlpha: 0, y: 22, duration: 0.65 }, 0)
    .from(".hero-display-line", { autoAlpha: 0, y: 52, duration: 0.82, stagger: 0.14 }, 0.1)
    .from(".hero-sub-1", { autoAlpha: 0, y: 26, duration: 0.55 }, "-=0.38")
    .from(".hero-sub-2", { autoAlpha: 0, y: 22, duration: 0.55 }, "-=0.42")
    .from(".hero-cta .btn-join", { autoAlpha: 0, y: 20, scale: 0.94, duration: 0.55 }, "-=0.36");

  /* —— About —— */
  gsap
    .timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top 78%",
        once: true,
      },
      defaults: { ease: easeScroll },
    })
    .from("#about .about-display-line", { autoAlpha: 0, x: -40, duration: 0.68, stagger: 0.12 })
    .from("#about .about-body", { autoAlpha: 0, y: 32, duration: 0.72 }, "-=0.45");

  /* —— Services heading + cards —— */
  gsap
    .timeline({
      scrollTrigger: { trigger: "#services", start: "top 82%", once: true },
      defaults: { ease: easeScroll },
      onComplete: function () {
        gsap.set(
          "#services .services-kicker, #services .services-display-line, #services .services-lead, #services .services-display-title",
          { clearProps: "opacity,visibility" }
        );
      },
    })
    .from("#services .services-kicker", { autoAlpha: 0, y: 14, duration: 0.5 }, 0)
    .from("#services .services-display-line", { autoAlpha: 0, y: 32, duration: 0.68, stagger: 0.12 }, 0.08)
    .from("#services .services-lead", { autoAlpha: 0, y: 22, duration: 0.58 }, "-=0.32");

  gsap.from("#services .service-card", {
    scrollTrigger: { trigger: "#services .service-carousel", start: "top 86%", once: true },
    autoAlpha: 0,
    y: 40,
    duration: 0.58,
    stagger: { each: 0.07, from: "start" },
    ease: easeScroll,
  });

  gsap.from("#services .services-timetable-cta", {
    scrollTrigger: { trigger: "#services .services-footer", start: "top 92%", once: true },
    autoAlpha: 0,
    y: 20,
    duration: 0.55,
    ease: easeScroll,
  });

  /* —— Location —— */
  gsap.from("#location .section-heading, #location .section-title", {
    scrollTrigger: { trigger: "#location", start: "top 84%", once: true },
    autoAlpha: 0,
    y: 26,
    duration: 0.6,
    stagger: 0.1,
    ease: easeScroll,
  });

  gsap.from("#location .map-wrap", {
    scrollTrigger: { trigger: "#location .map-wrap", start: "top 88%", once: true },
    autoAlpha: 0,
    y: 36,
    duration: 0.75,
    ease: easeScroll,
  });

  gsap.from("#location .map-actions a", {
    scrollTrigger: { trigger: "#location .map-actions", start: "top 92%", once: true },
    autoAlpha: 0,
    y: 12,
    duration: 0.45,
    ease: easeScroll,
  });

  /* —— Contact —— */
  gsap.from("#contact .section-heading, #contact .section-title", {
    scrollTrigger: { trigger: "#contact", start: "top 82%", once: true },
    autoAlpha: 0,
    y: 26,
    duration: 0.6,
    stagger: 0.1,
    ease: easeScroll,
  });

  gsap.from("#contact > p.prose", {
    scrollTrigger: { trigger: "#contact", start: "top 78%", once: true },
    autoAlpha: 0,
    y: 22,
    duration: 0.55,
    ease: easeScroll,
  });

  gsap.from("#contact .contact-form-panel", {
    scrollTrigger: { trigger: "#contact .contact-form-panel", start: "top 88%", once: true },
    autoAlpha: 0,
    y: 36,
    duration: 0.7,
    ease: easeScroll,
  });

  /* —— Footer —— */
  gsap.from(".site-footer .inner > div", {
    scrollTrigger: { trigger: ".site-footer", start: "top 90%", once: true },
    autoAlpha: 0,
    y: 24,
    duration: 0.55,
    stagger: 0.12,
    ease: easeScroll,
  });

  gsap.from(".site-footer .footer-bottom", {
    scrollTrigger: { trigger: ".site-footer .footer-bottom", start: "top 98%", once: true },
    autoAlpha: 0,
    duration: 0.45,
    ease: easeScroll,
  });
})();

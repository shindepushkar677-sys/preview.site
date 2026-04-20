gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".site-nav a, .brand").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

if (!reduceMotion) {
  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
  intro
    .from(".site-header", { y: -35, opacity: 0, duration: 0.75 })
    .from(".hero-kicker", { y: 16, opacity: 0, duration: 0.5 }, "<0.1")
    .from(".hero-logo-outline", { scale: 0.96, opacity: 0, duration: 1 }, "<")
    .to(".hero-logo-fill", { clipPath: "inset(0% 0 0 0)", duration: 1.1, ease: "power2.inOut" }, "<0.1")
    .from(".hero-sub,.hero-meta,.hero-illustration", { y: 18, opacity: 0, duration: 0.6, stagger: 0.08 }, "<0.15");

  gsap.to(".hero-title", {
    yPercent: -0.8,
    scaleX: 1.005,
    duration: 4.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  gsap.to(".ticker-track", {
    xPercent: -50,
    duration: 15,
    repeat: -1,
    ease: "none",
  });

  const arm = document.querySelector("#rightArm");
  const miniBrush = document.querySelector("#miniBrush");
  const strokes = gsap.utils.toArray(".paint-stroke");
  if (arm && miniBrush && strokes.length) {
    gsap.set(arm, { transformOrigin: "130px 155px" });
    gsap.set(miniBrush, { transformOrigin: "182px 148px" });
    const paintLoop = gsap.timeline({ repeat: -1, repeatDelay: 0.25 });
    paintLoop
      .to(arm, { rotation: -8, duration: 0.45, ease: "sine.inOut" })
      .to(miniBrush, { x: 8, y: -2, rotation: -3, duration: 0.45, ease: "sine.inOut" }, "<")
      .to(strokes, { strokeDashoffset: 0, duration: 0.9, stagger: 0.12, ease: "none" }, "<0.05")
      .to(arm, { rotation: 5, duration: 0.45, ease: "sine.inOut" })
      .to(miniBrush, { x: -2, y: 1, rotation: 2, duration: 0.45, ease: "sine.inOut" }, "<")
      .set(strokes, { strokeDashoffset: 80 })
      .set(miniBrush, { x: 0, y: 0, rotation: 0 });
  }

  gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 30,
      duration: 0.85,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 86%",
        toggleActions: "play none none reverse",
      },
    });
  });

  gsap.utils.toArray(".card").forEach((card, index) => {
    const img = card.querySelector("img");
    gsap.from(card, {
      opacity: 0,
      y: 45,
      duration: 0.8,
      delay: index * 0.05,
      ease: "power2.out",
      scrollTrigger: { trigger: card, start: "top 90%" },
    });
    gsap.to(img, {
      yPercent: 9,
      ease: "none",
      scrollTrigger: {
        trigger: card,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.8,
      },
    });
    card.addEventListener("mouseenter", () => {
      gsap.to(card, { y: -6, rotate: gsap.utils.random(-0.35, 0.35), duration: 0.38, ease: "power3.out" });
      gsap.to(img, { scale: 1.045, duration: 0.55, ease: "power3.out" });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, { y: 0, rotate: 0, duration: 0.5, ease: "power2.out" });
      gsap.to(img, { scale: 1, duration: 0.55, ease: "power2.out" });
    });
  });

  gsap.from(".dark-cards article", {
    y: 24,
    opacity: 0,
    stagger: 0.12,
    duration: 0.7,
    ease: "power2.out",
    scrollTrigger: { trigger: ".dark-strip", start: "top 82%" },
  });

  gsap.from(".newsletter", {
    x: 24,
    opacity: 0,
    duration: 0.75,
    ease: "power2.out",
    scrollTrigger: { trigger: ".dark-strip", start: "top 82%" },
  });

  const follower = document.querySelector(".cursor-follower");
  if (follower && window.innerWidth > 900) {
    gsap.set(follower, { scale: 1 });
    window.addEventListener("mousemove", (event) => {
      gsap.to(follower, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.2,
        ease: "power2.out",
      });
    });
    document.querySelectorAll("a, .card, .hero-meta span, button, input").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        gsap.to(follower, { scale: 1.6, backgroundColor: "rgba(0,0,0,0.45)", duration: 0.25 });
      });
      el.addEventListener("mouseleave", () => {
        gsap.to(follower, { scale: 1, backgroundColor: "rgba(0,0,0,0.35)", duration: 0.25 });
      });
    });
  }
}

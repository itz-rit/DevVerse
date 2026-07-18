import { gsap } from "./gsapSetup";

export const animateAbout = (container) => {
  const q = gsap.utils.selector(container);

  // Main scroll reveal timeline
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top 75%",
      end: "top 20%",
      scrub: 1,
    },
  });

  tl.from(q(".about-label"), {
    opacity: 0,
    y: 30,
  })

    .from(q(".about-word"), {
      opacity: 0,
      y: 40,
      stagger: 0.08,
      ease: "power3.out",
    })

    .from(q(".about-text"), {
      opacity: 0,
      y: 40,
    });

  // Stats parallax
  gsap.to(q(".about-stat"), {
    y: -40,
    ease: "none",
    stagger: 0.1,
    scrollTrigger: {
      trigger: container,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
  });

  // Gray words gradually become white
  gsap.to(q(".about-word.text-gray-500"), {
    color: "#ffffff",
    stagger: 0.15,
    scrollTrigger: {
      trigger: container,
      start: "top 60%",
      end: "top 20%",
      scrub: 1,
    },
  });

  // Heading parallax
  gsap.to(q(".about-heading"), {
    y: -80,
    ease: "none",
    scrollTrigger: {
      trigger: container,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
  });
};
import { gsap } from "./gsapSetup";

export const animateContact = (container) => {
  const q = gsap.utils.selector(container);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top 75%",
      end: "top 30%",
      scrub: 1,
    },
  });

  tl.from(q(".contact-label"), {
    opacity: 0,
    y: 30,
  })

  .from(q(".contact-heading"), {
    opacity: 0,
    y: 100,
    scale: 0.95,
  })

  .from(q(".contact-text"), {
    opacity: 0,
    y: 50,
  })

  .from(q(".contact-link"), {
    opacity: 0,
    y: 30,
    stagger: 0.15,
  });
};
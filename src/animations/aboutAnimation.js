import { gsap } from "./gsapSetup";

export const animateAbout = (container) => {
  const q = gsap.utils.selector(container);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top 75%",
      end: "top 30%",
      toggleActions: "play none none reverse",
    },
  });

  tl.from(q(".about-label"), {
    opacity: 0,
    y: 30,
    duration: 0.6,
  });

 tl.from(q(".about-word"), {
  opacity: 0,
  y: 40,
  stagger: 0.08,
  duration: 0.6,
  ease: "power3.out",
});

  tl.from(q(".about-text"), {
    opacity: 0,
    y: 40,
    duration: 0.8,
  });

  tl.from(q(".about-stat"), {
    opacity: 0,
    y: 50,
    scale: 0.9,
    stagger: 0.15,
    duration: 0.6,
  });
};
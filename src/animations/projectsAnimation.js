import { gsap } from "./gsapSetup";

export const animateProjects = (container) => {
  const q = gsap.utils.selector(container);

  const cards = q(".project-card");
  const sectionTitle = q(".projects-title");

  // Initial state
  gsap.set(cards, {
    y: 180,
    scale: 0.85,
    opacity: 0,
    rotation: 0,
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: "+=4000",
      scrub: 1,
      pin: true,
    },
  });

  // Title enters
  tl.from(sectionTitle, {
    opacity: 0,
    y: 80,
    duration: 1,
  });

  // PROJECT 1
  tl.to(cards[0], {
    opacity: 1,
    y: 100,
    scale: 1,
    duration: 1,
    ease: "power3.out",
  });

  // Project 1 expands
  tl.to(cards[0], {
    scale: 1.15,
    duration: 1,
  });

  // Project 1 exits
  tl.to(cards[0], {
    x: -700,
    rotation: -12,
    opacity: 0,
    duration: 1,
  });

  // PROJECT 2
  tl.to(cards[1], {
    opacity: 1,
    y: 100,
    scale: 1,
    duration: 1,
  });

  tl.to(cards[1], {
    scale: 1.15,
    duration: 1,
  });

  tl.to(cards[1], {
    x: 700,
    rotation: 12,
    opacity: 0,
    duration: 1,
  });

  // PROJECT 3
  tl.to(cards[2], {
    opacity: 1,
    y: 100,
    scale: 1,
    duration: 1,
  });

  tl.to(cards[2], {
    scale: 1.15,
    duration: 1,
  });

  tl.to(cards[2], {
    x: -700,
    rotation: -12,
    opacity: 0,
    duration: 1,
  });

  // PROJECT 4
  tl.to(cards[3], {
    opacity: 1,
    y: 100,
    scale: 1,
    duration: 1,
  });

  tl.to(cards[3], {
    scale: 1.15,
    duration: 1,
  });
};
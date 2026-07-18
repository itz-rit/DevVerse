import { gsap } from "./gsapSetup";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const animateHero = (container) => {
  const q = gsap.utils.selector(container);

  const tl = gsap.timeline();

  tl.from(q(".hero-greeting"), {
    opacity: 0,
    y: 30,
    duration: 0.6,
  });

  tl.from(q(".hero-title"), {
    opacity: 0,
    y: 50,
    duration: 0.8,
  });

  tl.from(q(".hero-subtitle"), {
    opacity: 0,
    y: 30,
    duration: 0.6,
  });

  tl.from(q(".hero-details"), {
    opacity: 0,
    y: 30,
    duration: 0.6,
  });

 /* tl.from(q(".hero-buttons a"), {
    opacity: 0,
    y: 20,
    stagger: 0.2,
  }); */

  tl.from(q(".hero-socials"), {
    opacity: 0,
    y: 20,
    duration: 0.5,
  });

  tl.from(q(".hero-orb"), {
    opacity: 0,
    scale: 0,
    duration: 1,
    ease: "back.out(1.7)",
  });

  tl.from(q(".tech-badge"), {
    opacity: 0,
    scale: 0,
    stagger: 0.08,
  });

  // Floating tech badges
  gsap.to(q(".tech-badge"), {
    y: -8,
    duration: 2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    stagger: {
      each: 0.2,
      from: "random",
    },
  });

  // Breathing glow
  gsap.to(q(".hero-glow"), {
    scale: 1.15,
    opacity: 0.55,
    duration: 3,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });

  // Scroll indicator
  gsap.to(q(".scroll-dot"), {
    y: 10,
    duration: 1.2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });
};
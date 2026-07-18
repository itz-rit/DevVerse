import { gsap } from "./gsapSetup";

export const animateSkills = (container) => {
  const q = gsap.utils.selector(container);

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top 70%",
      end: "bottom 80%",
      scrub: 1,
    },
  });

  timeline
    .to(q(".skills-line"), {
      height: "100%",
      ease: "none",
    })
    .from(
      q(".skill-item"),
      {
        opacity: 0.3,
        y: 40,
        stagger: 0.2,
        ease: "none",
      },
      0
    );

  gsap.from(q(".skills-label"), {
    scrollTrigger: {
      trigger: container,
      start: "top 80%",
    },
    opacity: 0,
    y: 30,
    duration: 0.6,
  });

  gsap.from(q(".skills-heading"), {
    scrollTrigger: {
      trigger: container,
      start: "top 75%",
    },
    opacity: 0,
    y: 60,
    duration: 0.8,
  });
};
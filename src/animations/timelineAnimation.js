import { gsap } from "./gsapSetup";

export const animateTimeline = (container) => {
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
    .to(q(".timeline-line"), {
      height: "100%",
      ease: "none",
    })
    .from(
      q(".timeline-item"),
      {
        opacity: 0.2,
        y: 50,
        stagger: 0.2,
        ease: "none",
      },
      0
    );

  gsap.from(q(".timeline-label"), {
    scrollTrigger: {
      trigger: container,
      start: "top 80%",
    },
    opacity: 0,
    y: 30,
    duration: 0.6,
  });

  gsap.from(q(".timeline-heading"), {
    scrollTrigger: {
      trigger: container,
      start: "top 75%",
    },
    opacity: 0,
    y: 60,
    duration: 0.8,
  });
};
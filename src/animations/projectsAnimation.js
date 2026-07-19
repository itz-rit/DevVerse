import { gsap } from "./gsapSetup";

export const animateProjects = (container) => {
  const q = gsap.utils.selector(container);

  const cards = q(".project-card");
  const sectionTitle = q(".projects-title");

  // Initial state
  gsap.set(cards, {
    opacity: 0,
    scale: 0.8,
    y: 120,
    rotation: 0,
    zIndex: 1,
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: "+=3500",
      scrub: 1,
      pin: true,
    },
  });

  // Title enters
 tl.from(sectionTitle, {
  opacity: 0,
  y: 80,
  duration: 1.2,
  ease: "power3.out",
});

tl.to({}, {
  duration: 0.5,
});

  // PROJECT 1 ENTERS
tl.to(cards[0], {
  opacity: 1,
  y: 80,
  scale: 0.85,
  duration: 1,
  ease: "power3.out",
})

.to(cards[0], {
  scale: 1,
  y: 100,
  duration: 1,
  ease: "power2.inOut",
})

// PROJECT 1 EXITS
.to(cards[0], {
  y: -120,
  scale: 1.15,
  opacity: 0,
  duration: 1,
  ease: "power3.in",
});

 // PROJECT 2 ENTERS
tl.to(cards[1], {
  opacity: 1,
  y: 80,
  scale: 0.85,
  duration: 1,
  ease: "power3.out",
})

.to(cards[1], {
  scale: 1,
  y: 100,
  duration: 1,
  ease: "power2.inOut",
})

// PROJECT 2 EXITS
.to(cards[1], {
  y: -120,
  scale: 1.15,
  opacity: 0,
  duration: 1,
  ease: "power3.in",
});

  // =====================
// PROJECT 3
// =====================

tl.to(cards[2], {
  opacity: 1,
  y: 80,
  scale: 0.85,
  duration: 1,
  ease: "power3.out",
})

.to(cards[2], {
  scale: 1,
  y: 100,
  duration: 1,
  ease: "power2.inOut",
})

// PROJECT 3 EXITS

.to(cards[2], {
  y: -120,
  scale: 1.15,
  opacity: 0,
  duration: 1,
  ease: "power3.in",
});
 // =====================
// PROJECT 4
// =====================

tl.to(cards[3], {
  opacity: 1,
  y: 80,
  scale: 0.85,
  duration: 1,
  ease: "power3.out",
})

.to(cards[3], {
  scale: 1,
  y: 100,
  duration: 1,
  ease: "power2.inOut",
});
};
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { animateTimeline } from "../../animations/timelineAnimation";

function Timeline() {
  const timelineRef = useRef(null);

  useGSAP(() => {
    animateTimeline(timelineRef.current);
  }, { scope: timelineRef });

  return (
    <section
      ref={timelineRef}
      id="timeline"
      className="min-h-screen bg-[#0A0A0A] text-white px-8 lg:px-20 py-32"
    >
      <div className="max-w-7xl mx-auto">

        <p className="timeline-label text-blue-400 tracking-[0.3em] uppercase text-sm">
          My Journey
        </p>

        <h2 className="timeline-heading mt-6 text-5xl lg:text-7xl font-bold">
          Always learning.
          <span className="text-gray-500"> Always building.</span>
        </h2>

        <div className="relative mt-32 max-w-5xl mx-auto">

          <div className="absolute left-4 top-0 bottom-0 w-px bg-white/10" />

          <div className="timeline-line absolute left-4 top-0 w-px h-0 bg-blue-400" />

          <div className="space-y-24">

            <div className="timeline-item relative pl-16">
              <div className="timeline-dot absolute left-0 top-1 w-8 h-8 rounded-full border border-white/20 bg-[#0A0A0A]" />

              <p className="text-blue-400">2023</p>

              <h3 className="mt-3 text-3xl font-bold">
                Started Engineering
              </h3>

              <p className="mt-4 text-gray-400 text-lg">
                Began my journey in Information Science Engineering and
                started building a strong foundation in programming and
                software development.
              </p>
            </div>

            <div className="timeline-item relative pl-16">
              <div className="timeline-dot absolute left-0 top-1 w-8 h-8 rounded-full border border-white/20 bg-[#0A0A0A]" />

              <p className="text-blue-400">2024</p>

              <h3 className="mt-3 text-3xl font-bold">
                Exploring Data & Development
              </h3>

              <p className="mt-4 text-gray-400 text-lg">
                Worked on data science and web development projects while
                expanding my skills across software technologies.
              </p>
            </div>

            <div className="timeline-item relative pl-16">
              <div className="timeline-dot absolute left-0 top-1 w-8 h-8 rounded-full border border-white/20 bg-[#0A0A0A]" />

              <p className="text-blue-400">2025</p>

              <h3 className="mt-3 text-3xl font-bold">
                AI & Machine Learning
              </h3>

              <p className="mt-4 text-gray-400 text-lg">
                Focused on artificial intelligence, machine learning, IoT,
                and building practical solutions for real-world problems.
              </p>
            </div>

            <div className="timeline-item relative pl-16">
              <div className="timeline-dot absolute left-0 top-1 w-8 h-8 rounded-full border border-white/20 bg-[#0A0A0A]" />

              <p className="text-blue-400">2026</p>

              <h3 className="mt-3 text-3xl font-bold">
                Building the Future
              </h3>

              <p className="mt-4 text-gray-400 text-lg">
                Building AI-powered applications, full-stack systems, and
                interactive digital experiences.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Timeline;
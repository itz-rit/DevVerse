import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { animateAbout } from "../../animations/aboutAnimation";

function About() {
  const aboutRef = useRef(null);

  useGSAP(() => {
    animateAbout(aboutRef.current);
  }, { scope: aboutRef });

  return (
    <section
      ref={aboutRef}
      id="about"
      className="min-h-screen bg-[#0A0A0A] text-white px-8 lg:px-20 py-32"
    >
      <div className="max-w-7xl mx-auto">

        <p className="about-label text-blue-400 tracking-[0.3em] uppercase text-sm">
          About Me
        </p>

        <h2 className="about-heading mt-6 text-5xl lg:text-7xl font-bold max-w-4xl leading-tight">
          <span className="about-word">I</span>{" "}
          <span className="about-word">build</span>{" "}
          <span className="about-word">things</span>{" "}
          <span className="about-word">that</span>{" "}
          <span className="about-word text-gray-500">make</span>{" "}
          <span className="about-word text-gray-500">complex</span>{" "}
          <span className="about-word text-gray-500">ideas</span>{" "}
          <span className="about-word text-gray-500">feel</span>{" "}
          <span className="about-word text-gray-500">simple.</span>
        </h2>
        <div className="mt-20 grid lg:grid-cols-2 gap-16 items-center">

          <div className="about-text space-y-8">
            <p className="text-gray-400 text-lg leading-8">
              I am an Information Science Engineering student interested in
              Artificial Intelligence, software development, and interactive
              digital experiences.
            </p>

            <p className="text-gray-400 text-lg leading-8">
              My work combines AI, web development, mobile applications, and
              hardware to create practical solutions for real-world problems.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">

            <div className="about-stat border border-white/10 rounded-2xl p-8 bg-white/[0.03]">
              <h3 className="text-5xl font-bold">10+</h3>
              <p className="mt-3 text-gray-500">
                Technologies
              </p>
            </div>

            <div className="about-stat border border-white/10 rounded-2xl p-8 bg-white/[0.03]">
              <h3 className="text-5xl font-bold">5+</h3>
              <p className="mt-3 text-gray-500">
                Projects Built
              </p>
            </div>

            <div className="about-stat border border-white/10 rounded-2xl p-8 bg-white/[0.03]">
              <h3 className="text-5xl font-bold">∞</h3>
              <p className="mt-3 text-gray-500">
                Ideas to Build
              </p>
            </div>

            <div className="about-stat border border-white/10 rounded-2xl p-8 bg-white/[0.03]">
              <h3 className="text-5xl font-bold">24/7</h3>
              <p className="mt-3 text-gray-500">
                Learning Mode
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
import techStack from "../../data/techStack";
import { animateHero } from "../../animations/heroAnimation";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

function Hero() {
  const heroRef = useRef(null);

  useGSAP(() => {
    animateHero(heroRef.current);
  }, { scope: heroRef });

  return (
    <section
      ref={heroRef}
      id="hero"
      className=" min-h-screen bg-[#0A0A0A] text-white flex items-center relative">
      <div className="max-w-7xl mx-auto px-8 lg:px-20 w-full">

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Side Content */}
          <div>
            <p className="hero-greeting text-blue-400 font-semibold tracking-[0.3em] uppercase" >
              Hi, I'm 👋🏼
            </p>

            <h1 className="hero-title mt-4 text-6xl lg:text-8xl font-extrabold leading-none">
              Rithika
            </h1>

            <h2 className="hero-subtitle mt-8 text-2xl lg:text-3xl text-gray-300 leading-relaxed">
              Building intelligent software,
              AI-powered solutions,
              and immersive web experiences.
            </h2>

            <p className="hero-details mt-8 text-gray-400 text-lg leading-8 max-w-xl">
              Information Science Engineering student passionate about building scalable web applications, AI-powered solutions, and interactive digital experiences. I enjoy turning complex ideas into clean, user-friendly products.
            </p>

            <div className=" hero-buttons mt-10 flex flex-wrap gap-5">
              
              <a
                href="#projects"
                className="px-8 py-4 rounded-full bg-white text-black font-semibold transition duration-300 hover:scale-105"
              >
                Explore Projects
              </a>

              <a
                href="#contact"
                className="px-8 py-4 rounded-full border border-gray-600 hover:border-white transition duration-300"
              >
                Contact Me
              </a>

            </div>
            <div className="hero-socials mt-8 flex items-center gap-6">

              <a
                href="https://github.com/itz-rit"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-white transition duration-300 hover:-translate-y-1"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/rithika-p-3213312b9/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-white transition duration-300 hover:-translate-y-1"
              >
                LinkedIn
              </a>

              <a
                href="mailto:rithikap099@gmail.com"
                className="text-gray-400 hover:text-white transition duration-300 hover:-translate-y-1"
              >
                Email
              </a>

            </div>
          </div>

          {/* Right Side Content */}
          {/* Right Side Content */}
          <div className="hidden lg:flex justify-center items-center relative">

            {/* Glow */}
            <div className="hero-glow w-96 h-96 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 blur-3xl opacity-40 absolute"></div>

            {/* Tech Stack Container */}
            <div className="relative w-[520px] h-[520px]">

              {/* Central Orb */}
              <div className="hero-orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-white/10 backdrop-blur-xl flex items-center justify-center">

                <h2 className="text-3xl font-bold z-10">
                  DEVVERSE
                </h2>

              </div>

              {/* Tech Badges */}
              {techStack.map((tech) => (
                <span
                  key={tech.name}
                  className="tech-badge absolute z-20 whitespace-nowrap bg-white/10 border border-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm text-white"
                  style={{
                    top: tech.top,
                    left: tech.left,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {tech.name}
                </span>
              ))}

            </div>

          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-gray-500">
            <span className="text-xs uppercase tracking-[0.3em]">
              Scroll to explore
            </span>

            <div className="w-5 h-8 rounded-full border border-gray-500 flex justify-center pt-2">
              <div className="scroll-dot w-1 h-1 rounded-full bg-white"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
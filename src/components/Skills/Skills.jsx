import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { animateSkills } from "../../animations/skillsAnimation";
import skills from "../../data/skills";

function Skills() {
  const skillsRef = useRef(null);

  useGSAP(() => {
    animateSkills(skillsRef.current);
  }, { scope: skillsRef });

  return (
    <section
      ref={skillsRef}
      id="skills"
      className="min-h-screen bg-[#0A0A0A] text-white px-8 lg:px-20 py-32"
    >
      <div className="max-w-7xl mx-auto">

        <p className="skills-label text-blue-400 tracking-[0.3em] uppercase text-sm">
          What I Work With
        </p>

        <h2 className="skills-heading mt-6 text-5xl lg:text-7xl font-bold max-w-4xl">
          Skills that turn
          <span className="text-gray-500">
            {" "}ideas into reality.
          </span>
        </h2>

        <div className="relative mt-32 max-w-4xl mx-auto">

          {/* Background line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-white/10" />

          {/* Animated line */}
          <div className="skills-line absolute left-4 top-0 w-px h-0 bg-blue-400" />

          <div className="space-y-24">

            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="skill-item relative pl-16"
              >

                <div className="skill-dot absolute left-0 top-1 w-8 h-8 rounded-full border border-white/20 bg-[#0A0A0A]" />

                <span className="text-sm text-gray-500">
                  0{index + 1}
                </span>

                <h3 className="mt-3 text-3xl lg:text-4xl font-bold">
                  {skill.name}
                </h3>

                <p className="mt-4 text-gray-400 text-lg">
                  {skill.description}
                </p>

                <p className="mt-3 text-blue-400">
                  {skill.technologies}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;
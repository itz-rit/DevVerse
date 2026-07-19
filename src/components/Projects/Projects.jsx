import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import projects from "../../data/projects";
import { animateProjects } from "../../animations/projectsAnimation";

function Projects() {
    const projectsRef = useRef(null);

    useGSAP(() => {
        animateProjects(projectsRef.current);
    }, { scope: projectsRef });

    return (
        <section
            ref={projectsRef}
            id="projects"
            className="projects-section relative bg-[#0A0A0A] text-white"
        >
            <div className="projects-sticky h-screen sticky top-0 overflow-hidden [perspective:1200px]">

                <div className="absolute top-16 left-8 lg:left-20 z-20">
                    <p className="text-blue-400 tracking-[0.3em] uppercase text-sm">
                        Selected Work
                    </p>

                    <h2 className="projects-title mt-4 text-5xl lg:text-7xl font-bold max-w-xl">
                        Things I've
                        <span className="text-gray-500"> built.</span>
                    </h2>
                </div>

                {projects.map((project, index) => (
                    <div
                        key={project.number}
                        className="
                            project-card
                            absolute
                            top-1/2
                            left-1/2
                            -translate-x-1/2
                            -translate-y-1/2
                            w-[320px]
                            lg:w-[600px]
                            min-h-[500px]
                            rounded-3xl
                            border border-white/10
                            bg-[#111111]
                            backdrop-blur-xl
                            p-8
                            overflow-hidden
                        "
                    >
                        {/* PROJECT GLOW */}
                        <div
                            className={`project-glow project-glow-${index} absolute inset-[-30%] opacity-0 blur-3xl pointer-events-none ${index === 0
                                    ? "bg-blue-500/20"
                                    : index === 1
                                        ? "bg-purple-500/20"
                                        : index === 2
                                            ? "bg-emerald-500/20"
                                            : "bg-orange-500/20"
                                }`}
                        />

                        {/* BACKGROUND OVERLAY */}
                        <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">

                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20" />

                            <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />

                        </div>


                        {/* PROJECT CONTENT */}
                        <div className="relative z-10">

                            <p className="text-gray-500 text-5xl font-bold">
                                {project.number}
                            </p>

                            <p className="mt-8 text-blue-400 text-sm tracking-widest uppercase">
                                {project.category}
                            </p>

                            <h3 className="mt-4 text-3xl lg:text-4xl font-bold">
                                {project.title}
                            </h3>

                            <p className="mt-6 text-gray-400 leading-7">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-6">

                                {project.technologies.map((technology) => (
                                    <span
                                        key={technology}
                                        className="px-3 py-1 rounded-full border border-white/10 text-xs text-gray-400"
                                    >
                                        {technology}
                                    </span>
                                ))}

                            </div>

                        </div>

                    </div>
                ))}

            </div>
        </section>
    );
}

export default Projects;
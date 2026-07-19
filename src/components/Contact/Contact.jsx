import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { animateContact } from "../../animations/contactAnimation";

function Contact() {
  const contactRef = useRef(null);

  useGSAP(() => {
    animateContact(contactRef.current);
  }, { scope: contactRef });

  return (
    <section
      ref={contactRef}
      id="contact"
      className="min-h-screen bg-[#0A0A0A] text-white px-8 lg:px-20 py-32 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full">

        <p className="contact-label text-blue-400 tracking-[0.3em] uppercase text-sm">
          Get In Touch
        </p>

        <h2 className="contact-heading mt-6 text-5xl lg:text-8xl font-bold max-w-5xl leading-tight">
          Let's build
          <span className="text-gray-500"> something meaningful.</span>
        </h2>

        <div className="mt-20 grid lg:grid-cols-2 gap-20 items-end">

          <div className="contact-text">
            <p className="text-gray-400 text-xl leading-8 max-w-xl">
              Have an idea, a project, or an opportunity?
              Let's turn it into something real.
            </p>

            <a
              href="mailto:rithikap099@gmail.com"
              className="contact-email inline-block mt-8 text-2xl lg:text-3xl font-semibold border-b border-blue-400 pb-2 hover:text-blue-400 transition-colors"
            >
              rithikap099@gmail.com
            </a>
          </div>

          <div className="flex lg:justify-end gap-4">

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="contact-link px-6 py-3 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all"
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="contact-link px-6 py-3 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all"
            >
              LinkedIn ↗
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
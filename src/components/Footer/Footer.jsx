function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white px-8 lg:px-20 py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

        <p className="text-gray-500 text-sm">
          © 2026 Rithika P
        </p>

        <p className="text-gray-500 text-sm">
          Built with React + GSAP
        </p>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-sm text-gray-400 hover:text-white transition-colors"
        >
          Back to top ↑
        </button>

      </div>
    </footer>
  );
}

export default Footer;
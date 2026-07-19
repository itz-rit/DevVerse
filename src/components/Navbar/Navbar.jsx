function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">
          DevVerse
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-300">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a
  href="/Rithika_Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="
    relative z-50
    hidden md:block
    px-5 py-2
    rounded-full
    !bg-white
    !text-black
    font-medium
    hover:scale-105
    transition-transform
    duration-300
  "
>
  View Resume ↗
</a>
      </div>
    </nav>
  );
}

export default Navbar;

import Container from "./Container";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <Container>
        <nav className="mt-5 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl px-6 py-4">
          
          {/* Logo */}
          <h1 className="text-2xl font-bold">
            Hasim<span className="text-indigo-400">.</span>
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          {/* Button */}
          <button className="rounded-xl bg-indigo-500 px-5 py-2 font-medium transition hover:scale-105">
            Hire Me
          </button>

        </nav>
      </Container>
    </header>
  );
}

export default Navbar;
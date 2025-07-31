const Navbar = () => {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-[#0d1117] border-b border-[#21262d] shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Nom */}
        <img className="bg-[#0d1117]" src="" alt="monlogo"></img>
        <h1 className="text-[#4fd1c5] text-2xl font-semibold tracking-tight">Nabil Mahel</h1>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 text-sm text-[#e6edf3] font-medium">
          <li className="flex items-center gap-1 hover:text-[#4fd1c5] transition-colors duration-200 cursor-pointer">
            <span className="text-[#4fd1c5]">01.</span> Accueil
          </li>
          <li className="flex items-center gap-1 hover:text-[#4fd1c5] transition-colors duration-200 cursor-pointer">
            <span className="text-[#4fd1c5]">02.</span> Projets Web
          </li>
          <li className="flex items-center gap-1 hover:text-[#4fd1c5] transition-colors duration-200 cursor-pointer">
            <span className="text-[#4fd1c5]">03.</span> Data & IA
          </li>
          <li className="flex items-center gap-1 hover:text-[#4fd1c5] transition-colors duration-200 cursor-pointer">
            <span className="text-[#4fd1c5]">04.</span> À propos
          </li>
          <li className="flex items-center gap-1 hover:text-[#4fd1c5] transition-colors duration-200 cursor-pointer">
            <span className="text-[#4fd1c5]">05.</span> Contact
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

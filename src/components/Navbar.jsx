function Navbar() {
  const menuItems = [
    "Home",
    "About",
    "Program",
    "Project",
    "Testimonial",
    "Contact",
  ];

  return (
    <header className="w-full bg-white shadow-[0_1px_4px_rgba(15,23,42,0.06)] border border-slate-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-4 lg:px-0">
        <div className="flex items-center gap-2">
          {/* Logo */}
          <img src="src/assets/ruang ekspresi.png" className="w-8 h-8" />

          {/* Teks dua baris */}
          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-[13px] text-[#1864AB]">ruang</span>
            <span className="font-semibold text-[13px] text-[#1864AB] -mt-1">ekspresi</span>
          </div>
        </div>

        {/* Menu kanan */}
        <nav className="hidden md:flex items-center gap-7 text-xs text-slate-600">
          {menuItems.map((item) => (
            <a
              key={item}
              href="#"
              className="hover:text-blue-600 transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Mobile menu button (dummy) */}
        <button className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200">
          <span className="w-4 h-[2px] bg-slate-700 block relative before:content-[''] before:w-4 before:h-[2px] before:bg-slate-700 before:absolute before:-top-1.5 after:content-[''] after:w-4 after:h-[2px] after:bg-slate-700 after:absolute after:top-1.5" />
        </button>
      </div>
    </header>
  );
}

export default Navbar;

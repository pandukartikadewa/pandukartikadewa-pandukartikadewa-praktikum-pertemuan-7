function HeroSection() {
  const chips = [
    { label: "Ideation", color: "#FEF08A" },
    { label: "Creation", color: "#BBF7D0" },
    { label: "Collaboration", color: "#BFDBFE" },
    { label: "Guidance & Support", color: "#FBB5C4" },
  ];

  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 lg:px-0 py-12 lg:py-16 grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-10 lg:gap-16 items-center">
        <div>
          <h1 className="text-[32px] sm:text-[38px] lg:text-[44px] font-bold leading-snug tracking-tight font-Poppins">
            <span className="text-blue-600">RUANG EKSPRESI</span>
            <span className="text-slate-900"> : Wadah</span>
            <br />
            <span className="text-slate-900">kreatif &amp; Kompetitif</span>
            <br />
            <span className="text-slate-900">Mahasiswa</span>
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            {chips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                style={{ backgroundColor: chip.color }}     // <<— warna khusus
                className="px-4 py-2 rounded-full text-[11px] font-medium border border-slate-200 transition"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-md aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_16px_40px_rgba(15,23,42,0.15)] bg-slate-200">
            <img src="/src/assets/Frame 4.png" className="w-full h-full object-cover"/>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
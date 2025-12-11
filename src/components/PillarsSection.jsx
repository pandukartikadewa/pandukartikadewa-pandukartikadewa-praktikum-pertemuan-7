const pillars = [
  {
    title: "Ideation",
    description:
      "Mengembangkan ide-ide kreatif dan inovatif melalui brainstorming dan workshop ideation yang terarah.",
    bg: "bg-[#FEF08A]",
    icon: "/src/assets/ideation.png",
  },
  {
    title: "Creation",
    description:
      "Mewujudkan ide menjadi karya nyata dengan dukungan tools dan teknologi terkini.",
    bg: "bg-[#BBF7D0]",
    icon: "/src/assets/creation.png",
  },
  {
    title: "Collaboration",
    description:
      "Bekerja sama dalam tim multidisiplin untuk menciptakan solusi yang komprehensif.",
    bg: "bg-[#BFDBFE]",
    icon: "/src/assets/collab.png",
  },
  {
    title: "Guidance & Support",
    description:
      "Mendapat bimbingan dari mentor berpengalaman dan akses ke berbagai resources pembelajaran.",
    bg: "bg-[#FBB5C4]",
    icon: "/src/assets/toga.png",
  },
];

function PillarCard({ title, description, bg, icon }) {
  return (
    <div
      className={`${bg} rounded-3xl p-6 sm:p-7 shadow-[0_10px_25px_rgba(15,23,42,0.06)] flex flex-col items-center text-center`}>
      <div className="mb-5 flex items-center justify-center">
        <img src={icon} alt={title} className="w-10 h-10 object-contain"/>
      </div>
      <h3 className="font-semibold text-[16px] mb-2 text-slate-800">
        {title}
      </h3>
      <p className="text-[14px] text-slate-700 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function PillarsSection() {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 lg:px-0">
        <div className="text-center mb-10">
          <p className="text-[25px] sm:text-[26px] font-semibold text-slate-700 tracking-tight">
            Empat Pilar{" "}
            <span className="text-blue-600 font-semibold">Ruang Ekspresi</span>
          </p>
          <p className="mt-3 text-[14px] text-slate-500 max-w-xl mx-auto leading-relaxed">
            Komprehensif yang dirancang untuk mengembangkan potensi <br />
            kreatif mahasiswa melalui pendekatan holistik.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {pillars.map((pillar) => (
            <PillarCard key={pillar.title} {...pillar} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default PillarsSection;
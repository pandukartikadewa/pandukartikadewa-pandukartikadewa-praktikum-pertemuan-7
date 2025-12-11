const testimonials = [
  {
    name: "Budi Santoso",
    major: "Mahasiswa Sistem Informasi",
    content:
      "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
    avatar: "/src/assets/profil.png",
  },
  {
    name: "Budi Santoso",
    major: "Mahasiswa Sistem Informasi",
    content:
      "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
    avatar: "/src/assets/profil.png",
  },
  {
    name: "Budi Santoso",
    major: "Mahasiswa Sistem Informasi",
    content:
      "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
    avatar: "/src/assets/profil.png",
  },
  {
    name: "Budi Santoso",
    major: "Mahasiswa Sistem Informasi",
    content:
      "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
    avatar: "/src/assets/profil.png",
  },
];

function TestimonialsSection() {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 lg:px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
          {testimonials.map((item, idx) => (
            <article
              key={idx}
              className="bg-white rounded-3xl shadow-[0_6px_20px_rgba(0,0,0,0.08)] p-5 sm:p-6 flex gap-4"
            >
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200">
                  <img src={item.avatar} alt={item.name} className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  {item.name}
                </h3>
                <p className="text-[12px] text-blue-600 mb-2">{item.major}</p>
                <p className="text-[12px] text-slate-600 leading-relaxed">
                  {item.content}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
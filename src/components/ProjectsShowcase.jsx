import { useState } from "react";

const projectSlides = [
  {
    id: 1,
    badge: "UI/UX Design",
    title: "Creative Portfolio Platform",
    description:
      "Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas.",
    image: "/src/assets/Frame 4.png",
    team: [
      { name: "Budi Santoso", role: "UI Designer", avatar: "/src/assets/budi.png" },
      { name: "Putri Wulan", role: "UX Researcher", avatar: "/src/assets/budi.png" },
      { name: "Rangga Pradana", role: "Frontend Dev", avatar: "/src/assets/budi.png" },
    ],
  },
  {
    id: 2,
    badge: "Web Development",
    title: "Learning Management System",
    description:
      "Platform pembelajaran daring dengan fitur kelas, tugas, dan progress tracking.",
    image: "/src/assets/Frame 4.png",
    team: [
      { name: "Siti Rahma", role: "Frontend Dev", avatar: "/src/assets/budi.png" },
      { name: "Dimas Arya", role: "Backend Dev", avatar: "/src/assets/budi.png" },
      { name: "Wahyu Seto", role: "QA Engineer", avatar: "/src/assets/budi.png" },
    ],
  },
  {
    id: 3,
    badge: "Mobile App",
    title: "Productivity Tracker App",
    description:
      "Aplikasi mobile untuk membantu mahasiswa mengatur jadwal dan to-do list.",
    image: "/src/assets/Frame 4.png",
    team: [
      { name: "Nadia F.", role: "Android Dev", avatar: "/src/assets/budi.png" },
      { name: "Fajar Gumilang", role: "iOS Dev", avatar: "/src/assets/budi.png" },
      { name: "Maya Sari", role: "Product Manager", avatar: "/src/assets/budi.png" },
    ],
  },
];

function ProjectsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = projectSlides[activeIndex];

  const nextSlide = () => {
    setActiveIndex((prev) =>
      prev === projectSlides.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? projectSlides.length - 1 : prev - 1
    );
  };

  return (
    <section className="py-10 lg:py-14 bg-white">
      <div className="max-w-6xl mx-auto px-4 lg:px-0">
        <div className="text-center mb-8">
          <p className="text-[25px] sm:text-[26px] font-semibold text-slate-700 tracking-tight">
            Showcase{" "}
            <span className="text-blue-600 font-semibold">Student Projects</span>
          </p>
          <p className="mt-3 text-[14px] text-slate-500 max-w-xl mx-auto leading-relaxed">
            Karya-karya inovatif yang telah dihasilkan oleh mahasiswa <br />
            dalam program Ruang Ekspresi.
          </p>
        </div>
        <div className="relative bg-[#ffeef4] rounded-[26px] p-6 sm:p-8 lg:p-10 shadow-[0_16px_40px_rgba(15,23,42,0.10)]">
          <button
            onClick={prevSlide}
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 items-center justify-center">
            <img src="/src/assets/panah kiri.png" className="w-7 h-7"/>
          </button>
          <button
            onClick={nextSlide}
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 items-center justify-center">
            <img
              src="/src/assets/panah kanan.png"
              alt="Next"
              className="w-7 h-7"
            />
          </button>
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 items-center">
            <div className="pl-12">
              <span className="inline-flex items-center px-4 py-2 mb-5 rounded-full bg-[#dfefff] text-[12px] font-medium text-slate-700">
                <span className="w-4 h-4 rounded-full bg-blue-200 mr-2" />
                {slide.badge}
              </span>
              <h3 className="text-[26px] font-bold mb-3 text-slate-900">
                {slide.title}
              </h3>
              <p className="text-[14px] text-slate-600 mb-4 max-w-md leading-relaxed">
                {slide.description}
              </p>
              <div className="mb-5">
                <p className="text-[14px] font-semibold text-slate-800 mb-2">
                  Tim Pembuat :
                </p>
                <ul className="space-y-2">
                  {slide.team.map((member, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-[13px]">
                      <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200">
                        <img src={member.avatar} className="w-full h-full object-cover" alt={member.name}
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">
                          {member.name}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {member.role}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <button className="inline-flex mt-3 items-center px-5 py-2.5 rounded-full bg-blue-600 text-white text-[13px] font-semibold shadow hover:bg-blue-700 transition">
                <img src="/src/assets/live demo.png" className="w-4 h-4 mr-2"/>
                Live Demo
              </button>
            </div>
            <div className="w-full max-w-md justify-self-center lg:justify-self-end pr-12">
              <div className="w-full aspect-[4/3] rounded-[26px] overflow-hidden border-[3px] border-[#ff4fa3] bg-slate-200">
                <img src={slide.image} alt={slide.title} className="w-full h-full object-cover"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectsShowcase;
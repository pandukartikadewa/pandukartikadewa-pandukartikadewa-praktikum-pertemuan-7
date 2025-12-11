const sessions = [
  {
    title: "Sesi Pagi",
    time: "09.00 - 12.00 WIB",
    subtitle: "Workshop, Career Talks, dan Extra Classes intensif",
    icon: "/src/assets/Frame 24.png",
  },
  {
    title: "Sesi Sore",
    time: "16.00 - 19.00 WIB",
    subtitle: "Project Work, Mentoring, dan Collaboration Session",
    icon: "/src/assets/Frame 24.png",
  },
];

const programItems = [
  {
    title: "Career Talks",
    desc: "Sesi sharing dari praktisi industri dan alumni sukses.",
    bg: "bg-[#FEF08A]", 
    icon: "/src/assets/career talks.png",
  },
  {
    title: "Extra Classes",
    desc: "Kelas tambahan skill development dan workshop teknis.",
    bg: "bg-[#BBF7D0]", 
    icon: "/src/assets/extra classes.png",
  },
  {
    title: "Project Work",
    desc: "Mengerjakan project nyata dengan bimbingan mentor.",
    bg: "bg-[#BFDBFE]", 
    icon: "/src/assets/project work.png",
  },
  {
    title: "Mentoring",
    desc: "Sesi konsultasi personal dengan mentor berpengalaman.",
    bg: "bg-[#FBB5C4]", 
    icon: "/src/assets/monitoring.png",
  },
];

function ScheduleSection() {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 lg:px-0">
        <div className="text-center mb-8">
          <p className="text-[25px] sm:text-[26px] font-semibold text-slate-700 tracking-tight">
            Jadwal &{" "}
            <span className="text-blue-600">Program Kegiatan</span>
          </p>
          <p className="mt-3 text-[14px] text-slate-500 max-w-xl mx-auto leading-relaxed">
            Program terstruktur yang dirancang untuk mengoptimalkan <br />
            pembelajaran dan pengembangan skill setiap Sabtu.
          </p>
        </div>
        <div className="bg-white rounded-3xl shadow-[0_15px_35px_rgba(15,23,42,0.08)] p-5 sm:p-7 mb-9">
          <div className="flex items-center justify-center gap-2 mb-5">
            <img src="src/assets/lucide_calendar.png" className="w-5 h-5 object-contain"/>
            <p className="text-[16px] font-semibold text-blue-600">
              Setiap Sabtu
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {sessions.map((session) => (
              <div
                key={session.title}
                className="rounded-2xl p-4 flex items-start gap-4"
                style={{
                  background:
                    "linear-gradient(90deg, #FFEB9C 0%, #A7F3D0 100%)",
                }}
              >
                <div className="mt-1 flex items-center justify-center">
                  <img src={session.icon} alt={session.title} className="w-8 h-8 object-contain"/>
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-slate-800 mb-1">
                    {session.title}
                  </p>
                  <p className="text-[12px] font-semibold text-blue-600 mb-1">
                    {session.time}
                  </p>
                  <p className="text-[12px] text-slate-600 leading-relaxed">
                    {session.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
          {programItems.map((item) => (
            <div
              key={item.title}
              className={`${item.bg} rounded-3xl p-5 shadow-[0_10px_25px_rgba(15,23,42,0.06)]`}
            >
              <div className="mb-4">
                <img src={item.icon} alt={item.title} className="w-10 h-10 object-contain"/>
              </div>
              <h3 className="text-[14px] font-semibold mb-2 text-slate-800">
                {item.title}
              </h3>
              <p className="text-[12px] text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ScheduleSection;
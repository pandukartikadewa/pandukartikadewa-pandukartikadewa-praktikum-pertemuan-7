function Footer() {
  return (
    <footer className="bg-[#0f63b6] text-white">
      <div className="max-w-6xl mx-auto px-4 lg:px-0 py-10 lg:py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div className="md:w-1/2 text-[11px] md:pl-24 lg:pl-32">
            <div className="flex items-center gap-2 mb-4">
              <img src="/src/assets/ruang ekspresi 2.png" className="w-8 h-8" />
              <div className="flex flex-col leading-tight">
                <span className="font-semibold text-sm">ruang</span>
                <span className="font-semibold text-sm -mt-1">ekspresi</span>
              </div>
            </div>
            <p className="mb-4 text-[12px] leading-relaxed text-blue-100 max-w-[340px]">
              Wadah kreatif dan kompetitif untuk mahasiswa yang ingin mengembangkan 
              potensi melalui ideation, creation, <br />
              collaboration, dan guidance.
            </p>
            <div className="space-y-3 text-blue-100 text-[11px]">
              <div className="flex items-start gap-3">
                <img src="/src/assets/location.png" className="w-4 h-4 object-contain flex-shrink-0"/>
                <p className="leading-relaxed max-w-[300px]">
                  Jl. Ringroad Selatan, Kragilan, Tamanan, Kec. <br />
                  Banguntapan, Bantul, Daerah Istimewa Yogyakarta 55191
                </p>
              </div>
              <div className="flex items-start gap-3">
                <img src="/src/assets/email.png" className="w-4 h-4 object-contain flex-shrink-0"/>
                <p className="leading-relaxed">
                  ruang_ekspresi@webmailuad.ac.id
                </p>
              </div>
              <div className="flex items-start gap-3">
                <img src="/src/assets/kontak.png" className="w-4 h-4 object-contain flex-shrink-0"/>
                <p className="leading-relaxed">
                  (0274) 511830
                </p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 flex flex-row gap-12 md:gap-16 text-[11px]">
            <div>
              <h4 className="font-semibold text-sm mb-3">Quick Links</h4>
              <ul className="space-y-1 text-blue-100">
                <li><a href="#" className="hover:text-white">Home</a></li>
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Program</a></li>
                <li><a href="#" className="hover:text-white">Projects</a></li>
                <li><a href="#" className="hover:text-white">Testimonials</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-3">Programs</h4>
              <ul className="space-y-1 text-blue-100">
                <li>Career Talks</li>
                <li>Extra Classes</li>
                <li>Project Work</li>
                <li>Mentoring</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/80">
        <div className="max-w-6xl mx-auto px-4 lg:px-0 py-3 text-center text-[10px] text-blue-100">
          © 2025 Ruang Ekspresi | All Rights Reserved
        </div>
      </div>
    </footer>
  );
}

export default Footer;
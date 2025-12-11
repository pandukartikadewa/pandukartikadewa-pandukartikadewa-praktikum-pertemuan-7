import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PillarsSection from "./components/PillarsSection";
import ScheduleSection from "./components/ScheduleSection";
import ProjectsShowcase from "./components/ProjectsShowcase";
import TestimonialsSection from "./components/TestimonialsSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f7fb]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PillarsSection />
        <ScheduleSection />
        <ProjectsShowcase />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
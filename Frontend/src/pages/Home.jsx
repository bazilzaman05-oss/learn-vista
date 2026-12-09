
import Topbar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Statistics from "../components/Statistics";
import AboutSection from "../components/AboutSection";
import Services from "../components/Services";
import CourseCategories from "../components/CourseCategories";
import Founder from "../components/Founder";

function Home() {
  return (
    <div className="min-h-screen bg-white">

      {/* Full Width Topbar */}

      <Topbar />

      {/* Main Website Container */}

      <div className="p-3 md:px-[2.5%]">

        <main className="
          min-h-[calc(100vh-24px)]
          rounded-[30px]
          border border-[#D2E6DF]
          overflow-clip
          text-[#123D39]
          bg-white
        ">

          <Navbar />

          <Hero />

          <Statistics />

          <AboutSection />

          <Services />

          <CourseCategories />

          <Founder />

        </main>

      </div>

    </div>
  );
}

export default Home;

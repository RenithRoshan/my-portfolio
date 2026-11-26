import AboutMe from "./components/Aboutme";
import Hero from "./components/Hero";
import NavBar from "./components/Navbar";
import Image from "next/image";
import TechOrbitSection from "./components/TechOrbitSection";
import ProjectsSection from "./components/ProjectsSection";
import ReachMeOrbitSection from "./components/ReachMeOrbitSection";


export default function HomePage() {
  return (
    <main className="w-full bg-[#03040A] text-[#E6E6F1] overflow-x-hidden">
      <section className="h-screen flex flex-col">
        
        <NavBar/>

        <article className="flex-1 flex items-center justify-center">
          <Hero/>
        </article>

      </section>

        <article className="min-h-screen flex items-center justify-center">
        <AboutMe/>
        </article>

        <TechOrbitSection/>
        <ProjectsSection/>
        <ReachMeOrbitSection/>
    </main>
  );
}

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';
import { portfolioData } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const { activeId, activeTheme } = useActiveSection(portfolioData.navigation);

  return (
    <div className="min-h-screen bg-[#101318] text-[#F3F5F7]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[8px] focus:bg-[#38BDF8] focus:px-4 focus:py-2 focus:text-[14px] focus:font-medium focus:text-[#101318]"
      >
        Lewati ke konten utama
      </a>

      <Navbar
        brand={portfolioData.brand}
        navigation={portfolioData.navigation}
        activeId={activeId}
        activeTheme={activeTheme}
      />

      <main id="main-content">
        <Hero hero={portfolioData.hero} contact={portfolioData.contact} />
        <About about={portfolioData.about} />
        <Skills skills={portfolioData.skills} />
        <Experience experience={portfolioData.experience} />
        <Projects projects={portfolioData.projects} />
        <Education education={portfolioData.education} />
        <Contact contact={portfolioData.contact} />
      </main>

      <Footer brand={portfolioData.brand} contact={portfolioData.contact} />
    </div>
  );
}

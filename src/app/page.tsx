import Header from "@/src/app/components/Header";
import Hero from "@/src/app/components/Hero";
import AboutMe from "@/src/app/components/AboutMe"; // Convert using Bootstrap row/col
import Skills from "@/src/app/components/Skills";
import Experience from "@/src/app/components/Experience"; // Convert using Bootstrap list-group
import Projects from "@/src/app/components/Projects";
import Contact from "@/src/app/components/Contact";
import Footer from "@/src/app/components/Footer";
import Education from "./components/education";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <AboutMe />
      <Skills />
      <Experience />
      <Projects />
      <Education/>
      <Contact />
      <Footer />
    </main>
  );
}
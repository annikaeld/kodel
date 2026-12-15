import Hero from "../components/Hero/Hero";
import SelectedProjects from "../components/SelectedProjects/SelectedProjects";
import About from "../components/About/About";
import Contact from "../components/Contact/Contact";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <SelectedProjects />
      <About />
      <Contact />
    </main>
  );
}

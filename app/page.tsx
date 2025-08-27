import  Hero from "@/components/Hero"
import About from "@/components/About"
import Skills from "@/components/Skills"
import Project from "@/components/Projects"

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Project />
      <About />
    </main>    
  );
}

import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { DesignWork } from "@/components/portfolio/DesignWork";
import { Skills } from "@/components/portfolio/Skills";
import { Contact } from "@/components/portfolio/Contact";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.title = "Jessy Manohar — Full-stack Developer & Cloud Engineer";
    const meta = document.querySelector('meta[name="description"]');
    const content =
      "Portfolio of Arava Jessy Manohar — Full-stack developer specializing in MERN stack, Python, and AWS cloud architecture.";
    if (meta) meta.setAttribute("content", content);
    else {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = content;
      document.head.appendChild(m);
    }
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <DesignWork />
      <Skills />
      <Contact />
    </main>
  );
};

export default Index;

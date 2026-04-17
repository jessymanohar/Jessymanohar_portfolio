import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={heroBg}
        alt=""
        width={1920}
        height={1280}
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="container relative z-10 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-1.5 mb-8 text-sm"
          >
            <Sparkles size={14} className="text-primary" />
            <span className="text-muted-foreground">Available for new opportunities</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-6"
          >
            {" "}
            <span className="text-gradient animate-gradient bg-gradient-primary bg-clip-text text-transparent">
              Jessy Manohar
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Full-stack developer crafting scalable systems with the{" "}
            <span className="text-foreground font-medium">MERN stack</span>,{" "}
            <span className="text-foreground font-medium">Python</span>, and{" "}
            <span className="text-foreground font-medium">AWS</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            <Button asChild size="lg" className="bg-gradient-primary hover:opacity-90 text-primary-foreground border-0 glow-primary group">
              <a href="#projects">
                View Projects
                <ArrowRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="glass-card group">
              <a href="/Jessy_Manohar_Resume.pdf" download>
                <Download size={18} className="mr-1 group-hover:translate-y-0.5 transition-transform" />
                Download Resume
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex items-center justify-center gap-6"
          >
            {[
              { Icon: Github, href: "https://github.com/jessymanohar", label: "GitHub" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/arava-jessy-manohar-2115b5271/", label: "LinkedIn" },
              { Icon: Mail, href: "mailto:jessymanohararava@gmail.com", label: "Email" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-11 h-11 flex items-center justify-center rounded-full glass-card hover:border-primary/50 hover:text-primary transition-all hover:-translate-y-0.5"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

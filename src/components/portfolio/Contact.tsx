import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const contacts = [
  { icon: Mail, label: "Email", value: "jessymanohararava@gmail.com", href: "mailto:jessymanohararava@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 6309695627", href: "tel:+916309695627" },
  { icon: MapPin, label: "Location", value: "Vijayawada, Andhra Pradesh", href: "#" },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 left-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />

          <div className="relative">
            <p className="text-sm uppercase tracking-widest text-primary mb-3">Let's connect</p>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Have a project <br />
              <span className="text-gradient">in mind?</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
              I'm always open to discussing new opportunities, collaborations, or just chatting about tech.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 mb-10">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="glass-card rounded-xl p-4 hover:border-primary/40 transition-all hover:-translate-y-0.5 group"
                >
                  <c.icon className="w-5 h-5 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                  <div className="text-sm font-medium mt-1 truncate">{c.value}</div>
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground border-0 glow-primary group">
                <a href="mailto:jessymanohararava@gmail.com">
                  Send a message
                  <ArrowUpRight size={18} className="ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="glass-card">
                <a href="https://github.com/jessymanohar" target="_blank" rel="noopener noreferrer">
                  <Github size={18} className="mr-2" /> GitHub
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="glass-card">
                <a href="https://www.linkedin.com/in/arava-jessy-manohar-2115b5271/" target="_blank" rel="noopener noreferrer">
                  <Linkedin size={18} className="mr-2" /> LinkedIn
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="glass-card">
                <a href="/Jessy_Manohar_Resume.pdf" download>
                  <Download size={18} className="mr-2" /> Resume
                </a>
              </Button>
            </div>
          </div>
        </motion.div>

        <footer className="text-center text-sm text-muted-foreground mt-12">
          © {new Date().getFullYear()} Arava Jessy Manohar. Built with React & vite.
        </footer>
      </div>
    </section>
  );
};

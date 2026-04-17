import { motion } from "framer-motion";
import { Code, Wrench, Layers, Brain } from "lucide-react";

const groups = [
  {
    icon: Code,
    title: "Languages",
    items: ["Python", "C", "C#", "Java", "JavaScript", "TypeScript", "SQL", "HTML/CSS"],
  },
  {
    icon: Layers,
    title: "Frameworks",
    items: ["React", "Node.js", "Express", "Flask", "Angular", "Robot Framework"],
  },
  {
    icon: Wrench,
    title: "Tools & Cloud",
    items: ["AWS", "Git", "Postman", "JIRA", "Selenium", "VS Code", "SSMS"],
  },
  {
    icon: Brain,
    title: "Foundations",
    items: ["DSA", "OOPS", "DBMS", "AI/ML", "System Design"],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-widest text-primary mb-3">Toolbox</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-6 hover:border-primary/40 transition-colors"
            >
              <div className="inline-flex p-2.5 rounded-xl bg-primary/10 mb-4">
                <g.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold mb-4">{g.title}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2.5 py-1 rounded-md bg-secondary border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors cursor-default"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

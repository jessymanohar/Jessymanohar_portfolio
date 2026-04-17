import { motion } from "framer-motion";
import { GraduationCap, Code2, Cloud, Brain } from "lucide-react";

const stats = [
  { icon: Brain, label: "Degree", value: "BTech" },
  { icon: GraduationCap, label: "CGPA", value: "8.4" },
  { icon: Code2, label: "Projects", value: "3+" },
  { icon: Cloud, label: "Internships", value: "2" },
];

export const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-sm uppercase tracking-widest text-primary mb-3">About me</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Building things that <span className="text-gradient">scale</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Computer Science undergraduate at RGUKT-IIIT with proven experience in full-stack development,
            cloud computing, and scalable system design. I love turning complex problems into elegant,
            production-ready solutions. From AWS serverless architectures to MERN-stack platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-6 text-center group hover:border-primary/40 transition-colors"
            >
              <s.icon className="w-7 h-7 mx-auto mb-3 text-primary group-hover:scale-110 transition-transform" />
              <div className="text-3xl font-bold text-gradient">{s.value}</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

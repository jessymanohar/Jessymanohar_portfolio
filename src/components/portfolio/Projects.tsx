import { motion } from "framer-motion";
import { ExternalLink, Github, ShoppingBag, Stethoscope, Car } from "lucide-react";

const projects = [
  {
    title: "Orca",
    subtitle: "Full-stack E-commerce Platform",
    description:
      "MERN-stack e-commerce app with secure authentication, robust REST APIs, and a scalable MongoDB schema for products and user profiles.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    icon: ShoppingBag,
    date: "May – Jun 2024",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    title: "Human Disease Prediction",
    subtitle: "AI/ML Diagnostic System",
    description:
      "Predictive ML model achieving 97.04% accuracy across KNN, SVC, and Random Forest. Visualized patterns with confusion matrices and EDA.",
    tags: ["Python", "Scikit-learn", "Matplotlib", "Colab"],
    icon: Stethoscope,
    date: "Aug 2024",
    accent: "from-violet-400 to-fuchsia-500",
  },
  {
    title: "Swift Ryde",
    subtitle: "Serverless Ride-sharing App",
    description:
      "Full-stack serverless ride-sharing platform on AWS Amplify with Cognito auth, Lambda business logic, and API Gateway endpoints.",
    tags: ["AWS Lambda", "Cognito", "API Gateway", "Amplify"],
    icon: Car,
    date: "May – Jul 2025",
    accent: "from-emerald-400 to-teal-500",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-widest text-primary mb-3">Projects</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Things I've <span className="text-gradient">built</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group glass-card rounded-2xl p-6 hover:border-primary/40 transition-all relative overflow-hidden"
            >
              <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${p.accent} opacity-10 group-hover:opacity-20 blur-2xl transition-opacity`} />

              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${p.accent} bg-opacity-10 mb-5`}>
                <p.icon className="w-6 h-6 text-foreground" />
              </div>

              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-bold text-xl">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.subtitle}</p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mt-3 mb-5">{p.description}</p>

              <div className="flex flex-wrap gap-2 mb-5">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-secondary border border-border text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-xs text-muted-foreground">{p.date}</span>
                <div className="flex items-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                  <Github size={16} className="hover:text-primary cursor-pointer" />
                  <ExternalLink size={16} className="hover:text-primary cursor-pointer" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

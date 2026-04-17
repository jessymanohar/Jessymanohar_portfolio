import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";

const experiences = [
  {
    company: "Siemens Gamesa",
    role: "Software Engineer / Developer Intern",
    date: "Oct 2025 – Mar 2026",
    location: "Bangalore, Karnataka",
    points: [
      "Architected a centralized Power Plant Configuration Management system, streamlining workflows across multiple wind power plants.",
      "Engineered scalable backend APIs for managing complex hierarchical entities (Parks, Stations, Units, Properties).",
      "Reduced turbine parameter management time by 30% via centralized configuration.",
      "Worked with Agile scrum and CI/CD pipelines on GitLab; ensured robustness through testing and edge-case handling.",
    ],
  },
  {
    company: "APSSCD",
    role: "Cloud Computing Intern",
    date: "May 2025 – Jul 2025",
    location: "Remote",
    points: [
      "Orchestrated cloud infrastructure with AWS S3, EC2, and Amplify to deploy scalable web apps.",
      "Deployed serverless applications handling 1,000+ concurrent users using AWS Lambda & DynamoDB.",
      "Integrated AWS Cognito for secure authentication and authorization workflows.",
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-widest text-primary mb-3">Experience</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Where I've <span className="text-gradient">worked</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-accent/40 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`relative flex flex-col md:flex-row gap-6 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-primary glow-primary ring-4 ring-background" />

                <div className="md:w-1/2" />
                <div className={`md:w-1/2 pl-12 md:pl-0 ${i % 2 === 0 ? "md:pl-12" : "md:pr-12"}`}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="glass-card rounded-2xl p-6 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-primary mb-2">
                      <Briefcase size={16} />
                      <h3 className="font-bold text-lg">{exp.company}</h3>
                    </div>
                    <p className="font-medium text-foreground mb-3">{exp.role}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-4">
                      <span className="inline-flex items-center gap-1"><Calendar size={12} />{exp.date}</span>
                      <span className="inline-flex items-center gap-1"><MapPin size={12} />{exp.location}</span>
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {exp.points.map((p, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="text-primary mt-1">▸</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

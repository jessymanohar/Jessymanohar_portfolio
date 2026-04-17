import { motion } from "framer-motion";
import { Box, Palette, Figma } from "lucide-react";

const designs = [
  {
    icon: Box,
    title: "3D Modeling",
    tool: "Blender",
    description:
      "Crafted 3D models, scenes, and renders — exploring lighting, materials, and composition to bring imagination to life.",
    skills: ["Modeling", "Lighting", "Rendering", "Texturing"],
    accent: "from-orange-400 to-amber-500",
  },
  {
    icon: Palette,
    title: "Visual & Brand Design",
    tool: "Canva",
    description:
      "Designed posters, social media graphics, and marketing assets with a focus on clarity, hierarchy, and visual impact.",
    skills: ["Posters", "Social Media", "Branding", "Typography"],
    accent: "from-pink-400 to-rose-500",
  },
  {
    icon: Figma,
    title: "UI/UX Prototypes",
    tool: "Figma",
    description:
      "Designed interactive UI prototypes and wireframes for web and mobile — focused on intuitive user flows and modern aesthetics.",
    skills: ["Wireframes", "Prototyping", "UI Design", "Components"],
    accent: "from-violet-400 to-indigo-500",
  },
];

export const DesignWork = () => {
  return (
    <section id="design" className="py-24 relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-widest text-primary mb-3">Design Work</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Beyond code — <span className="text-gradient">visual craft</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            I love blending engineering with design. Here's some of the creative work I've explored.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {designs.map((d, i) => (
            <motion.article
              key={d.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group glass-card rounded-2xl p-6 hover:border-primary/40 transition-all relative overflow-hidden"
            >
              <div
                className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${d.accent} opacity-10 group-hover:opacity-25 blur-2xl transition-opacity`}
              />

              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${d.accent} bg-opacity-10 mb-5`}>
                <d.icon className="w-6 h-6 text-foreground" />
              </div>

              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-bold text-xl">{d.title}</h3>
                <span className="text-xs uppercase tracking-wider text-primary">{d.tool}</span>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{d.description}</p>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                {d.skills.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2.5 py-1 rounded-full bg-secondary border border-border text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

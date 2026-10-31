import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { Server, Database, Container, Monitor, Code, Wrench } from "lucide-react";

const categories = [
  {
    name: "Languages",
    icon: Code,
    techs: ["C++", "JavaScript", "TypeScript", "Python"],
  },
  {
    name: "Backend",
    icon: Server,
    techs: ["Node.js", "Express.js", "NestJS"],
  },
  {
    name: "Databases",
    icon: Database,
    techs: ["MongoDB", "PostgreSQL", "Redis", "Supabase"],
  },
  {
    name: "Infrastructure",
    icon: Container,
    techs: ["Docker", "Kubernetes", "AWS"],
  },
  {
    name: "Frontend",
    icon: Monitor,
    techs: ["HTML", "CSS", "React", "React Native", "Next.js", "Tailwind CSS"],
  },
  {
    name: "Tools",
    icon: Wrench,
    techs: ["Git", "Linux", "Postman", "VS Code"],
  },
];

const TechStackSection = () => (
  <section id="tech" className="py-24 px-6">
    <div className="container mx-auto max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <SectionHeader command="tech_stack" title="Technologies" />
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            className="card-terminal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <cat.icon size={20} className="text-primary" />
              <h3 className="font-semibold text-foreground">{cat.name}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.techs.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs font-mono bg-muted text-muted-foreground rounded-md border border-border"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TechStackSection;

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const experience = {
  role: "AI/ML Intern",
  company: "Labmentix",
  location: "Remote",
  period: "Sep 2025 – Oct 2025",
  points: [
    "Built data preprocessing pipelines using Pandas and NumPy to clean and transform datasets for machine learning workflows.",
    "Implemented and fine-tuned supervised learning models, including Random Forest and XGBoost, using Scikit-learn.",
    "Worked across the machine learning workflow, from exploratory data analysis to model evaluation using Matplotlib and Seaborn.",
  ],
};

const achievements = [
  {
    title: "Smart India Hackathon Participant",
    description:
      "Developed a working solution in a national-level hackathon under strict time constraints.",
  },
  {
    title: "Commonwealth Bank Virtual Experience (Forage)",
    description:
      "Completed a virtual internship simulating real-world banking technology scenarios.",
  },
];

const certifications = [
  "AWS Cloud Foundations Certification",
  "Cisco Python Essentials Certification",
];

const ExperienceSection = () => (
  <section id="experience" className="py-24 px-6">
    <div className="container mx-auto max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <SectionHeader command="experience" title="Experience" />
      </motion.div>

      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
        <motion.div
          className="relative pl-12"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-primary border-2 border-background" />
          <div className="card-terminal">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
              <div>
                <h3 className="font-semibold text-foreground">{experience.role}</h3>
                <p className="text-sm text-secondary font-mono">
                  {experience.company} <span className="text-muted-foreground">| {experience.location}</span>
                </p>
              </div>
              <span className="text-xs font-mono text-muted-foreground mt-1 sm:mt-0">
                {experience.period}
              </span>
            </div>
            <ul className="space-y-1.5">
              {experience.points.map((point) => (
                <li key={point} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-terminal-dim mt-0.5">&gt;</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </div>

    <div className="container mx-auto max-w-4xl mt-48">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <SectionHeader command="achievements_certifications" title="Achievements & Certifications" />
      </motion.div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card-terminal">
          <h3 className="font-mono text-xs text-primary mb-3">// Achievements</h3>
          <ul className="space-y-3">
            {achievements.map((item) => (
              <li key={item.title}>
                <p className="text-sm font-medium text-foreground">{item.title}</p>
                <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="card-terminal">
          <h3 className="font-mono text-xs text-primary mb-3">// Certifications</h3>
          <ul className="space-y-2">
            {certifications.map((certification) => (
              <li key={certification} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="text-terminal-dim mt-0.5">&gt;</span>
                <span>{certification}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";


const AboutSection = () => (
  <section id="about" className="py-24 px-6">
    <div className="container mx-auto max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <SectionHeader command="about" title="About Me" />
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
           I'm a full-stack software developer building modern web, mobile, and
           backend applications with a focus on clean architecture, performance,
           and scalability.
         </p>

  <p>
    I work with{" "}
    <span className="text-primary font-mono text-sm">React</span>,{" "}
    <span className="text-primary font-mono text-sm">Next.js</span>,{" "}
    <span className="text-primary font-mono text-sm">Node.js</span>,{" "}
    <span className="text-primary font-mono text-sm">Express.js</span>, and{" "}
    <span className="text-primary font-mono text-sm">NestJS</span> to build
    applications backed by{" "}
    <span className="text-primary font-mono text-sm">MongoDB</span>,{" "}
    <span className="text-primary font-mono text-sm">PostgreSQL</span>, and{" "}
    <span className="text-primary font-mono text-sm">Redis</span>.
  </p>

  <p>
    I'm also interested in mobile development with{" "}
    <span className="text-secondary font-mono text-sm">React Native</span>.
    I have hands-on experience deploying applications using{" "}
    <span className="text-secondary font-mono text-sm">Vercel</span> and{" "}
    <span className="text-secondary font-mono text-sm">Render</span>, and
    working with managed services such as{" "}
    <span className="text-secondary font-mono text-sm">MongoDB Atlas</span>,{" "}
    <span className="text-secondary font-mono text-sm">Supabase</span>, and{" "}
    <span className="text-secondary font-mono text-sm">Redis Cloud</span>.
    I'm currently expanding my knowledge of{" "}
    <span className="text-secondary font-mono text-sm">AWS</span>,{" "}
    <span className="text-secondary font-mono text-sm">Docker</span>, and{" "}
    <span className="text-secondary font-mono text-sm">Kubernetes</span>{" "}
    while strengthening my understanding of system design and scalable
    architecture.
  </p>

        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;

import { Github, ExternalLink } from "lucide-react";
import SectionHeader from "./SectionHeader";

const BlogSection = () => (
  <section id="blog" className="py-24 px-6">
    <div className="container mx-auto max-w-6xl">
      <SectionHeader command="github" title="More on GitHub" />

      <a
        href="https://github.com/Ritik-Gswmi"
        target="_blank"
        rel="noopener noreferrer"
        className="card-terminal group flex items-center gap-4"
      >
        <Github size={24} className="text-primary" />
        <div className="flex-1">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            Explore my GitHub profile
          </h3>
          <p className="text-sm text-muted-foreground">
            Browse more projects, source code, and updates.
          </p>
        </div>
        <ExternalLink size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
      </a>
    </div>
  </section>
);

export default BlogSection;

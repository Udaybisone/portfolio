import SectionHeader from "../components/SectionHeader";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

const Projects = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Projects"
        subtitle="A selection of projects that represent how I think, build, and solve problems."
      />

      <div className="section-container grid md:grid-cols-2 gap-5">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;

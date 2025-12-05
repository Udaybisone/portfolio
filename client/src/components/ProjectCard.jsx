const ProjectCard = ({ project }) => {
  return (
    <div className="glass-card p-5 flex flex-col justify-between hover:-translate-y-1 hover:border-accent/70 transition-transform duration-200">
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <span className="text-xs text-slate-400">{project.period}</span>
        </div>
        <p className="text-sm text-slate-300 mb-3">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-3">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2 py-1 rounded-full bg-slate-800 text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <ul className="list-disc list-outside pl-5 text-xs text-slate-400 space-y-1">
          {project.challenges.map((c, idx) => (
            <li key={idx}>{c}</li>
          ))}
        </ul>
      </div>

      <div className="flex gap-3 mt-4 text-xs">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="px-3 py-1 rounded-full border border-slate-700 hover:border-accent/70 hover:text-accent transition-colors"
          >
            GitHub
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="px-3 py-1 rounded-full bg-accent/90 text-slate-900 font-medium hover:bg-accent transition-colors"
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;

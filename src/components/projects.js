import { projects } from "../data/portfolio";
import useReveal from "../hooks/useReveal";

const ProjectCard = ({ project, index }) => {
  const { ref, visible } = useReveal();

  return (
    <article
      ref={ref}
      className={`group project-card relative overflow-hidden rounded-2xl border border-ink-900/8 bg-white p-7 shadow-soft transition duration-500 hover:-translate-y-2 hover:shadow-lift ${
        visible ? "reveal-visible" : "reveal"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 transition duration-500 group-hover:opacity-100`}
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tide-600">
              {project.company}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-ink-900 transition group-hover:text-ink-950">
              {project.title}
            </h3>
          </div>
          <span className="font-display text-4xl font-extrabold text-ink-900/8 transition group-hover:text-tide-500/30">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink-700 md:text-base">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-mist-100 px-2.5 py-1 text-xs font-semibold text-ink-700"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-ink-900/10 bg-mist-50 px-3.5 py-2 text-sm font-semibold text-ink-800 transition hover:border-tide-500/40 hover:bg-tide-500 hover:text-white"
              >
                {link.label}
                <svg
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M4 12L12 4M12 4H6.5M12 4V9.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

const Projects = () => (
  <section id="projects" className="relative overflow-hidden bg-mist-50 py-24 md:py-32">
    <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-tide-400/10 blur-3xl" />
    <div className="relative mx-auto max-w-6xl px-5 md:px-8">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-tide-600">
        Projects
      </p>
      <h2 className="max-w-2xl font-display text-4xl font-bold tracking-tight text-ink-900 md:text-5xl">
        Selected work across web platforms and mobile apps
      </h2>
      <p className="mt-4 max-w-2xl text-ink-700">
        Production products spanning social engagement, admin portals, consulting marketplaces, fintech wallets, and real-time games.
      </p>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default Projects;

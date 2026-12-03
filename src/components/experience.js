import { experiences } from "../data/portfolio";
import useReveal from "../hooks/useReveal";

const ExperienceItem = ({ job, index }) => {
  const { ref, visible } = useReveal();

  return (
    <article
      ref={ref}
      className={`relative border-l-2 border-tide-500/40 pl-8 ${
        visible ? "reveal-visible" : "reveal"
      }`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-tide-600 bg-mist-50" />
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-bold text-ink-900">{job.company}</h3>
        <p className="text-sm font-semibold text-tide-700">{job.period}</p>
      </div>
      <p className="mt-1 text-base font-semibold text-ink-700">{job.role}</p>
      <p className="mt-1 text-sm text-ink-600">{job.location}</p>
      <ul className="mt-4 space-y-2">
        {job.points.map((point) => (
          <li key={point} className="text-ink-700 leading-relaxed">
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
};

const Experience = () => (
  <section id="experience" className="bg-mist-100 py-24 md:py-32">
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-tide-600">
        Experience
      </p>
      <h2 className="max-w-2xl font-display text-4xl font-bold tracking-tight text-ink-900 md:text-5xl">
        Professional journey across product-focused teams
      </h2>
      <p className="mt-4 max-w-2xl text-ink-700">
        From enterprise platforms to consumer mobile apps — end-to-end front-end ownership with a focus on architecture, performance, and craft.
      </p>

      <div className="mt-14 space-y-12">
        {experiences.map((job, index) => (
          <ExperienceItem key={job.company} job={job} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default Experience;

import { skillGroups } from "../data/portfolio";
import useReveal from "../hooks/useReveal";

const SkillGroup = ({ group, index }) => {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`${visible ? "reveal-visible" : "reveal"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <h3 className="font-display text-xl font-bold text-ink-900">{group.title}</h3>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {group.items.map((item) => (
          <span
            key={item}
            className="skill-chip rounded-md border border-ink-900/10 bg-white px-3.5 py-2 text-sm font-semibold text-ink-800 shadow-sm transition hover:-translate-y-0.5 hover:border-tide-500/40 hover:text-tide-700"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

const TechnicalSkills = () => (
  <section id="skills" className="bg-mist-100 py-24 md:py-32">
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-tide-600">
        Skills
      </p>
      <h2 className="max-w-2xl font-display text-4xl font-bold tracking-tight text-ink-900 md:text-5xl">
        Technical toolkit for modern product delivery
      </h2>
      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {skillGroups.map((group, index) => (
          <SkillGroup key={group.title} group={group} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default TechnicalSkills;

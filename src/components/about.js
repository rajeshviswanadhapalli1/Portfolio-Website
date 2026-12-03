import professionalImage from "../assets/images/aboutus.jpeg";
import { education, profile } from "../data/portfolio";
import useReveal from "../hooks/useReveal";

const About = () => {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="relative overflow-hidden bg-mist-50 py-24 md:py-32">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-tide-400/15 blur-3xl" />
      <div
        ref={ref}
        className={`mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8 ${
          visible ? "reveal-visible" : "reveal"
        }`}
      >
        <div className="order-2 md:order-1">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-tide-600">
            About
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-ink-900 md:text-5xl">
            Turning complex product ideas into polished digital experiences
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-700 md:text-lg">
            {profile.summary}
          </p>
          <ul className="mt-8 space-y-3">
            {profile.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-ink-800">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-tide-500" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm font-medium text-ink-600">
            {education.degree} · {education.school} · {education.year}
          </p>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-3 -z-10 rotate-1 rounded-[1.5rem] bg-gradient-to-br from-tide-500/30 via-mist-100 to-ember-500/20" />
            <div className="overflow-hidden rounded-[1.25rem] bg-[#dceef7] shadow-lift">
              <img
                src={professionalImage}
                alt={profile.name}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

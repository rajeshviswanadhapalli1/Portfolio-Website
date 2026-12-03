import homebg from "../assets/images/homebg2.jpg";
import { profile } from "../data/portfolio";

const Home = () => (
  <section id="home" className="relative min-h-screen overflow-hidden">
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${homebg})` }}
      aria-hidden="true"
    />
    <div className="absolute inset-0 bg-gradient-to-br from-ink-950/92 via-ink-900/88 to-tide-700/55" />
    <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_20%_20%,rgba(62,207,207,0.25),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(227,106,63,0.18),transparent_30%)]" />

    <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 pb-20 pt-28 md:px-8">
      <h1 className="animate-fadeUp font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-white opacity-0 [animation-delay:120ms] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
        {profile.name}
      </h1>

      <p className="mt-5 max-w-xl animate-fadeUp text-lg leading-relaxed text-mist-100/90 opacity-0 [animation-delay:280ms] md:text-xl">
        Senior Front-End Developer crafting high-performance web and mobile products with{" "}
        {profile.focus}.
      </p>

      <div className="mt-10 flex animate-fadeUp flex-wrap gap-4 opacity-0 [animation-delay:420ms]">
        <a
          href="#projects"
          className="rounded-md bg-ember-500 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-ember-600"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="rounded-md border border-white/30 bg-white/5 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
        >
          Contact Me
        </a>
      </div>
    </div>
  </section>
);

export default Home;

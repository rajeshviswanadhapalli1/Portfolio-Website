import { useEffect, useState } from "react";
import { profile } from "../data/portfolio";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-ink-900/10 bg-mist-50/90 shadow-soft backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a
          href="#home"
          className={`font-display text-lg font-extrabold tracking-tight md:text-xl ${
            scrolled ? "text-ink-900" : "text-white"
          }`}
        >
          {profile.name.split(" ")[0]}
          <span className={scrolled ? "text-tide-600" : "text-tide-400"}>.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-semibold transition hover:text-tide-500 ${
                  scrolled ? "text-ink-700" : "text-white/85"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
                scrolled
                  ? "bg-ink-900 text-white hover:bg-ink-800"
                  : "bg-white text-ink-900 hover:bg-mist-100"
              }`}
            >
              Hire Me
            </a>
          </li>
        </ul>

        <button
          type="button"
          aria-label="Toggle menu"
          className={`inline-flex h-10 w-10 items-center justify-center rounded-md border md:hidden ${
            scrolled
              ? "border-ink-900/10 text-ink-900"
              : "border-white/30 text-white"
          }`}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-5 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink-900/10 bg-mist-50 px-5 py-4 md:hidden">
          <ul className="space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-1 text-base font-semibold text-ink-800"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;

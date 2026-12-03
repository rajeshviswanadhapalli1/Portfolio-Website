import emailjs from "emailjs-com";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { profile } from "../data/portfolio";
import useReveal from "../hooks/useReveal";

const Contact = () => {
  const { ref, visible } = useReveal();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);

    emailjs
      .send(
        "service_y8cei9w",
        "template_3qbbql7",
        formData,
        "gKMY46M19j2JuIg3x"
      )
      .then(() => {
        toast.success("Email sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch(() => {
        toast.error("Failed to send email. Please try again.");
      })
      .finally(() => setSending(false));
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-900 py-24 text-white md:py-32">
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-tide-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-10 h-64 w-64 rounded-full bg-ember-500/20 blur-3xl" />
      <ToastContainer position="top-right" autoClose={3000} />

      <div
        ref={ref}
        className={`relative mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1.05fr_1fr] md:px-8 ${
          visible ? "reveal-visible" : "reveal"
        }`}
      >
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-tide-400">
            Contact
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            Let’s build something impactful together
          </h2>
          <p className="mt-4 max-w-md text-mist-100/80">
            Open to full-time roles, contract engagements, and product collaborations focused on React, Next.js, and React Native.
          </p>

          <div className="mt-10 space-y-4 text-sm md:text-base">
            <a
              href={`mailto:${profile.email}`}
              className="block font-semibold text-white transition hover:text-tide-400"
            >
              {profile.email}
            </a>
            <a
              href={profile.phoneHref}
              className="block font-semibold text-white transition hover:text-tide-400"
            >
              {profile.phone}
            </a>
            <p className="text-mist-100/70">{profile.location}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            required
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-md border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-white/40 focus:border-tide-400"
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-md border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-white/40 focus:border-tide-400"
          />
          <textarea
            name="message"
            required
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="h-36 w-full resize-none rounded-md border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-white/40 focus:border-tide-400"
          />
          <button
            type="submit"
            disabled={sending}
            className="w-full rounded-md bg-ember-500 px-4 py-3 font-bold text-white transition hover:bg-ember-600 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {sending ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;

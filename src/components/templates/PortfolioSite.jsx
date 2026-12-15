import { useState } from "react";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  Briefcase,
  Folder,
  GraduationCap,
} from "lucide-react";
import { splitTech, getLinks } from "../../utils/helpers";
import Avatar from "./Avatar";
import Reveal from "./Reveal";
import Typewriter from "./Typewriter";

const goTo = (id) =>
  document
    .getElementById(`pf-${id}`)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

function Section({ id, eyebrow, title, theme, alt, children }) {
  return (
    <section
      id={`pf-${id}`}
      className={`scroll-mt-20 px-6 py-20 @3xl:px-10 ${alt ? theme.sectionAlt : ""}`}
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p
            className={`text-sm font-semibold uppercase tracking-[0.2em] ${theme.accent}`}
          >
            {eyebrow}
          </p>
          <h2
            className={`mt-2 text-3xl font-bold tracking-tight @3xl:text-4xl ${theme.heading} ${theme.headingFont}`}
          >
            {title}
          </h2>
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function ContactForm({ email, theme }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    const subject = encodeURIComponent(
      `Portfolio inquiry from ${name || "a visitor"}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(message)}`;
  };

  const inputClass = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${theme.input}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        className={inputClass}
      />
      <textarea
        rows={5}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Your message"
        className={inputClass}
      />
      <button
        type="submit"
        disabled={!email}
        className={`rounded-xl px-6 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${theme.accentBg}`}
      >
        Send message
      </button>
      {!email && (
        <p className={`text-xs ${theme.subtle}`}>
          Add an email in the builder to enable this form.
        </p>
      )}
    </form>
  );
}

export default function PortfolioSite({ data, theme, embedded = false }) {
  const { personal, about, skills, projects, social } = data;
  const education = data.education || [];
  const experience = data.experience || [];
  const links = getLinks(social);
  const [menuOpen, setMenuOpen] = useState(false);

  const roles = (personal.title || "Your Title")
    .split(",")
    .map((r) => r.trim())
    .filter(Boolean);

  const split = theme.heroLayout === "split";

  const sections = [
    { id: "about", label: "About", show: true },
    { id: "skills", label: "Skills", show: skills.length > 0 },
    { id: "experience", label: "Experience", show: experience.length > 0 },
    { id: "projects", label: "Projects", show: projects.length > 0 },
    { id: "education", label: "Education", show: education.length > 0 },
    { id: "contact", label: "Contact", show: true },
  ].filter((s) => s.show);

  const isAlt = (id) => sections.findIndex((s) => s.id === id) % 2 === 1;

  const stats = [
    { label: "Projects", value: projects.length },
    { label: "Skills", value: skills.length },
    { label: "Experience", value: experience.length },
    { label: "Education", value: education.length },
  ].filter((s) => s.value > 0);

 const avatarEl = (
  <Avatar
    name={personal.name}
    photo={personal.photo}
    posX={personal.photoX ?? 50}
    posY={personal.photoY ?? 50}
    zoom={personal.photoZoom ?? 1}
    className={`shrink-0 rounded-full ${theme.avatar} ${
      split
        ? 'h-44 w-44 text-5xl @3xl:h-60 @3xl:w-60 animate-float'
        : 'h-32 w-32 text-4xl'
    }`}
  />
)

  const handleNav = (id) => {
    setMenuOpen(false);
    goTo(id);
  };

  return (
    <div
      className={`@container overflow-clip rounded-2xl shadow-xl ring-1 ring-black/10 ${theme.root}`}
    >
      {/* Navbar */}
      <nav
        className={`z-40 border-b backdrop-blur ${theme.nav} ${embedded ? "" : "sticky top-16"}`}
      >
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 @3xl:px-10">
          <button
            type="button"
            onClick={() => handleNav("home")}
            className={`text-lg font-bold ${theme.heading} ${theme.headingFont}`}
          >
            {(personal.name || "Portfolio").split(" ")[0]}
            <span className={theme.accent}>.</span>
          </button>

          <div className="hidden items-center gap-1 @3xl:flex">
            {sections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleNav(s.id)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${theme.navLink}`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className={`rounded-lg p-2 @3xl:hidden ${theme.navLink}`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div
            className={`flex flex-col gap-1 border-t px-6 py-3 @3xl:hidden ${theme.line}`}
          >
            {sections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleNav(s.id)}
                className={`rounded-lg px-3 py-2 text-left text-sm font-medium ${theme.navLink}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <header
        id="pf-home"
        className={`relative scroll-mt-20 overflow-hidden ${theme.heroBg}`}
      >
        <div
          className={`pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full blur-3xl animate-float ${theme.blobA}`}
        />
        <div
          className={`pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full blur-3xl animate-float [animation-delay:-4s] ${theme.blobB}`}
        />

        <div
          className={`relative mx-auto flex max-w-5xl gap-10 px-6 py-20 @3xl:px-10 @3xl:py-28 ${
            split
              ? "flex-col-reverse items-center @3xl:flex-row @3xl:justify-between"
              : "flex-col items-center text-center"
          }`}
        >
          {!split && avatarEl}

          <Reveal className={split ? "text-center @3xl:text-left" : ""}>
            <p
              className={`text-sm font-semibold uppercase tracking-[0.2em] ${theme.accent}`}
            >
              Hello, I&apos;m
            </p>
            <h1
              className={`mt-3 text-4xl font-extrabold tracking-tight @3xl:text-6xl ${theme.headingFont} ${theme.gradientText}`}
            >
              {personal.name || "Your Name"}
            </h1>
            <p
              className={`mt-4 min-h-[2rem] text-xl font-medium @3xl:text-2xl ${theme.heading}`}
            >
              <Typewriter words={roles} className={theme.accent} />
            </p>
            <p
              className={`mt-4 max-w-xl leading-relaxed ${theme.muted} ${split ? "" : "mx-auto"}`}
            >
              {about
                ? about.length > 180
                  ? `${about.slice(0, 180).trim()}...`
                  : about
                : "Add a short summary about yourself to introduce your work here."}
            </p>

            <div
              className={`mt-8 flex flex-wrap gap-3 ${
                split ? "justify-center @3xl:justify-start" : "justify-center"
              }`}
            >
              {projects.length > 0 && (
                <button
                  type="button"
                  onClick={() => goTo("projects")}
                  className={`rounded-xl px-6 py-3 text-sm font-semibold transition ${theme.accentBg}`}
                >
                  View my work
                </button>
              )}
              <button
                type="button"
                onClick={() => goTo("contact")}
                className={`rounded-xl px-6 py-3 text-sm font-semibold transition ${theme.outlineBtn}`}
              >
                Contact me
              </button>
            </div>

            {links.length > 0 && (
              <div
                className={`mt-6 flex flex-wrap gap-4 ${
                  split ? "justify-center @3xl:justify-start" : "justify-center"
                }`}
              >
                {links.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1 text-sm font-medium capitalize transition ${theme.subtle} hover:${theme.accent}`}
                  >
                    {name} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            )}
          </Reveal>

          {split && avatarEl}
        </div>
      </header>

      {/* About */}
      <Section
        id="about"
        eyebrow="About me"
        title="Who I am"
        theme={theme}
        alt={isAlt("about")}
      >
        <div className="grid gap-10 @3xl:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <p className={`whitespace-pre-line leading-relaxed ${theme.muted}`}>
              {about ||
                "Write a short professional summary in the builder to introduce yourself here."}
            </p>
            {(personal.email || personal.location) && (
              <div className={`mt-6 space-y-2 text-sm ${theme.subtle}`}>
                {personal.email && (
                  <p className="flex items-center gap-2">
                    <Mail size={15} /> {personal.email}
                  </p>
                )}
                {personal.location && (
                  <p className="flex items-center gap-2">
                    <MapPin size={15} /> {personal.location}
                  </p>
                )}
              </div>
            )}
          </Reveal>

          {stats.length > 0 && (
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 100}>
                  <div className={`rounded-2xl p-5 text-center ${theme.stat}`}>
                    <p className={`text-3xl font-extrabold ${theme.accent}`}>
                      {s.value}
                    </p>
                    <p
                      className={`mt-1 text-xs font-medium uppercase tracking-wide ${theme.subtle}`}
                    >
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Section>

      {/* Skills */}
      {skills.length > 0 && (
        <Section
          id="skills"
          eyebrow="What I use"
          title="Skills & Technologies"
          theme={theme}
          alt={isAlt("skills")}
        >
          <div className="flex flex-wrap gap-3">
            {skills.map((s, i) => (
              <Reveal key={s} delay={Math.min(i, 12) * 60}>
                <span
                  className={`inline-block rounded-xl px-4 py-2 text-sm font-medium ${theme.chip}`}
                >
                  {s}
                </span>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <Section
          id="experience"
          eyebrow="Career"
          title="Experience"
          theme={theme}
          alt={isAlt("experience")}
        >
          <ol className={`ml-2 space-y-10 border-l ${theme.line}`}>
            {experience.map((e, i) => (
              <Reveal key={e.id} delay={i * 100}>
                <li className="relative ml-8">
                  <span
                    className={`absolute -left-[41px] top-1.5 h-3 w-3 rounded-full ${theme.dot}`}
                  />
                  <p
                    className={`text-xs font-semibold uppercase tracking-wide ${theme.accent}`}
                  >
                    {e.period || "Period"}
                  </p>
                  <h3
                    className={`mt-1 text-lg font-semibold ${theme.heading} ${theme.headingFont}`}
                  >
                    {e.role || "Role"}
                  </h3>
                  <p
                    className={`flex items-center gap-1.5 text-sm ${theme.subtle}`}
                  >
                    <Briefcase size={14} /> {e.company || "Company"}
                  </p>
                  {e.description && (
                    <p
                      className={`mt-3 whitespace-pre-line text-sm leading-relaxed ${theme.muted}`}
                    >
                      {e.description}
                    </p>
                  )}
                </li>
              </Reveal>
            ))}
          </ol>
        </Section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <Section
          id="projects"
          eyebrow="Portfolio"
          title="Featured Projects"
          theme={theme}
          alt={isAlt("projects")}
        >
          <div className="grid gap-6 @xl:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={(i % 2) * 120} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-2xl p-6 transition duration-300 hover:-translate-y-1 ${theme.card}`}
                >
                  {p.image && (
                    <div className="-mx-6 -mt-6 mb-5 overflow-hidden rounded-t-2xl">
                      <img
                        src={p.image}
                        alt={p.title || "Project screenshot"}
                        className="h-48 w-full object-cover object-top transition duration-500 hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <Folder size={26} className={theme.accent} />
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open project"
                        className={`transition ${theme.subtle} hover:${theme.accent}`}
                      >
                        <ArrowUpRight size={20} />
                      </a>
                    )}
                  </div>
                  <h3
                    className={`mt-4 text-lg font-semibold ${theme.heading} ${theme.headingFont}`}
                  >
                    {p.title || "Untitled Project"}
                  </h3>
                  {p.description && (
                    <p
                      className={`mt-2 flex-1 whitespace-pre-line text-sm leading-relaxed ${theme.muted}`}
                    >
                      {p.description}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {splitTech(p.tech).map((t, idx) => (
                      <span
                        key={t + idx}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium ${theme.tag}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <Section
          id="education"
          eyebrow="Learning"
          title="Education"
          theme={theme}
          alt={isAlt("education")}
        >
          <div className="grid gap-6 @xl:grid-cols-2">
            {education.map((e, i) => (
              <Reveal key={e.id} delay={(i % 2) * 120}>
                <div
                  className={`flex gap-4 rounded-2xl p-6 transition duration-300 hover:-translate-y-1 ${theme.card}`}
                >
                  <GraduationCap
                    size={28}
                    className={`shrink-0 ${theme.accent}`}
                  />
                  <div>
                    <h3
                      className={`font-semibold ${theme.heading} ${theme.headingFont}`}
                    >
                      {e.degree || "Degree"}
                    </h3>
                    <p className={`mt-1 text-sm ${theme.muted}`}>{e.school}</p>
                    {e.year && (
                      <p className={`mt-1 text-xs ${theme.subtle}`}>{e.year}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Contact */}
      <Section
        id="contact"
        eyebrow="Get in touch"
        title="Let's work together"
        theme={theme}
        alt={isAlt("contact")}
      >
        <div className="grid gap-10 @3xl:grid-cols-2">
          <Reveal>
            <p className={`leading-relaxed ${theme.muted}`}>
              Have a project in mind or want to collaborate? Send me a message
              and I will get back to you as soon as possible.
            </p>
            <div className={`mt-6 space-y-3 text-sm ${theme.muted}`}>
              {personal.email && (
                <p className="flex items-center gap-2">
                  <Mail size={16} className={theme.accent} /> {personal.email}
                </p>
              )}
              {personal.location && (
                <p className="flex items-center gap-2">
                  <MapPin size={16} className={theme.accent} />{" "}
                  {personal.location}
                </p>
              )}
            </div>
          </Reveal>
          <Reveal delay={150}>
            <ContactForm email={personal.email} theme={theme} />
          </Reveal>
        </div>
      </Section>

      {/* Footer */}
      <footer className={`px-6 py-10 @3xl:px-10 ${theme.footer}`}>
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 @3xl:flex-row">
          <div className="text-center @3xl:text-left">
            <p className={`font-semibold ${theme.footerHeading}`}>
              {personal.name || "Your Name"}
            </p>
            <p className="mt-1 text-xs">
              © {new Date().getFullYear()} All rights reserved. Built with
              PortfolioForge.
            </p>
          </div>

          <div className="flex items-center gap-5 text-sm">
            {links.map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noreferrer"
                className={`capitalize transition ${theme.footerLink}`}
              >
                {name}
              </a>
            ))}
            <button
              type="button"
              onClick={() => goTo("home")}
              className={`inline-flex items-center gap-1 transition ${theme.footerLink}`}
            >
              Top <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

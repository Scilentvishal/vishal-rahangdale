import { ThemeToggle } from "@/components/theme-toggle";
import { experience, expertise, projects, skills } from "./profile";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell flex min-h-16 items-center justify-between gap-4">
          <a className="wordmark" href="#profile" aria-label="Vishal Rahangdale, profile">VR<span>.</span></a>
          <nav aria-label="Portfolio" className="hidden items-center gap-7 sm:flex">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="main" className="shell">
        <section id="profile" aria-labelledby="profile-name" className="hero">
          <div className="profile-card">
            <div className="profile-copy">
              <p className="eyebrow">Wardha, India</p>
              <h1 id="profile-name">Vishal<br className="hidden md:block" /> Rahangdale</h1>
              <p className="role">Full-Stack Software Engineer <span>·</span> AI &amp; LLM Systems</p>
              <p className="intro">I build B2B SaaS platforms, REST APIs, and production AI systems. My experience spans over 3.5 years across product development and independent work.</p>
              <ul aria-label="Core technical skills" className="flex flex-wrap gap-2">
                {skills.map((skill) => <li className="skill" key={skill}>{skill}</li>)}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a className="primary-action" href="#projects">Explore projects <span aria-hidden="true">↘</span></a>
                <a className="text-link" href="#experience">View experience</a>
              </div>
            </div>
            <div className="art" aria-hidden="true">
              <div className="orbit orbit-outer" />
              <div className="orbit orbit-inner" />
              <div className="monogram">VR<span>.</span></div>
            </div>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-title" className="chapter">
          <h2 id="experience-title">Experience</h2>
          <div className="timeline">
            {experience.map((job) => (
              <article key={job.company} className="job">
                <p className="eyebrow">{job.period}</p>
                <h3>{job.role}</h3>
                <p className="company">{job.company}</p>
                <p>{job.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="expertise" aria-labelledby="expertise-title" className="chapter">
          <h2 id="expertise-title">Technical expertise</h2>
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map(([name, description]) => (
              <div className="panel" key={name}>
                <dt>{name}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="projects" aria-labelledby="projects-title" className="chapter">
          <h2 id="projects-title">Selected projects</h2>
          <div className="grid gap-3">
            {projects.map((project) => (
              <details className="panel project" key={project.name}>
                <summary>{project.name}</summary>
                <div className="project-body">
                  <p className="eyebrow">{project.stack}</p>
                  <p>{project.description}</p>
                  {project.link && <a className="text-link" href={project.link}>Visit marketplace <span aria-hidden="true">↗</span></a>}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section id="education" aria-labelledby="education-title" className="chapter">
          <h2 id="education-title">Education</h2>
          <div className="panel">
            <h3>Bachelor of Pharmacy</h3>
            <p>Datta Meghe College of Pharmacy · 2019–2023</p>
          </div>
        </section>
      </main>
      <footer id="contact" className="shell chapter">
        <h2>Contact</h2>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <a className="text-link" href="mailto:vishalrahangdale14@gmail.com">Email</a>
          <a className="text-link" href="https://www.linkedin.com/in/vishal-rahangdale-990299208/">LinkedIn</a>
          <a className="text-link" href="https://github.com/Scilentvishal?tab=repositories">GitHub</a>
        </div>
      </footer>
    </>
  );
}

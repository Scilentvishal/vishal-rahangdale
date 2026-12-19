import { Journey } from "@/components/journey/journey";
import { ThemeToggle } from "@/components/theme-toggle";
import { experience, expertise, projects, skills } from "./profile";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell flex min-h-16 items-center justify-between gap-4">
          <a className="wordmark" href="#profile" aria-label="VR. – Vishal Rahangdale profile">VR<span>.</span></a>
          <ThemeToggle />
        </div>
      </header>
      <Journey />

      <main id="main" className="shell">
        <section id="profile" tabIndex={-1} aria-labelledby="profile-name" className="hero">
          <div className="profile-copy">
            <p className="eyebrow">Wardha, India</p>
            <h1 id="profile-name">Vishal<br className="hidden md:block" /> Rahangdale</h1>
            <p className="role">Full-Stack Software Engineer <span>·</span> AI &amp; LLM Systems</p>
            <p className="intro">I build B2B SaaS platforms, REST APIs, and production AI systems. My experience spans over 3.5 years across product development and independent work.</p>
            <ul aria-label="Core technical skills" className="flex flex-wrap gap-2">
              {skills.map((skill) => <li className="skill" key={skill}>{skill}</li>)}
            </ul>
            <div className="chapter-scene" aria-hidden="true" />
            <div className="hero-links flex flex-wrap items-center">
              <a className="text-link" href="#projects">Explore projects <span aria-hidden="true">↘</span></a>
              <a className="primary-action" href="#experience">Begin journey <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        <section id="experience" tabIndex={-1} aria-labelledby="experience-title" className="chapter">
          <div className="chapter-copy">
            <h2 id="experience-title">Experience</h2>
            <div className="chapter-scene" aria-hidden="true" />
            <div className="timeline">
              {experience.map((job) => (
                <article key={job.company} className="job">
                  <p className="eyebrow">{job.period}</p>
                  <h3>{job.role}</h3>
                  <p className="company">{job.company}</p>
                  <p className="desktop-job-description">{job.description}</p>
                  <details className="mobile-job-description">
                    <summary aria-label={`Role details at ${job.company}`}>Role details</summary>
                    <p>{job.description}</p>
                  </details>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="expertise" tabIndex={-1} aria-labelledby="expertise-title" className="chapter">
          <div className="chapter-copy">
            <h2 id="expertise-title">Technical expertise</h2>
            <div className="chapter-scene" aria-hidden="true" />
            <dl className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
              {expertise.map(([name, description]) => (
                <div className="panel" key={name}>
                  <dt>{name}</dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="chapter">
          <div className="chapter-copy">
            <h2 id="projects-title">Selected projects</h2>
            <div className="chapter-scene" aria-hidden="true" />
            <div className="project-list">
              {projects.map((project) => (
                <details className="panel project" key={project.name}>
                  <summary>
                    <span className="project-mark" aria-hidden="true" />
                    <span className="project-title"><span className="project-kind">{project.kind}</span>{project.name}</span>
                  </summary>
                  <div className="project-body">
                    <p className="eyebrow">{project.stack}</p>
                    <p>{project.description}</p>
                    {project.link && <a className="text-link" href={project.link}>Visit marketplace <span aria-hidden="true">↗</span></a>}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="education" tabIndex={-1} aria-labelledby="education-title" className="chapter">
          <div className="chapter-copy">
            <h2 id="education-title">Education</h2>
            <div className="chapter-scene" aria-hidden="true" />
            <div className="panel">
              <h3>Bachelor of Pharmacy</h3>
              <p>Datta Meghe College of Pharmacy · 2019–2023</p>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact" tabIndex={-1} className="shell chapter">
        <div className="chapter-copy">
          <h2>Contact</h2>
            <div className="chapter-scene" aria-hidden="true" />
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <a className="text-link" href="mailto:vishalrahangdale14@gmail.com">Email</a>
            <a className="text-link" href="https://www.linkedin.com/in/vishal-rahangdale-990299208/">LinkedIn</a>
            <a className="text-link" href="https://github.com/Scilentvishal?tab=repositories">GitHub</a>
          </div>
        </div>
        <a className="mobile-back text-link" href="#profile">Back to profile <span aria-hidden="true">↑</span></a>
      </footer>
    </>
  );
}

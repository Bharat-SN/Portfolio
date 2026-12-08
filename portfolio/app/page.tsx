import Nav from '../components/Nav';
import Reveal from '../components/Reveal';
import { profile, experience, projects, skills, education, languages } from '../data/resume';

const tints = ['mint', 'lilac', 'peach'];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <header className="wrap hero">
          <p className="eyebrow rise">{profile.role}</p>
          <h1 className="rise d1">{profile.name}</h1>
          <p className="headline rise d2">{profile.headline}</p>
          <p className="summary rise d3">{profile.summary}</p>
          <div className="actions rise d4">
            <a className="btn solid" href={`mailto:${profile.email}`}>Get in touch</a>
            <a className="btn" href="#projects">See my work</a>
          </div>
        </header>

        <section id="experience" className="wrap">
          <Reveal><h2>Experience</h2></Reveal>
          {experience.map((job) => (
            <Reveal key={job.company} className="job">
              <div>
                <h3>{job.company}</h3>
                <p className="muted">{job.title}</p>
                <p className="muted small">{job.period}</p>
              </div>
              <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </Reveal>
          ))}
        </section>

        <section id="projects" className="wrap">
          <Reveal><h2>Projects</h2></Reveal>
          <div className="grid">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={(i % 2) * 100}>
                <article className={`card ${tints[i % tints.length]}`}>
                  <span className="small">{p.tag}</span>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="skills" className="wrap">
          <Reveal><h2>Skills</h2></Reveal>
          {skills.map((s, i) => (
            <Reveal key={s.group} className="row">
              <h3>{s.group}</h3>
              <ul className="chips">
                {s.items.map((item) => <li key={item} className={tints[i % tints.length]}>{item}</li>)}
              </ul>
            </Reveal>
          ))}
        </section>

        <section id="education" className="wrap">
          <Reveal><h2>Education</h2></Reveal>
          {education.map((e) => (
            <Reveal key={e.title} className="row">
              <p className="muted">{e.year}</p>
              <div>
                <h3>{e.title}</h3>
                <p className="muted">{e.place}</p>
              </div>
            </Reveal>
          ))}
          <Reveal className="row">
            <p className="muted">Languages</p>
            <p>{languages.join(', ')}</p>
          </Reveal>
        </section>

        <section id="contact" className="wrap">
          <Reveal className="contact">
            <h2>Let’s work together</h2>
            <p>{profile.location}</p>
            <a className="btn solid" href={`mailto:${profile.email}`}>{profile.email}</a>
            <p className="socials">
              {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
              {profile.github && <a href={profile.github}>GitHub</a>}
            </p>
          </Reveal>
        </section>
      </main>
      <footer className="wrap small muted">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}

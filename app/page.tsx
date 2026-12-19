import Nav from "@/components/Nav";
import { education, experience, profile, projects, skills, stats } from "@/data/resume";

function SectionHead({ num, title, id }: { num: string; title: string; id: string }) {
  return (
    <div className="section__head" id={id}>
      <span className="section__num">{num}</span>
      <h2>{title}</h2>
      <span className="section__rule" />
    </div>
  );
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <Nav />
      <main id="top">
        {/* HERO */}
        <section className="hero container">
          <p className="eyebrow">
            <span className="dot" /> Open to Staff / Lead full stack roles
          </p>
          <h1 className="hero__title">
            {profile.name}
            <span className="hero__role">{profile.title}</span>
          </h1>
          <p className="hero__lede">
            I build enterprise SaaS, cloud security, e-learning, and AI products end to end, from the database
            schema to the last pixel, and I lead the teams that ship them.
          </p>
          <p className="hero__stack mono">{profile.stackLine}</p>
          <div className="hero__cta">
            <a className="btn" href={`mailto:${profile.email}`}>
              Get in touch
            </a>
            <a className="btn btn--ghost" href={profile.resumePath} target="_blank" rel="noopener noreferrer">
              Download résumé ↓
            </a>
            <a className="link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          </div>

          <dl className="stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <dt className="stat__value">{s.value}</dt>
                <dd className="stat__label">{s.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ABOUT */}
        <section className="section container">
          <SectionHead num="01" title="About" id="about" />
          <div className="about">
            <div className="about__text">
              <p>{profile.summary}</p>
              <p>{profile.summary2}</p>
            </div>
            <aside className="about__card">
              <div className="kv">
                <span>Based in</span>
                <strong>{profile.location}</strong>
              </div>
              <div className="kv">
                <span>Currently</span>
                <strong>Staff Software Engineer, Techwards</strong>
              </div>
              <div className="kv">
                <span>Focus</span>
                <strong>Full stack · Architecture · Team lead</strong>
              </div>
              <div className="kv">
                <span>Languages</span>
                <strong>English, Urdu</strong>
              </div>
            </aside>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section container">
          <SectionHead num="02" title="Experience" id="experience" />
          <p className="section__intro">
            Staff Software Engineer at Techwards since Apr 2022 (Senior from Jun 2020), delivering full stack products
            for global clients. Before that, six years on Symantec&apos;s CloudSOC CASB.
          </p>
          <ol className="timeline">
            {experience.map((r) => (
              <li key={r.company + r.period} className="role">
                <div className="role__meta">
                  <span className="mono role__period">{r.period}</span>
                </div>
                <div className="role__body">
                  <h3>{r.title}</h3>
                  <p className="role__company">{r.company}</p>
                  <ul className="role__points">
                    {r.points.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                  {r.stack && (
                    <ul className="chips">
                      {r.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* PROJECTS */}
        <section className="section container">
          <SectionHead num="03" title="Selected Projects" id="projects" />
          <div className="grid">
            {projects.map((p) => (
              <article key={p.name} className="card">
                <div className="card__top">
                  <span className="mono card__tag">{p.tag}</span>
                  {p.period && <span className="mono card__period">{p.period}</span>}
                </div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <ul className="chips chips--small">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section className="section container">
          <SectionHead num="04" title="Skills" id="skills" />
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group} className="skills__row">
                <h3 className="mono">{g.group}</h3>
                <ul className="chips">
                  {g.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section container">
          <SectionHead num="05" title="Education" id="education" />
          <div className="edu">
            {education.map((e) => (
              <div key={e.degree} className="edu__item">
                <span className="mono edu__period">{e.period}</span>
                <h3>{e.degree}</h3>
                <p>{e.school}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section container contact" id="contact">
          <p className="eyebrow">06 · Contact</p>
          <h2 className="contact__title">
            Let&apos;s build something <em>solid.</em>
          </h2>
          <p className="contact__lede">
            Hiring for a staff or lead full stack role, or need someone to take a product from idea to production? My
            inbox is open.
          </p>
          <a className="contact__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="contact__links">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={profile.resumePath} target="_blank" rel="noopener noreferrer">
              Résumé (PDF) ↗
            </a>
            {profile.showPhone && <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>}
          </div>
        </section>
      </main>

      <footer className="footer container">
        <span>
          © {year} {profile.name}
        </span>
        <span className="mono">{profile.location}</span>
      </footer>
    </>
  );
}

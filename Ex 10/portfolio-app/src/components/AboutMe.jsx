import { useEffect, useState } from 'react';

// PROPS: profile, education, strengths, hobbies, achievements, roles all
// arrive as props from App — no internal data fetching of resume content here.
function AboutMe({ profile, education, strengths, hobbies, achievements, roles }) {
  // useState + useEffect: a small "reveal" animation state set true shortly
  // after mount, purely a client-side effect (not data fetching).
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(timer); // cleanup on unmount
  }, []);

  return (
    <section id="about" className={`section about-section ${visible ? 'is-visible' : ''}`}>
      <p className="section-index">§ 01</p>
      <h2 className="section-title">About</h2>

      <div className="about-grid">
        <div className="about-copy">
          <p className="about-tagline">{profile.tagline}</p>

          <ul className="contact-list">
            <li>{profile.location}</li>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>{profile.phone}</li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
          </ul>

          <div className="chip-row">
            {strengths.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="about-side">
          <h3>Education</h3>
          <ol className="edu-timeline">
            {education.map((e) => (
              <li key={e.id}>
                <p className="edu-degree">{e.degree}</p>
                <p className="edu-meta">
                  {e.school} · {e.period}
                </p>
                <p className="edu-detail">{e.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="about-grid two-col">
        <div>
          <h3>Achievements</h3>
          <ul className="plain-list">
            {achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <h3>Roles &amp; Responsibilities</h3>
          <ul className="plain-list">
            {roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Hobbies &amp; Interests</h3>
          <ul className="plain-list">
            {hobbies.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;

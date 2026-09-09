import { useMemo } from 'react';

function Skills({ skills, certificates }) {
  // useMemo: build a combined, sorted list of every technical skill once,
  // rather than re-sorting on every render.
  const allTechnical = useMemo(
    () => [...skills.languages, ...skills.database].sort((a, b) => a.localeCompare(b)),
    [skills]
  );

  return (
    <section id="skills" className="section">
      <p className="section-index">§ 03</p>
      <h2 className="section-title">Skills</h2>

      <div className="about-grid">
        <div>
          <h3>Technical</h3>
          <div className="chip-row">
            {allTechnical.map((s) => (
              <span className="chip mono" key={s}>
                {s}
              </span>
            ))}
          </div>

          <h3 style={{ marginTop: '1.5rem' }}>Soft Skills</h3>
          <div className="chip-row">
            {skills.soft.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3>Certificates</h3>
          <ul className="plain-list">
            {certificates.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;

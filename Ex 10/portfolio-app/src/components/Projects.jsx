import { useMemo, useState } from 'react';

function Projects({ projects }) {
  const [filterTech, setFilterTech] = useState('All');

  // Derive the unique list of technologies once per `projects` change.
  const techOptions = useMemo(() => {
    const set = new Set(['All']);
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [projects]);

  // useMemo: expensive-ish filtering only recomputed when projects or the
  // selected filter changes, not on every unrelated re-render.
  const visibleProjects = useMemo(() => {
    if (filterTech === 'All') return projects;
    return projects.filter((p) => p.tech.includes(filterTech));
  }, [projects, filterTech]);

  return (
    <section id="projects" className="section">
      <p className="section-index">§ 02</p>
      <h2 className="section-title">Projects</h2>

      <div className="filter-row" role="group" aria-label="Filter projects by technology">
        {techOptions.map((t) => (
          <button
            key={t}
            type="button"
            className={`filter-pill ${filterTech === t ? 'is-active' : ''}`}
            onClick={() => setFilterTech(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {visibleProjects.map((p) => (
          <article className="project-card" key={p.id}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="chip-row">
              {p.tech.map((t) => (
                <span className="chip mono" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
        {visibleProjects.length === 0 && <p className="empty-state">No projects use that technology yet.</p>}
      </div>
    </section>
  );
}

export default Projects;

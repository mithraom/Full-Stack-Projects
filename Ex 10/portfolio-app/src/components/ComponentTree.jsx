// Visual, in-app representation of the component tree, using the same
// node/edge visual language as the graph nav — since this is a DSA-minded
// portfolio. For the LIVE, inspectable tree (with real props/state/hooks),
// open React DevTools → Components tab, as noted below.

const NODES = [
  { id: 'root', label: 'ReduxProvider > ThemeProvider > App', x: 400, y: 40 },
  { id: 'header', label: 'Header', x: 90, y: 150 },
  { id: 'about', label: 'MountTracker > AboutMe', x: 260, y: 150 },
  { id: 'projects', label: 'MountTracker > Projects', x: 440, y: 150 },
  { id: 'skills', label: 'MountTracker > Skills', x: 620, y: 150 },
  { id: 'contact', label: 'MountTracker > Contact', x: 750, y: 150 },
  { id: 'footer', label: 'Footer', x: 400, y: 260 },
];

const EDGES = [
  ['root', 'header'],
  ['root', 'about'],
  ['root', 'projects'],
  ['root', 'skills'],
  ['root', 'contact'],
  ['root', 'footer'],
];

function ComponentTree() {
  const nodeById = Object.fromEntries(NODES.map((n) => [n.id, n]));

  return (
    <section id="tree" className="section">
      <p className="section-index">§ 05</p>
      <h2 className="section-title">Component Tree</h2>
      <p className="section-sub">
        Static diagram of how components nest below. For the live, inspectable tree — real props, state and
        hooks per node — open your browser&rsquo;s <strong>React DevTools</strong> → <strong>Components</strong>{' '}
        tab while this app is running.
      </p>

      <svg viewBox="0 0 840 300" className="tree-svg" role="img" aria-label="Component tree diagram">
        {EDGES.map(([from, to]) => {
          const a = nodeById[from];
          const b = nodeById[to];
          return (
            <line
              key={`${from}-${to}`}
              x1={a.x}
              y1={a.y + 14}
              x2={b.x}
              y2={b.y - 14}
              className="tree-edge"
            />
          );
        })}
        {NODES.map((n) => (
          <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
            <circle r="6" className="tree-dot" />
            <text x="0" y="-14" textAnchor="middle" className="tree-label">
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </section>
  );
}

export default ComponentTree;

import { useSelector } from 'react-redux';

// Reads the timings collected in Redux (populated by each MountTracker's
// componentDidMount / componentDidUpdate lifecycle methods) and displays
// them as a live table — the "upload/render time" tracking for the exercise.
function PerformanceDashboard() {
  const timings = useSelector((state) => state.performance.timings);
  const rows = Object.entries(timings);

  if (rows.length === 0) return null;

  return (
    <div className="perf-dashboard">
      <h3>Component render timings</h3>
      <table>
        <thead>
          <tr>
            <th>Component</th>
            <th>Mounted at</th>
            <th>Render time (ms)</th>
            <th>Updates</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, t]) => (
            <tr key={name}>
              <td className="mono">{name}</td>
              <td className="mono">{t.mountedAt}</td>
              <td className="mono">{t.renderMs}</td>
              <td className="mono">{t.updateCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PerformanceDashboard;

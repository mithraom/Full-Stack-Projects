import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Header from './components/Header';
import AboutMe from './components/AboutMe';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ComponentTree from './components/ComponentTree';
import PerformanceDashboard from './components/PerformanceDashboard';
import MountTracker from './components/MountTracker';
import { recordMount, recordUpdate } from './redux/slices/performanceSlice';
import {
  profile,
  education,
  projects,
  skills,
  certificates,
  rolesAndResponsibilities,
  achievements,
  hobbies,
  strengths,
} from './data/resumeData';

function App() {
  const dispatch = useDispatch();
  const activeSection = useSelector((state) => state.navigation.activeSection);

  // useEffect: keep the document title in sync with Redux navigation state.
  useEffect(() => {
    document.title = `${profile.name} — ${activeSection}`;
  }, [activeSection]);

  // useEffect: log once on initial App mount (mount-only effect, empty deps).
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.log('App mounted — resume data loaded for', profile.name);
  }, []);

  // Callback passed down to every MountTracker (class component). Wrapped in
  // useCallback so the stable reference doesn't trigger extra re-renders.
  const handleTiming = useCallback(
    ({ name, phase, renderMs, mountedAt }) => {
      if (phase === 'mount') {
        dispatch(recordMount({ name, renderMs, mountedAt }));
      } else {
        dispatch(recordUpdate({ name, renderMs }));
      }
    },
    [dispatch]
  );

  return (
    <div className="app-shell">
      <Header name={profile.name} />

      <main>
        <MountTracker name="AboutMe" onTiming={handleTiming}>
          <AboutMe
            profile={profile}
            education={education}
            strengths={strengths}
            hobbies={hobbies}
            achievements={achievements}
            roles={rolesAndResponsibilities}
          />
        </MountTracker>

        <MountTracker name="Projects" onTiming={handleTiming}>
          <Projects projects={projects} />
        </MountTracker>

        <MountTracker name="Skills" onTiming={handleTiming}>
          <Skills skills={skills} certificates={certificates} />
        </MountTracker>

        <MountTracker name="Contact" onTiming={handleTiming}>
          <Contact profile={profile} />
        </MountTracker>

        <ComponentTree />

        <section className="section">
          <p className="section-index">§ 06</p>
          <h2 className="section-title">Performance</h2>
          <p className="section-sub">
            Timings below are captured inside each section&rsquo;s <span className="mono">MountTracker</span>{' '}
            class component (<span className="mono">componentDidMount</span> /{' '}
            <span className="mono">componentDidUpdate</span>) and stored in Redux.
          </p>
          <PerformanceDashboard />
        </section>
      </main>

      <Footer name={profile.name} />
    </div>
  );
}

export default App;

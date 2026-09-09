import { useDispatch, useSelector } from 'react-redux';
import { setActiveSection } from '../redux/slices/navigationSlice';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
  { id: 'tree', label: 'Component Tree' },
];

// PROPS: `name` is passed down from App so Header never imports resumeData itself.
function Header({ name }) {
  // Redux: read + update the globally shared "activeSection" state.
  const activeSection = useSelector((state) => state.navigation.activeSection);
  const dispatch = useDispatch();

  // Context: theme toggle pulled via useContext (through the useTheme hook).
  const { theme, toggleTheme } = useTheme();

  const handleNavClick = (id) => {
    dispatch(setActiveSection(id));
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="site-header">
      <div className="brand">
        <span className="brand-node" aria-hidden="true" />
        <span className="brand-name">{name}</span>
      </div>

      <nav className="graph-nav" aria-label="Section navigation">
        <div className="graph-nav-line" aria-hidden="true" />
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={`graph-node ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                <span className="dot" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <button type="button" className="theme-toggle" onClick={toggleTheme}>
        {theme === 'light' ? '● dark' : '○ light'}
      </button>
    </header>
  );
}

export default Header;

# Mithra Omprakash — Portfolio (React + Redux)

A component-based personal portfolio built with React, Redux Toolkit and
Context, generated from the resume content.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build a production bundle: `npm run build` (output in `dist/`).
To preview that build: `npm run preview`.

## Project structure

```
src/
  data/resumeData.js        resume content, passed down as props
  context/ThemeContext.jsx  light/dark theme via useContext
  redux/
    store.js
    slices/navigationSlice.js   active nav section
    slices/contactSlice.js      submitted contact messages
    slices/performanceSlice.js  per-component render timings
  components/
    Header.jsx           props + Redux (nav) + Context (theme toggle)
    AboutMe.jsx           props + useState/useEffect (reveal animation)
    Projects.jsx          props + useState + useMemo (tech filter)
    Skills.jsx             props + useMemo (sorted skill list)
    Contact.jsx             useState (form) + Redux dispatch/select
    Footer.jsx              Redux select (message count)
    MountTracker.jsx       CLASS component — componentDidMount /
                             componentDidUpdate / componentWillUnmount
    ComponentTree.jsx      SVG diagram of the component hierarchy
    PerformanceDashboard.jsx  table of render timings from Redux
  App.jsx                 composes everything, useEffect (document title)
  main.jsx                Redux Provider + ThemeProvider + React root
```

## Where each requirement lives

- **Props** — `App.jsx` passes `profile`, `education`, `projects`, `skills`,
  `certificates` etc. down to every section component.
- **Hooks**
  - `useState` — `Contact.jsx` form fields, `Projects.jsx` tech filter,
    `AboutMe.jsx` reveal flag, `ThemeContext.jsx` theme value.
  - `useEffect` — `App.jsx` (document title sync, mount log),
    `AboutMe.jsx` (reveal timer with cleanup), `ThemeContext.jsx`
    (syncs theme onto `<html>`).
  - `useContext` — `context/ThemeContext.jsx` (`useTheme()` hook), consumed
    in `Header.jsx` for the theme toggle.
  - `useMemo` — `Projects.jsx` (filtered project list, tech options),
    `Skills.jsx` (sorted technical skills), `ThemeContext.jsx` (memoized
    context value).
- **Lifecycle methods** — `components/MountTracker.jsx` is a class
  component wrapping each major section, using `componentDidMount`,
  `componentDidUpdate` and `componentWillUnmount` to time renders.
- **JSX** — throughout every component.
- **Redux state management** — `redux/store.js` with three slices
  (`navigation`, `contact`, `performance`), wired up with `react-redux`'s
  `useSelector` / `useDispatch` in `Header`, `Contact`, `Footer`, `App` and
  `PerformanceDashboard`.
- **Component tree visualization** — `components/ComponentTree.jsx` renders
  an in-app SVG diagram. For the *live*, inspectable tree with real
  props/state per node, install the **React Developer Tools** browser
  extension and open its **Components** tab while the app is running.
- **Tracking component "upload" (render) time** — each `MountTracker`
  measures render duration with `performance.now()` in its lifecycle
  methods, dispatches it to the `performance` Redux slice, and
  `PerformanceDashboard.jsx` displays it live in a table on the page.

## Notes

- Content (education, projects, skills, certificates, etc.) is sourced
  directly from the resume and centralized in `src/data/resumeData.js` —
  edit that file to update the site.
- Theming (light/dark) is Context-driven and independent from the Redux
  store, to keep the two state-management approaches clearly separated for
  demonstration purposes.

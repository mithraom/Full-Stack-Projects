// Central data source for the portfolio.
// Kept separate from components so it can be passed down as PROPS
// from App.jsx — demonstrating unidirectional data flow.

export const profile = {
  name: 'Mithra Omprakash',
  tagline:
    'Dedicated Decision and Computing Sciences student with strong problem-solving and organizational skills. Responsible and detail-oriented, eager to learn, adapt, and enhance technical expertise while effectively managing tasks and contributing to any team or project.',
  location: 'Coimbatore, Tamil Nadu',
  email: 'mithraom17@gmail.com',
  phone: '9894821243',
  linkedin: 'https://www.linkedin.com/in/mithra-omprakash',
  github: 'https://github.com/mithraom',
};

export const education = [
  {
    id: 'edu-1',
    degree: 'M.Sc. Decision and Computing Sciences (5 years integrated)',
    school: 'Coimbatore Institute of Technology',
    period: '2024 – 2029',
    place: 'Coimbatore',
    detail: 'CGPA: 9.57 (till 3rd semester)',
  },
  {
    id: 'edu-2',
    degree: 'Class 12',
    school: 'Suguna International School',
    period: '2023 – 2024',
    place: 'Coimbatore',
    detail: 'Aggregate: 82%',
  },
  {
    id: 'edu-3',
    degree: 'Class 10',
    school: 'Suguna International School',
    period: '2022 – 2023',
    place: 'Coimbatore',
    detail: 'Aggregate: 91%',
  },
];

export const projects = [
  {
    id: 'proj-1',
    title: 'DSA Powered Puzzle Adventure Learning Platform',
    description:
      'Interactive web-based learning platform teaching Data Structures and Algorithms through progressive levels and step-by-step visual demonstrations — sorting, binary search, hashing, trees, graphs, and backtracking.',
    tech: ['Python', 'Flask'],
  },
  {
    id: 'proj-2',
    title: 'Smart Fest Revenue & Attendance Analytics Dashboard',
    description:
      'Data analytics dashboard monitoring and forecasting festival performance metrics, with interactive visualizations and ARIMA time-series forecasting to support data-driven event decisions.',
    tech: ['Python', 'Streamlit', 'Pandas', 'Matplotlib'],
  },
  {
    id: 'proj-3',
    title: 'Medical Prescription Tracker',
    description:
      'Digital application for organizing prescriptions and medication schedules, built with a simple, user-friendly interface for structured health record access.',
    tech: ['Python'],
  },
];

export const skills = {
  languages: ['C', 'Python', 'Java'],
  database: ['SQL Plus'],
  soft: [
    'Effective Communication',
    'Teamwork & Collaboration',
    'Adaptability',
    'Time Management',
    'Leadership',
    'Positive Attitude',
  ],
};

export const certificates = [
  'NPTEL — Python for Data Science',
  'NPTEL — Java Programming',
  'Coursera — Search Engine Optimization (SEO) with Squarespace',
  'Coursera — Increase SEO Traffic with WordPress',
  'Corizo — Business Analytics Training & Internship',
  'Great Learning — Introduction to Management',
  'Great Learning — Principles of Management',
  'Cognitive Class — Python 101 for Data Science',
];

export const rolesAndResponsibilities = [
  'Srishti Coordinator at The Literary Club',
  'PRO at Women Empowerment Club',
  'Event Management Member at Datalytics',
  'Eco Initiative Member at The Nature Club',
];

export const achievements = [
  'Secured positions in public speaking and extempore competitions.',
  'Secured Winner certificate in a Digital Marketing hackathon conducted by Techgyan at IIT Madras.',
];

export const hobbies = [
  'Reading books and listening to audiobooks',
  'Indian mythology podcasts and videos',
  'Journaling',
];

export const strengths = [
  'Organized',
  'Quick learner',
  'Detail oriented',
  'Team player',
  'Inquisitive nature',
  'Reflective thinking',
];

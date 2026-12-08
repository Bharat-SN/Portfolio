// All page content lives here. Edit this file to update the site.
export const profile = {
  name: 'Bharat Singh Negi',
  role: 'Software Developer · React.js · React Native',
  location: 'Gurugram, India',
  email: 'negibharat18jan@gmail.com',
  linkedin: '', // paste your URL to show the link
  github: '',   // paste your URL to show the link
  headline: 'I build mobile and web apps that people rely on every day.',
  summary:
    'Software developer with 4+ years of experience in React Native and React.js, across healthcare, fitness and consumer-facing products. I work closely with technical and non-technical stakeholders, from Figma to production support.',
};

export const experience = [
  {
    company: 'Emoneeds',
    title: 'Software Developer',
    period: 'March 2025 – Present',
    points: [
      'Built frontend modules for a healthcare Admin/CRM portal: patient registration, session scheduling, payments, renewal tracking and analytics.',
      'Implemented major parts of a Razorpay payment subsystem: collection, payment links, recapture, pending-service payments and receipts.',
      'Developed the Renewal Tracker with inline editing, quick date filters, follow-up history drawers and pagination.',
      'Created Recharts reporting views with KPI summaries, period comparisons and CSV export.',
      'Develop React Native patient apps for appointment management and clinical workflows.',
    ],
  },
  {
    company: 'Kellton',
    title: 'Software Engineer',
    period: 'January 2022 – February 2025',
    points: [
      'Developed the Emoneeds patient app: booking and rescheduling, reminders, prescriptions and Zoom consultations.',
      'Contributed to Fit24, a fitness activity tracking app.',
      'Built UI for Cipla BreatheFree and contributed to regional-language localisation.',
      'Converted the DivorceAngel website experience into a mobile app.',
    ],
  },
];

export const projects = [
  { name: 'Emoneeds', tag: 'Healthcare', text: 'Patient mobile app and internal organisation portal for healthcare workflows.' },
  { name: 'Fit24', tag: 'Fitness', text: 'Mobile application for tracking fitness activity.' },
  { name: 'Cipla BreatheFree', tag: 'Localisation', text: 'Mobile UI development and regional-language localisation.' },
  { name: 'DivorceAngel', tag: 'Web to mobile', text: 'A client website experience rebuilt as a mobile application.' },
];

export const skills = [
  { group: 'Frontend & Mobile', items: ['React Native', 'React.js', 'JavaScript', 'TypeScript'] },
  { group: 'State & APIs', items: ['Redux Toolkit', 'RTK Query', 'REST APIs'] },
  { group: 'UI', items: ['Figma to code', 'Ant Design', 'Reusable components', 'Responsive UI'] },
  { group: 'Tools & Practices', items: ['Git', 'Postman', 'Debugging', 'Production support', 'Cross-device compatibility'] },
];

export const education = [
  { title: 'Bachelor of Technology', place: 'Babu Banarasi Das National Institute of Information & Technology, Lucknow', year: '2018' },
  { title: 'Intermediate', place: 'St. Francis College, Lucknow', year: '2014' },
  { title: 'High School', place: 'St. Francis College, Lucknow', year: '2012' },
];

export const languages = ['English', 'Hindi'];

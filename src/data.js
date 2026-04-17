export const profile = {
  name: 'Abhishek Kumar Pandey',
  shortName: 'Abhishek',
  role: 'Tech Consultant',
  company: 'Boston Consulting Group',
  location: 'New Delhi',
  email: 'apandey8802@gmail.com',
  phone: '+91 7048944904',
  linkedin: 'https://www.linkedin.com/in/abhishek-kumar-pandey-85199a208',
  github: 'https://github.com/Apandey8802',
}

export const intro = {
  lede: 'Tech consultant building quiet, dependable software for enterprise teams.',
  body: 'I work at the seam between operations and engineering — turning manual processes into systems that run themselves, and rough internal tools into products people actually want to use. Currently at BCG.',
}

export const work = [
  {
    index: '01',
    title: 'Courier Tracker',
    client: 'BCG — Internal',
    year: '2026',
    summary:
      'Replaced a 9am spreadsheet ritual with a single Slack digest. Watches SharePoint for new courier rows, groups them by severity, and ships an actionable summary twice a day.',
    stack: ['n8n', 'SharePoint', 'Slack API'],
    role: 'Design & build',
  },
  {
    index: '02',
    title: 'Worker Offboarding',
    client: 'BCG — Internal',
    year: '2026',
    summary:
      'Automates the handoff between HR and IT. Parses the daily termination report, drafts personalised asset-return emails, and routes them for a single approval click.',
    stack: ['n8n', 'Outlook', 'Excel'],
    role: 'Design & build',
  },
  {
    index: '03',
    title: 'Hook the Phish',
    client: 'BCG — Security Awareness',
    year: '2026',
    summary:
      'A browser-based game that teaches phishing detection through repetition. Built to replace a slide deck that nobody finished.',
    stack: ['React', 'Vite', 'Motion'],
    role: 'Product & engineering',
  },
  {
    index: '04',
    title: 'GSD IT Day',
    client: 'BCG — Event Site',
    year: '2025',
    summary:
      'A small, fast marketing site for an internal conference. Shipped in a week; used as the single source of truth for the event.',
    stack: ['React', 'Vite'],
    role: 'Design & build',
    href: 'https://gsd-it-day-2025.vercel.app/',
  },
]

export const experience = [
  {
    role: 'Tech Consultant',
    company: 'Boston Consulting Group',
    period: '2025 — Present',
    note: 'Automation, internal tools, and IT operations for the APAC GSD team.',
  },
  {
    role: 'Site Support Engineer',
    company: 'Net Connect Global · Hero MotoCorp',
    period: '2024 — 2025',
    note: 'macOS fleet, inventory, and cross-platform integration.',
  },
  {
    role: 'Desktop Support Engineer',
    company: 'Microland · Tata AIG',
    period: '2023 — 2024',
    note: '150+ users. Cut recovery time ~40%, lifted network performance ~30%.',
  },
  {
    role: 'Site Support Engineer',
    company: 'Microland · Hero MotoCorp',
    period: '2022 — 2023',
    note: 'VIP support for executive leadership.',
  },
]

export const practice = [
  'React & Tailwind',
  'TypeScript & Node',
  'n8n & workflow automation',
  'Microsoft Graph, Slack, SharePoint',
  'Identity & endpoint management',
  'Design systems & component work',
]

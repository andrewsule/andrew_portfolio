import profile from './assets/opt/profile.webp'
import pharmacy from './assets/opt/pharmacy.webp'
import silverstone from './assets/opt/silverstone.webp'
import mofass from './assets/opt/mofass.webp'
import opari from './assets/opt/opari.webp'
import booking from './assets/opt/booking.webp'
import portfolio from './assets/opt/portfolio.webp'

import react from './assets/opt/react.svg'
import reactNative from './assets/opt/react-native.webp'
import javascript from './assets/opt/javascript.webp'
import tailwind from './assets/opt/tailwind.webp'
import bootstrap from './assets/opt/bootstrap.webp'
import wordpress from './assets/opt/wordpress.webp'
import mongodb from './assets/opt/mongodb.webp'
import sql from './assets/opt/sql.webp'

export const photo = profile

export const contact = {
  name: 'Andrew Yengi',
  title: 'Automation & Digitalization Developer',
  phone: '+255 673 742 473',
  phoneHref: 'tel:+255673742473',
  email: 'andrewyengi@outlook.com',
  location: 'Mikocheni, Dar es Salaam',
  linkedin:
    'https://www.linkedin.com/in/andrew-yengi-0b4a65205',
  cv: '/RESUME_ANDREW_YENGI.pdf',
}

export type Role = {
  dates: string
  role: string
  company: string
  icon: 'pharmacy' | 'code' | 'support' | 'warehouse' | 'flow'
  now?: boolean
}

/** Oldest first: the Career Path slide reads left to right. */
export const career: Role[] = [
  { dates: 'From 2022', role: 'IT Specialist', company: 'Stella Tanganyika Pharmacy', icon: 'pharmacy' },
  { dates: '2023 – 2024', role: 'Software Developer', company: 'Solitaire Infosys', icon: 'code' },
  { dates: 'Oct 2024 – Apr 2025', role: 'IT Intern', company: 'Africa Global Logistics', icon: 'support' },
  { dates: 'May – Oct 2025', role: 'Warehouse Systems Admin', company: 'EALS (EACOP)', icon: 'warehouse' },
  { dates: 'Nov 2025 – Nov 2026', role: 'Software Developer', company: 'Africa Global Logistics', icon: 'code' },
  { dates: 'Nov 2026 – Present', role: 'Automation & Digitalization Developer', company: 'Bravo Group', icon: 'flow', now: true },
]

export const powerPlatform = [
  { name: 'Power Apps', note: 'Business apps', icon: 'apps' },
  { name: 'Power Automate', note: 'Workflows & approvals', icon: 'automate' },
  { name: 'Power Pages', note: 'External websites', icon: 'pages' },
  { name: 'SharePoint', note: 'Sites, lists & documents', icon: 'sharepoint' },
] as const

export const devSkills: { name: string; logo?: string }[] = [
  { name: 'React', logo: react },
  { name: 'React Native', logo: reactNative },
  { name: 'Flutter' },
  { name: 'JavaScript', logo: javascript },
  { name: 'Tailwind CSS', logo: tailwind },
  { name: 'Bootstrap', logo: bootstrap },
  { name: 'WordPress', logo: wordpress },
  { name: 'MongoDB', logo: mongodb },
  { name: 'SQL', logo: sql },
]

export const services = [
  { icon: 'automate', title: 'Automation', text: 'Apps and flows that replace paperwork.' },
  { icon: 'globe', title: 'Web Development', text: 'Fast, responsive websites and web apps.' },
  { icon: 'mobile', title: 'Mobile Apps', text: 'iOS and Android, with React Native and Flutter.' },
  { icon: 'school', title: 'Training', text: 'Hands-on web, mobile and smart-contract classes.' },
] as const

export type Project = {
  name: string
  description: string
  image: string
  tech: string[]
}

/** Power Platform automations: each shows its flow as three steps. */
export const automations: { name: string; text: string; steps: [string, string][]; tech: string[] }[] = [
  {
    name: 'Automatic Invoice Dispatch',
    text: 'Each new invoice is picked up and emailed to the right customer with its PDF attached. No manual sending.',
    steps: [
      ['doc', 'Invoice created'],
      ['automate', 'Customer matched'],
      ['mail', 'Emailed'],
    ],
    tech: ['Power Automate', 'SharePoint', 'Outlook'],
  },
  {
    name: 'Petty Cash',
    text: 'Staff request petty cash in an app, managers approve from their phone, and the balance updates itself.',
    steps: [
      ['apps', 'Request'],
      ['check', 'Approved'],
      ['cash', 'Balance updated'],
    ],
    tech: ['Power Apps', 'Power Automate', 'SharePoint'],
  },
  {
    name: 'Statement of Accounts',
    text: 'Customer statements are generated on schedule and sent out automatically.',
    steps: [
      ['clock', 'On schedule'],
      ['doc', 'Statement built'],
      ['send', 'Sent'],
    ],
    tech: ['Power Automate', 'Excel', 'Outlook'],
  },
  {
    name: 'Demurrage Alert',
    text: 'Tracks container free days and warns the team before demurrage charges begin.',
    steps: [
      ['warehouse', 'Free days tracked'],
      ['bell', 'Near the limit'],
      ['mail', 'Team alerted'],
    ],
    tech: ['Power Automate', 'SharePoint', 'Outlook'],
  },
  {
    name: 'Transporter Invoice Submission',
    text: 'Transporters upload their invoices online. Each one is checked and routed to finance for approval, with no email chains.',
    steps: [
      ['pages', 'Invoice uploaded'],
      ['check', 'Checked'],
      ['flow', 'Sent to finance'],
    ],
    tech: ['Power Pages', 'Power Automate', 'SharePoint'],
  },
  {
    name: 'Credit Notes Manager',
    text: 'Credit notes are requested, approved and tracked in one app, with a clear history for every customer.',
    steps: [
      ['apps', 'Request raised'],
      ['check', 'Approved'],
      ['doc', 'Credit note issued'],
    ],
    tech: ['Power Apps', 'Power Automate', 'SharePoint'],
  },
  {
    name: 'Debtor Files',
    text: 'Every customer’s debtor documents in one organised place, easy to find and always up to date.',
    steps: [
      ['doc', 'Document added'],
      ['sharepoint', 'Filed by customer'],
      ['check', 'Ready to review'],
    ],
    tech: ['Power Apps', 'SharePoint'],
  },
]

export const projects: Project[] = [
  {
    name: 'MOFASS',
    description:
      'A system for the Ministry of Foreign Affairs to record and view activities such as exemptions, scholarships and training programmes, streamlining how they are managed and tracked.',
    image: mofass,
    tech: ['React', 'Node.js', 'MongoDB'],
  },
  {
    name: 'Pharmacy Management System',
    description:
      'Helps a pharmacy manage its inventory and customers: tracking stock levels, adding customer profiles and keeping sales records, making daily operations more efficient.',
    image: pharmacy,
    tech: ['React', 'Node.js', 'MongoDB'],
  },
  {
    name: 'Opari Clinic',
    description:
      'Manages patient records, appointments and medical histories, handling scheduling, billing and patient data for smoother clinic management and better patient care.',
    image: opari,
    tech: ['React', 'Node.js', 'MongoDB'],
  },
  {
    name: 'Bus Bookings',
    description:
      'Lets passengers book bus tickets online, view available routes and check seat availability, simplifying reservations and schedule management.',
    image: booking,
    tech: ['React Native', 'Node.js', 'MongoDB'],
  },
  {
    name: 'Silver Stone',
    description:
      'A property site where customers browse available properties and contact owners directly, making it easier to explore real estate options.',
    image: silverstone,
    tech: ['WordPress', 'PHP', 'SQL'],
  },
  {
    name: 'This Portfolio',
    description:
      'This site, built to showcase my skills, experience and education, and to give clients and collaborators an easy way to get in touch.',
    image: portfolio,
    tech: ['React', 'Vite', 'Tailwind'],
  },
]

export const education = [
  {
    years: '2020 – 2024',
    title: 'B.E. Computer Science & Engineering',
    school: 'Chandigarh University',
    place: 'Chandigarh, India',
    main: true,
  },
  { years: '2018 – 2019', title: 'A Level', school: "St Mary's Kitende", place: 'Kampala, Uganda' },
  { years: '2013 – 2017', title: 'O Level', school: "St Mary's Kitende", place: 'Kampala, Uganda' },
  { years: '2004 – 2013', title: 'Primary Education', school: 'Ebenezer Primary School', place: 'Kampala, Uganda' },
]

export const stats = [
  { value: 4, suffix: '+', label: 'Years of experience' },
  { value: 8, suffix: '+', label: 'Projects completed' },
  { value: 13, suffix: '', label: 'Technologies' },
  { value: 240, suffix: '+', label: 'Students trained' },
]

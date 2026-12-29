import type { SiteContent } from './types';

export const en: SiteContent = {
  locale: 'en',
  htmlLang: 'en',
  meta: {
    title: 'Christian Koy Okitapoy · Software Developer',
    description:
      'Bilingual Software Developer in Montréal. Process and workflow orchestration, system integration, and full-stack delivery with careful AI assistance.',
  },
  skip: 'Skip to content',
  nav: {
    work: 'Work',
    experience: 'Experience',
    resume: 'Resume',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    language: 'Language',
    languageSwitch: 'Français',
  },
  hero: {
    kicker: 'Software Developer',
    name: 'Christian Koy Okitapoy',
    title: 'Process and workflow orchestration.',
    lead: 'Software Developer focused on process orchestration, integration, and full-stack delivery. I build systems that coordinate work across products, with disciplined use of AI and a consistent focus on the people who depend on the result.',
    location: 'Montréal, QC',
    primaryCta: 'View selected work',
    secondaryCta: 'Contact me',
  },
  facts: {
    title: 'At a glance',
    items: [
      { label: 'Focus', value: 'Process and workflow orchestration' },
      { label: 'Frontend', value: 'Angular first, then React and Vue' },
      { label: 'Backend', value: '.NET / C#, APIs, microservices' },
      { label: 'Languages', value: 'French native · English bilingual' },
    ],
  },
  about: {
    title: 'About',
    paragraphs: [
      'I am a bilingual Software Developer based in Montréal. I work across the full delivery path: understanding the process, building the software, testing it, and supporting it in production.',
      'At TELUS Health, my official title is Developer Analyst. I design workflow and integration solutions with Camunda 8, BPMN, C#/.NET microservices, and Azure Service Bus. I also build backend APIs and web interfaces, contribute to QA, and deploy with Docker, Helm, Octopus Deploy, and Kubernetes.',
      'Before that, at La GRICS, I worked on Mozaïk-Portail, the Québec school platform used by school service centres, teachers, students, and parents. I contributed to first registration, including the logic that determines a neighbourhood school from an address.',
    ],
  },
  skills: {
    title: 'Skills',
    intro: 'The tools I use to take a process from analysis to production.',
    groups: [
      { title: 'Languages', items: ['C#', 'Java', 'JavaScript', 'TypeScript'] },
      { title: 'Backend', items: ['.NET', 'ASP.NET Core', 'REST APIs', 'Microservices'] },
      { title: 'Frontend', items: ['Angular', 'React', 'Vue'] },
      { title: 'Workflow', items: ['Camunda 8', 'BPMN', 'Azure Service Bus'] },
      { title: 'Quality', items: ['Unit tests', 'Integration tests', 'Automated testing', 'TDD', 'Performance testing'] },
      { title: 'Delivery', items: ['Docker', 'Kubernetes', 'Helm', 'Octopus Deploy', 'Git', 'CI/CD'] },
      { title: 'Practice', items: ['Agile', 'Production support', 'AI-assisted development with review'] },
    ],
  },
  work: {
    title: 'Selected work',
    intro: 'Two stories that show how I work: a public education feature, and a current integration and process system.',
    viewAll: 'See all work',
    read: 'Read the case study',
    studies: [
      {
        slug: 'mozaik-first-registration',
        kicker: 'La GRICS · Mozaïk-Portail',
        title: 'First school registration, from paper to online',
        summary:
          'Helped move first school registration online, including the rule that determines a neighbourhood school from a home address.',
        role: 'Junior Full Stack Developer',
        period: '2021 – 2023',
        stack: ['Full stack', 'Database', 'Integration tests', 'Performance tests'],
        problem:
          'Parents registered a child for the first time on paper. The new feature had to let them complete that registration online, while keeping the school assignment tied to the home address and to special programs such as sports or arts.',
        work: [
          'Worked on a self-managed Agile team. Developers handled analysis, development, and testing, with no separate Scrum Master or QA role.',
          'Contributed across the stack: database, backend, and frontend for the first-registration flow.',
          'Built the function that determines the neighbourhood school from a given address, with exceptions for special requirements.',
          'Wrote automated integration tests and performance tests for the new flow.',
        ],
        outcome:
          'Parents can complete first registration online in Mozaïk-Portail. The school offered is determined from the address, which replaced a paper process with a guided digital one.',
      },
      {
        slug: 'healthcare-workflow',
        kicker: 'TELUS Health · Process integration',
        title: 'A .NET microservice that keeps several systems in sync',
        summary:
          'Designed and maintained a workflow service that coordinates several products through Camunda, Azure Service Bus, and APIs.',
        role: 'Developer Analyst',
        period: '2023 – Present',
        stack: ['C# / .NET', 'Camunda 8', 'Azure Service Bus', 'Docker', 'Kubernetes', 'Octopus Deploy'],
        problem:
          'A business process needed to stay consistent across several products. When something changed in one system, related records in other systems had to be updated without losing the thread of the process.',
        work: [
          'Helped create and maintain a .NET microservice responsible for that process.',
          'Used Camunda 8 and BPMN to orchestrate the workflow.',
          'Connected the service to other products through Azure Service Bus and API calls.',
          'Used triggers so a change in one system could update related entities in another.',
          'Deployed with Docker, Helm, Kubernetes, and Octopus Deploy, then supported the service in production.',
          'Used GitHub Copilot in Visual Studio to move faster, then reviewed every change for correctness, security, and maintainability.',
        ],
        outcome:
          'The process can run across several systems with a clear orchestration layer, reliable messaging, and a production deployment path.',
      },
    ],
  },
  experience: {
    title: 'Experience',
    intro: 'Current work in healthcare workflows, earlier full-stack delivery in education, and a long customer-facing background.',
    jobs: [
      {
        company: 'TELUS Health',
        location: 'Montréal, QC',
        role: 'Developer Analyst',
        dates: 'May 2023 – Present',
        summary: 'Workflow, integration, full-stack delivery, testing, and production support.',
        bullets: [
          'Design and maintain workflow solutions with Camunda 8 and BPMN in C#/.NET microservices.',
          'Integrate products through Azure Service Bus and APIs so related systems stay in sync.',
          'Build backend APIs and web interfaces with Angular, React, and Vue.',
          'Contribute to QA: manual testing, automated suites, and unit and integration tests.',
          'Use GitHub Copilot in Visual Studio and VS Code, then review every change before it ships.',
          'Deploy Docker images with Octopus Deploy and Helm to Kubernetes, and support production.',
        ],
      },
      {
        company: 'La GRICS',
        location: 'Montréal, QC',
        role: 'Junior Full Stack Developer',
        dates: 'May 2021 – May 2023',
        summary: 'Full-stack work on Mozaïk-Portail in a self-managed Agile team.',
        bullets: [
          'Worked across analysis, development, testing, and delivery with the project team.',
          'Contributed to Mozaïk-Portail, used by school service centres, teachers, students, and parents.',
          'Helped build first registration, including address-based neighbourhood school assignment.',
          'Worked on database, backend, frontend, integration tests, and performance tests.',
          'Integrated third-party APIs to extend application features.',
        ],
      },
      {
        company: 'TELUS',
        location: 'Montréal, QC',
        role: 'Client Account Management',
        dates: 'September 2012 – May 2021',
        summary: 'High-volume customer support and clear communication with stakeholders.',
        bullets: [
          'Resolved issues efficiently in a high-volume environment.',
          'Built the communication habits I still use with product teams and end users.',
        ],
      },
    ],
  },
  education: {
    title: 'Education',
    items: [
      { title: 'B.Sc., Computer Science', detail: 'Université du Québec à Montréal · 2021' },
      { title: 'AEC, Sound Technician', detail: 'Collège Musitechnique · 2004' },
    ],
  },
  community: {
    title: 'Community',
    role: 'Head Coach, Basketball',
    detail: 'École secondaire Monseigneur-Parent, Saint-Hubert, QC · 2023 – Present',
  },
  contact: {
    title: 'Contact',
    intro: 'Email me at okitapoydev@gmail.com, message me on LinkedIn, or send a short note here. I usually reply within two business days.',
    linkedin: 'Message me on LinkedIn',
    github: 'GitHub',
    reply: 'Tell me a little about the project or the role. I usually reply within two business days.',
    formTitle: 'Send a message',
    name: 'Name',
    email: 'Email',
    company: 'Company',
    message: 'Message',
    submit: 'Send message',
    sending: 'Sending…',
    success: 'Thank you. Your message was sent.',
    error: 'The message could not be sent. Please try LinkedIn instead.',
    unavailable: 'The form is not connected yet. Please use LinkedIn for now.',
    required: 'Please complete the required fields.',
    invalidEmail: 'Please enter a valid email address.',
  },
  resume: {
    title: 'Resume',
    intro: 'A public summary of my experience. Phone and personal email are omitted here. Contact: okitapoydev@gmail.com',
    print: 'Print this page',
    languages: 'French (native) · English (bilingual)',
  },
  footer: {
    note: 'Software Developer · Montréal',
  },
  notFound: {
    title: 'Page not found',
    body: 'That page does not exist. You can return to the homepage.',
    home: 'Back to home',
  },
  paths: {
    home: '/',
    work: '/work',
    experience: '/experience',
    resume: '/resume',
    contact: '/contact',
  },
};

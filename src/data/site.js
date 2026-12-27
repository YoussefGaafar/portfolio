// The content that changes: details, skills, jobs, projects and links. Section titles and intros are in the components.

// `nav` is the plain word in the header. The phone and tablet menu shows `room` with `hint` beside it.
export const sections = [
  { id: 'about', nav: 'About', room: 'Origin story', hint: 'About me' },
  { id: 'do', room: 'What I do', hint: 'Services' },
  { id: 'tech', nav: 'Skills', room: 'Tech stack', hint: 'Skills' },
  { id: 'career', nav: 'Career', room: 'The journey', hint: 'Career' },
  { id: 'work', nav: 'Work', room: 'Missions', hint: 'Projects' },
  { id: 'contact', nav: 'Contact', room: 'Send the signal', hint: 'Contact' },
];

export const person = {
  name: ['Youssef', 'Gaafar'],
  role: 'Full-stack engineer',
  now: 'Based in Egypt. I design, build and run web products.',
  email: 'yousfjaafer@gmail.com',
  linkedin: 'https://www.linkedin.com/in/youssefgaafar',
  github: 'https://github.com/YoussefGaafar',
  cv: '/docs/Youssef_Gaafar_CV.pdf',
};

export const about = {
  lead: 'I\'m Youssef Gaafar, an engineer who likes to own the whole thing: what you see, what runs behind it, and what happens when something goes wrong.',
  more: [
    'I studied computer engineering at Cairo University, started on the frontend, and grew into a full-stack engineer who also mentors newer developers.',
    'I care about clear architecture, accessible interfaces and software that stays dependable long after launch.',
  ],
};

// `shape` names the particle drawing shown while an area is highlighted.
export const areas = [
  { title: 'Product engineering', shape: 'layers', text: 'I take an idea from first sketch to a live product, then keep improving it once people depend on it.' },
  { title: 'Frontend architecture', shape: 'screen', text: 'Design systems, state and reusable components, built to be fast, accessible and at home in any language direction.' },
  { title: 'Backend and APIs', shape: 'data', text: 'Services, data models and background jobs that stay correct under load and are pleasant to build on.' },
  { title: 'Cloud and delivery', shape: 'boxes', text: 'Containers, automated releases and live monitoring, so shipping is routine and problems show up early.' },
  { title: 'Quality and security', shape: 'shield', text: 'Automated tests at every level, careful code review and safe handling of data from the first commit.' },
  { title: 'Integrations and payments', shape: 'card', text: 'Connecting products to banks, shipping, accounting and email, including what happens when one of them fails.' },
];

// Shown in this order, as tiles in the shape of a shield. `gold` marks the frameworks.
export const skills = [
  {
    group: 'Frameworks',
    gold: true,
    items: [
      { name: 'Next.js', use: 'fast sites and full web apps' },
      { name: 'React', use: 'the interfaces I build most' },
      { name: 'Angular', use: 'large, long-lived applications' },
      { name: 'Express', use: 'REST APIs' },
      { name: 'Medusa', use: 'commerce backends' },
      { name: 'NgRx Signals', use: 'predictable state in large apps' },
      { name: 'RxJS', use: 'live data and complex events' },
      { name: 'Tailwind CSS', use: 'design systems and styling' },
      { name: 'Bootstrap', use: 'quick, solid layouts' },
      { name: 'OpenTelemetry', use: 'seeing what production is doing' },
    ],
  },
  {
    group: 'Languages',
    gold: false,
    items: [
      { name: 'TypeScript', use: 'my main language, in every product I build' },
      { name: 'JavaScript', use: 'the language of the web, in depth' },
      { name: 'Python', use: '3D scanning and scripting' },
      { name: 'SQL', use: 'the data behind the products I build' },
      { name: 'HTML', use: 'semantic, accessible pages' },
      { name: 'CSS', use: 'layouts that work in Arabic and English' },
      { name: 'C++', use: 'computer engineering at Cairo University' },
      { name: 'C#', use: 'computer engineering at Cairo University' },
      { name: 'C', use: 'computer engineering at Cairo University' },
    ],
  },
  {
    group: 'Backend and data',
    gold: false,
    items: [
      { name: 'Node.js', use: 'servers and background jobs' },
      { name: 'OpenAPI', use: 'clear contracts between frontend and backend' },
      { name: 'PostgreSQL', use: 'the main database in my work' },
      { name: 'Prisma', use: 'typed database access' },
      { name: 'Redis', use: 'queues, locks and caching' },
      { name: 'Meilisearch', use: 'instant search' },
    ],
  },
  {
    group: 'Tools and testing',
    gold: false,
    items: [
      { name: 'Docker', use: 'the same setup on every machine' },
      { name: 'GitHub Actions', use: 'tests and releases' },
      { name: 'Playwright', use: 'tests in a real browser' },
      { name: 'Jest', use: 'unit and integration tests' },
      { name: 'Nx', use: 'large shared codebases' },
      { name: 'Git', use: 'clean history, branches and reviews' },
    ],
  },
  {
    group: 'Payments',
    gold: false,
    items: [
      { name: 'iyzico', use: 'card checkout and refunds' },
      { name: 'PayFor', use: 'bank card payments' },
      { name: '3D Secure', use: 'safe card payments' },
      { name: 'Webhooks', use: 'signed payment messages, checked on arrival' },
    ],
  },
];

export const career = [
  { when: 'Now', role: 'Full-stack Engineer', org: 'JananTech, July 2026 to present', text: 'I own features end to end: the interface, the API, the database, the release and the monitoring after it.', current: true },
  { when: '2024', role: 'Frontend Engineer', org: 'WSS, October 2024 to June 2026', text: 'Built large Angular applications around dynamic form templates and more than 25 shared components. Grew from intern to full-time and mentored junior engineers.' },
  { when: '2023', role: 'Software Engineer', org: 'Si-Ware, July to August 2023', text: 'Replaced manual Excel sheets with a performance review system, with Google sign-in.' },
  { when: '2023', role: 'Bachelor of Computer Engineering', org: 'Cairo University, 2023', text: 'Graduation project: a 3D scanning app that builds models from ordinary photos.' },
  { when: '2022', role: 'Software Testing Intern', org: 'IBM, August to September 2022', text: 'Tested invoicing and inventory APIs with manual, automated and load tests.' },
];

// Order matters: the 3D map visits them in this order.
export const work = [
  { name: 'Manar Fikir', text: 'An online bookstore in Arabic and English, with its own staff admin. I work on the storefront, checkout, card payments and shipping.', tech: 'Next.js, Medusa, PostgreSQL', href: 'https://manarfikir.com', link: 'Visit manarfikir.com' },
  { name: 'Siraj', text: 'Card donations for an education foundation. I built the payment flow, including recovery when a donor closes the browser halfway.', tech: 'Next.js, Prisma, PayFor', href: 'https://siracvakfi.com', link: 'Visit siracvakfi.com' },
  { name: 'Tujar', text: 'Online services for the Saudi chambers of commerce. I worked on the subscriber site, with service forms built from dynamic templates.', tech: 'Angular, NgRx, RxJS', href: 'https://tujar.fsc.org.sa/en', link: 'Visit tujar.fsc.org.sa' },
  { name: 'ScanMate', text: 'My graduation project: an app that turns ordinary photos of an object into a 3D model.', tech: 'Python', href: 'https://github.com/YoussefGaafar/photogrammetry', link: 'See the code on GitHub' },
];

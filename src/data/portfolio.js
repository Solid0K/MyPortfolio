// ── Portfolio data ──────────────────────────────────────────────────────────

export const profile = {
  name:   'Krishna Singh Arya',
  role:   'Java Backend Developer',
  status: 'Building scalable backend applications with Java, Spring Boot, MySQL and Redis.',
}

export const about = [
  'Krishna Singh Arya is a Java Backend Developer passionate about building scalable applications and solving complex problems through code.',
  'His primary focus is backend development using Java, Spring Boot, MySQL, REST APIs, and software engineering best practices.',
  'He regularly practices Data Structures and Algorithms and has solved 90+ coding problems while building real-world projects to strengthen his technical foundation.',
]

export const skills = [
  {
    category: 'Languages',
    items: ['Java', 'SQL', 'JavaScript'],
  },
  {
    category: 'Backend',
    items: ['Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'REST APIs'],
  },
  {
    category: 'Database',
    items: ['MySQL', 'Redis'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Maven', 'Postman', 'Linux'],
  },
  {
    category: 'Core CS',
    items: ['Data Structures', 'Algorithms', 'OOP', 'DBMS', 'Operating Systems'],
  },
]

export const projects = [
  {
    id:          'note-checking-and-saving',
    dir:         'note-checking-and-saving/',
    name:        'Note Checking and Saving',
    repo:        'https://github.com/Solid0K/NoteCheckingAndSaving',
    description: 'An intelligent note-taking application that performs grammar analysis and provides writing suggestions using backend services and persistent storage.',
    tech:        ['Java', 'Spring Boot', 'MySQL', 'REST APIs'],
  },
  {
    id:          'proxy-cache-server',
    dir:         'proxy-cache-server/',
    name:        'Proxy Cache Server',
    repo:        'https://github.com/Solid0K/ProxyCacheServer',
    description: 'A caching proxy server implementation that reduces redundant requests and improves response times through intelligent caching strategies.',
    tech:        ['Java', 'Spring Boot', 'Redis'],
  },
  {
    id:          'quiz',
    dir:         'quiz/',
    name:        'Quiz Application',
    repo:        'https://github.com/Solid0K/Quiz-',
    description: 'Backend-driven quiz application supporting question management, answer validation, and scoring logic.',
    tech:        ['Java', 'Spring Boot', 'MySQL'],
  },
]

export const dsaStats = {
  solved: '90+',
  topics: [
    { label: 'Arrays',             pct: 82 },
    { label: 'Stacks',             pct: 70 },
    { label: 'Queues',             pct: 65 },
    { label: 'Trees',              pct: 58 },
    { label: 'Graphs',             pct: 45 },
    { label: 'Dynamic Programming',pct: 40 },
  ],
}

export const contact = {
  github:   'https://github.com/Solid0K',
  linkedin: 'https://www.linkedin.com/in/krishna-singh-arya-a71010382',
  email:    'krisu.0396@gmail.com',
}

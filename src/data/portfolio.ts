export interface SkillItem {
  name: string;
  mark: string;
  note: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  summary: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  period: string;
  category: 'AI / ML' | 'Full Stack';
  description: string;
  details: string[];
  techStack: string[];
  image: string;
  imageAlt: string;
  imageFilter?: string;
  statusLabel: string;
  githubUrl: string | null; // Editable placeholder
  liveUrl: string | null;   // Editable placeholder
}

export interface AboutMilestone {
  year: string;
  title: string;
  detail: string;
}

export interface InternshipItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  mode: string;
  highlights: string[];
  skills: string[];
}

export interface EducationItem {
  degree: string;
  branch: string;
  institution: string;
  location: string;
  expectedGraduation: string;
  period: string;
  cgpa: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  meta: string;
  description: string;
}

export interface BookItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  platforms: string;
  description: string;
  genreLabel: string;
}

export const PROFILE = {
  fullName: 'NIRANJAN S',
  displayName: 'Niranjan S',
  kicker: 'WELCOME TO MY PORTFOLIO',
  location: 'Karur, Tamil Nadu, India',
  email: 'niranjan2007shanmugaselvan@gmail.com',
  phone: '+91 8531094439',
  githubUrl: 'https://github.com/Niranjan1107',
  linkedinUrl: 'https://www.linkedin.com/in/niranjans-7a8b71379',
  resumeUrl: '/assets/aistudio/Niranjan_S_Resume__0ce53c7c.pdf',
  heroCutout: '/assets/aistudio/niranjan_hero_cutout.png',
  heroFallback: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.42.51_AM_07d8e185.jpeg',
  aboutPortrait: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.42.43_AM_c38ad2e0.jpeg',
  typingTitles: [
    'ASPIRING SOFTWARE ENGINEER',
    'FULL STACK DEVELOPER',
    'AI/ML ENTHUSIAST',
    'PROBLEM SOLVER',
  ],
  heroIntro:
    'Computer Science Engineering undergraduate passionate about Java, full-stack development, machine learning, and NLP—building practical software solutions with real-world impact.',
  aboutIntro:
    'I am a Computer Science and Engineering undergraduate at V.S.B Engineering College, passionate about software development, artificial intelligence, and building practical technology solutions. I enjoy transforming ideas into useful applications and continuously improving my technical knowledge.',
  availability:
    'Seeking software engineering, cloud, and AI/ML internships and entry-level opportunities. Open to hackathons and collaborative product builds.',
} as const;

export const ABOUT_TIMELINE: AboutMilestone[] = [
  {
    year: '2024',
    title: 'Started B.E. in Computer Science & Engineering',
    detail: 'Joined V.S.B Engineering College, Tamil Nadu, building strong roots in C, C++, Java, OOP, and DSA.',
  },
  {
    year: '2025',
    title: 'Infosys Springboard Virtual Internship',
    detail: 'Co-developed SkillGapAI with Python, ML, NLP, and bilingual Tamil/English accessibility support.',
  },
  {
    year: '2025–26',
    title: 'Smart India Hackathon & AMD AI DevMaster',
    detail: 'Participated in SIH 2025 & 2026 and built HireSense for the Agentic AI track at AMD AI DevMaster 2026.',
  },
  {
    year: '2026',
    title: 'Pegasystems National Internship Program',
    detail: 'Completed 60 hours of industry training in workflow automation and low-code implementation via SmartBridge & AICTE.',
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'infosys-springboard',
    role: 'Software Engineer Intern (Virtual)',
    organization: 'Infosys Springboard',
    period: 'Jan 2025 – Jun 2025',
    mode: 'Virtual Internship',
    highlights: [
      'Co-developed SkillGapAI, an AI-powered platform that compares candidate resumes with job descriptions, identifies skill gaps, and generates personalized employability recommendations.',
      'Built Tamil and English language support to improve platform accessibility.',
      'Applied Python, machine learning, NLP, and database concepts while collaborating under industry mentorship.',
    ],
    skills: ['Python', 'Machine Learning', 'NLP', 'Database', 'Bilingual UI'],
  },
  {
    id: 'pegasystems-aicte',
    role: 'National Internship Program Participant',
    organization: 'Pegasystems, SmartBridge, AICTE',
    period: 'Aug 2026 – Sep 2026',
    mode: '60-Hour Industry Training',
    highlights: [
      'Completed 60 hours of industry-integrated training in workflow automation, low-code technologies, and real-world project implementation.',
    ],
    skills: ['Pega', 'Workflow Automation', 'Low-Code Technologies'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    summary: 'Languages used across coursework, problem solving, and full-stack software engineering.',
    items: [
      { name: 'Java', mark: 'JV', note: 'Core OOP & backend foundations' },
      { name: 'Python', mark: 'PY', note: 'AI/ML, NLP & scripting' },
      { name: 'C', mark: 'C', note: 'Procedural & systems fundamentals' },
      { name: 'C++', mark: 'C+', note: 'Data structures & algorithms' },
      { name: 'SQL', mark: 'SQ', note: 'Relational querying & schemas' },
      { name: 'JavaScript', mark: 'JS', note: 'Frontend & Node.js runtime' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    summary: 'Responsive interfaces with sharp typography, clean layouts, and smooth motion.',
    items: [
      { name: 'HTML', mark: 'H5', note: 'Semantic accessible markup' },
      { name: 'CSS', mark: 'C3', note: 'Modern responsive styling' },
      { name: 'React', mark: 'RX', note: 'Component-driven UI systems' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    summary: 'API architecture, server-side workflows, and data integration pipelines.',
    items: [
      { name: 'Node.js', mark: 'ND', note: 'JavaScript server runtime' },
      { name: 'Express.js', mark: 'EX', note: 'REST APIs & middleware' },
      { name: 'Flask', mark: 'FL', note: 'Python micro web framework' },
      { name: 'FastAPI', mark: 'FA', note: 'Typed high-speed Python APIs' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    summary: 'Structured relational modeling and modern cloud database platforms.',
    items: [
      { name: 'PostgreSQL', mark: 'PG', note: 'Relational schema & queries' },
      { name: 'MongoDB', mark: 'MG', note: 'Document store architecture' },
      { name: 'MySQL', mark: 'MY', note: 'Structured SQL databases' },
      { name: 'Supabase', mark: 'SB', note: 'Postgres backend platform' },
      { name: 'Firebase', mark: 'FB', note: 'Cloud apps & real-time data' },
    ],
  },
  {
    id: 'aiml',
    label: 'AI / ML',
    summary: 'Applied intelligence focused on language understanding, agentic workflows, and resume analytics.',
    items: [
      { name: 'Machine Learning', mark: 'ML', note: 'Predictive modeling & evaluation' },
      { name: 'NLP', mark: 'NL', note: 'Natural language processing' },
      { name: 'Agentic AI', mark: 'AI', note: 'Structured mock interview agents' },
      { name: 'Resume Analytics', mark: 'RA', note: 'Skill-gap & keyword scoring' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & CS',
    summary: 'Everyday developer tooling alongside computer science and workflow foundations.',
    items: [
      { name: 'Git', mark: 'GT', note: 'Distributed version control' },
      { name: 'GitHub', mark: 'GH', note: 'Code hosting & collaboration' },
      { name: 'VS Code', mark: 'VS', note: 'Primary development IDE' },
      { name: 'Docker', mark: 'DK', note: 'Containerized environments' },
      { name: 'Pega', mark: 'PG', note: 'Low-code workflow automation' },
    ],
  },
];

// Resume projects + latest GitHub release (LabelLens AI)
export const PROJECTS: ProjectItem[] = [
  {
    id: 'hiresense',
    index: '01',
    title: 'HireSense',
    tagline: 'AI Mock Interview and Resume Intelligence Platform',
    period: '2026',
    category: 'AI / ML',
    description:
      'Built an AI mock interview simulator that gives candidates structured feedback to improve interview readiness; developed for the AMD AI DevMaster Hackathon 2026 (Agentic AI track).',
    details: [
      'Built an AI mock interview simulator that gives candidates structured feedback to improve interview readiness.',
      'Developed for the AMD AI DevMaster Hackathon 2026 under the Agentic AI track.',
      'Developed resume and job description analysis that scores candidate-role fit and highlights missing skills and keywords.',
    ],
    techStack: ['Python', 'NLP', 'Machine Learning', 'Agentic AI'],
    image: '/src/assets/images/crimson_hiresense_1797662487552.jpg',
    imageAlt: 'Stacked obsidian glass panels pierced by glowing crimson waveforms representing HireSense',
    statusLabel: 'AMD AI DevMaster Hackathon 2026',
    githubUrl: 'https://github.com/Niranjan1107/Hiresense-AI-2',
    liveUrl: null,
  },
  {
    id: 'agrismart-ai',
    index: '02',
    title: 'AgriSmart AI',
    tagline: 'Crop and Yield Recommendation Platform',
    period: 'Full Stack',
    category: 'Full Stack',
    description:
      'A full-stack application that recommends crops and predicts yield from soil, weather, and regional input parameters, delivered through a responsive React interface.',
    details: [
      'Built a full-stack application that recommends crops and predicts yield from soil, weather, and regional input parameters.',
      'Designed a RESTful backend and PostgreSQL database schema serving recommendations to a responsive React interface.',
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'PostgreSQL'],
    image: '/src/assets/images/crimson_farmsync_1797662487806.jpg',
    imageAlt: 'Obsidian topographic farmland etched with glowing crimson grid lines for AgriSmart AI',
    statusLabel: 'Full-Stack Resume Project',
    githubUrl: 'https://github.com/Niranjan1107/Agri-Smart',
    liveUrl: null,
  },
  {
    id: 'labellens-ai',
    index: '03',
    title: 'LabelLens AI',
    tagline: 'AI-Powered Product & Food Label Analysis',
    period: 'New Project',
    category: 'AI / ML',
    description:
      'An AI-powered label analysis tool designed to decode packaged food and product labels—highlighting key ingredients, hidden additives, and clear consumer insights from dense label text.',
    details: [
      'Transforms dense packaged product and food ingredient labels into clear, readable summaries.',
      'Surfaces hidden sugars, notable ingredients, and straightforward risk context to aid everyday decisions.',
      'Published as my latest open-source project on GitHub under LabelLens-AI.',
    ],
    techStack: ['Python', 'Machine Learning', 'NLP'],
    image: '/src/assets/images/crimson_nutriguard_1797662485858.jpg',
    imageAlt: 'Obsidian glass cube sliced by crimson laser planes symbolizing LabelLens AI label analysis',
    statusLabel: 'Latest GitHub Project',
    githubUrl: 'https://github.com/Niranjan1107/LabelLens-AI',
    liveUrl: null,
  },
  {
    id: 'skillgap-ai',
    index: '04',
    title: 'SkillGapAI',
    tagline: 'AI Resume and Skill Gap Analysis Platform',
    period: 'Jan 2025 – Jun 2025',
    category: 'AI / ML',
    description:
      'Co-developed an AI-powered platform during the Infosys Springboard virtual internship that compares candidate resumes with job descriptions, identifies skill gaps, and recommends employability paths.',
    details: [
      'Co-developed an AI-powered platform that compares candidate resumes with job descriptions, identifies skill gaps, and generates personalized employability recommendations.',
      'Built Tamil and English language support to improve platform accessibility.',
      'Applied Python, machine learning, NLP, and database concepts under industry mentorship.',
    ],
    techStack: ['Python', 'Machine Learning', 'NLP', 'Database'],
    image: '/src/assets/images/project_skillgap_1797661729238.jpg',
    imageAlt: 'Hexagonal skill-mapping nodes illuminated in crimson representing SkillGapAI resume analysis',
    imageFilter: 'hue-rotate-[142deg] saturate-[1.2] brightness-[0.88] contrast-[1.08]',
    statusLabel: 'Infosys Springboard Internship',
    githubUrl: null,
    liveUrl: null,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering',
    branch: 'Computer Science and Engineering',
    institution: 'V.S.B Engineering College',
    location: 'Karur, Tamil Nadu, India',
    period: '2024 – 2028',
    expectedGraduation: 'Expected graduation: 2028',
    cgpa: 'CGPA: 7.8 / 10',
    highlights: [
      'Core CS foundations in Data Structures & Algorithms, Object-Oriented Programming (OOP), and DBMS.',
      'Active participant in Smart India Hackathon (2025 & 2026) and AMD AI DevMaster Hackathon 2026.',
      'Hands-on industry exposure via Infosys Springboard (virtual internship) and Pegasystems National Internship Program.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-ml-ai',
    title: 'Fundamentals of Machine Learning and Artificial Intelligence',
    issuer: 'AWS Training and Certification',
    date: 'Jul 2026',
    category: 'AI / ML',
  },
  {
    id: 'mongodb-core',
    title: 'MongoDB Overview: Core Concepts and Architecture',
    issuer: 'MongoDB',
    date: 'Sep 2026',
    category: 'Database',
  },
  {
    id: 'infosys-java',
    title: 'Java Foundation Certification',
    issuer: 'Infosys Springboard',
    date: 'Jul 2026',
    category: 'Programming',
  },
  {
    id: 'infosys-python',
    title: 'Python Foundation Certification',
    issuer: 'Infosys Springboard',
    date: 'Jul 2025',
    category: 'Programming',
  },
  {
    id: 'cisco-iot',
    title: 'Introduction to IoT and Digital Transformation',
    issuer: 'Cisco Networking Academy',
    date: 'Dec 2025',
    category: 'Systems & IoT',
  },
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    issuer: 'NPTEL',
    date: 'Completed Course',
    category: 'Programming',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'leetcode-100',
    title: '100+ LeetCode Problems',
    meta: 'Data Structures & Algorithms',
    description:
      'Solved 100+ algorithmic coding challenges on LeetCode, strengthening problem-solving speed and core DSA fundamentals.',
  },
  {
    id: 'sih-2025-26',
    title: 'Smart India Hackathon',
    meta: '2025 & 2026 Participant',
    description:
      'Competed across consecutive editions of India’s national engineering hackathon focused on collaborative problem solving and prototyping.',
  },
  {
    id: 'amd-2026',
    title: 'AMD AI DevMaster Hackathon 2026',
    meta: 'Participant · Agentic AI Track',
    description:
      'Built HireSense, an AI mock interview simulator and resume intelligence platform for structured interview readiness.',
  },
];

export const PUBLISHED_BOOKS: BookItem[] = [
  {
    id: 'night-they-blamed-him',
    number: 'BOOK 01',
    title: 'The Night They Blamed Him',
    subtitle: 'A Published Novel by Niranjan S',
    platforms: 'Published on Amazon KDP · Indexed on Google Books',
    description:
      'An original full-length novel demonstrating long-form creative discipline, narrative structure, and independent publishing.',
    genreLabel: 'Amazon KDP Edition',
  },
  {
    id: 'unanswered-girl',
    number: 'BOOK 02',
    title: 'Unanswered: The Girl They Left Behind',
    subtitle: 'A Published Novel by Niranjan S',
    platforms: 'Published on Amazon KDP · Indexed on Google Books',
    description:
      'Second independently published novel bringing emotional clarity, pacing, and expressive storytelling to global digital readers.',
    genreLabel: 'Amazon KDP Edition',
  },
];

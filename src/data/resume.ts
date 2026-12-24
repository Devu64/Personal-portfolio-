export interface ProfileData {
  name: string;
  role: string;
  tagline: string;
  oneLiner: string;
  location: string;
  institution: string;
  email: string;
  phone: string;
  phoneHref: string;
  githubUrl: string;
  githubLabel: string;
  linkedinUrl: string;
  linkedinLabel: string;
  credlyUrl: string;
  credlyLabel: string;
  summaryParagraphs: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  dates: string;
  highlights: string[];
  technologies: string[];
}

export type ProjectCategory = 'All' | 'AI & ML' | 'Full-Stack' | 'Automation & Accessibility';

export interface ProjectItem {
  id: string;
  title: string;
  guide: string;
  dates: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  fullDescription: string[];
  techStack: string[];
  githubUrl: string;
  demoUrl: string | null;
  dateNote?: string;
}

export type SkillCategory =
  | 'All'
  | 'Languages'
  | 'Frameworks & Web'
  | 'Databases'
  | 'AI & Data'
  | 'Tools & Platforms';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  /** Actual resume references demonstrating where this skill was applied. */
  evidence: string[];
  /** Relative usage count across resume projects/experience (computed, not fabricated proficiency). */
  mentionCount: number;
}

export interface EducationItem {
  degree: string;
  institution: string;
  dates: string;
  score: string;
  details?: string;
}

export interface CertificationItem {
  title: string;
  issuer?: string;
}

export const PROFILE: ProfileData = {
  name: 'Devika C.N',
  role: 'Aspiring Software, Python & Full-Stack Developer',
  tagline: 'Computer Science Engineering · Kerala, India',
  oneLiner:
    'I build full-stack web applications, machine learning solutions, and AI-powered tools focused on usability and real-world problem solving.',
  location: 'Koratty South, Ernakulam, Kerala, India',
  institution: 'Adi Shankara Institute of Engineering and Technology (ASIET)',
  email: 'devika6411@gmail.com',
  phone: '+91 85909 45915',
  phoneHref: 'tel:+918590945915',
  githubUrl: 'https://github.com/Devu64',
  githubLabel: 'github.com/Devu64',
  linkedinUrl: 'https://www.linkedin.com/in/devika-c-n',
  linkedinLabel: 'linkedin.com/in/devika-c-n',
  credlyUrl: 'https://www.credly.com/users/devika-c-n',
  credlyLabel: 'credly.com/users/devika-c-n',
  summaryParagraphs: [
    'I am a detail-oriented Computer Science and Engineering student at Adi Shankara Institute of Engineering and Technology (ASIET), affiliated with KTU, with hands-on experience spanning full-stack web development, Python engineering, and applied machine learning.',
    'Across four industrial training programs and internships — covering Generative AI & Cloud Computing, Web Development, MERN Full-Stack Development, and Data Science — and six academic and self-guided projects, I have worked with tools ranging from React, Flask, and FastAPI to TensorFlow, OpenCV, RAG pipelines, and Docker.',
    'I am seeking a Software Developer or Python Developer role where I can contribute to scalable, efficient, and impactful software solutions while continuing to grow alongside experienced engineering teams.',
  ],
};

export const HERO_METRICS = [
  { value: '6', label: 'Featured Projects' },
  { value: '4', label: 'Internships & Training' },
  { value: '4', label: 'Certifications' },
  { value: '7.4', label: 'B.Tech CSE CGPA' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ibm-bharatcares',
    role: 'Gen AI and Cloud Computing',
    organization: 'AICTE, BharatCares & IBM SkillsBuild',
    dates: 'Jun 2026 – Jul 2026',
    highlights: [
      'Gained practical knowledge of Generative AI and AI-powered application concepts through hands-on academic internship training with BharatCares and IBM SkillsBuild.',
      'Applied Prompt Engineering fundamentals to structure effective AI workflows and responses.',
      'Explored Cloud Computing fundamentals supporting modern software deployment and scalable applications.',
    ],
    technologies: ['Generative AI', 'Prompt Engineering', 'Cloud Computing'],
  },
  {
    id: 'codsoft',
    role: 'Web Development Intern',
    organization: 'CodeSoft (CodSoft)',
    dates: 'Jun 2026 – Jul 2026',
    highlights: [
      'Designed and developed responsive websites with clean layouts suited for multiple screen sizes.',
      'Created interactive user interfaces and implemented frontend functionalities using HTML, CSS, and JavaScript.',
      'Focused on improving website usability through structured UI behavior and clear navigation.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'ict-kerala',
    role: 'MERN Full Stack Development',
    organization: 'ICT Academy of Kerala',
    dates: 'Jun 2025 – Jul 2025',
    highlights: [
      'Developed responsive full-stack web applications and user-friendly interfaces using React.js and Node.js.',
      'Built REST APIs with Express.js to connect frontend interfaces with backend services.',
      'Managed structured application data and database workflows using MongoDB.',
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs'],
  },
  {
    id: 'facein',
    role: 'Data Science Intern',
    organization: 'Facein Technologies',
    dates: 'Jun 2024 – Jul 2024',
    highlights: [
      'Worked with Python libraries to clean, prepare, and structure datasets for analysis.',
      'Performed exploratory data analysis to inspect trends, distributions, and data quality.',
      'Implemented foundational machine learning algorithms to solve introductory predictive tasks.',
    ],
    technologies: ['Python', 'Data Cleaning', 'Exploratory Data Analysis', 'Machine Learning'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'multilingual-comm',
    title: 'Real Time Multilingual Communication Platform',
    guide: 'Guided by Dr. Suji Pramila R',
    dates: 'Jul 2026 – Present',
    category: 'Automation & Accessibility',
    shortDescription:
      'A multilingual communication platform enabling real-time chat, text and speech translation across English, Hindi, Tamil, and Malayalam, plus Indian Sign Language (ISL) recognition.',
    fullDescription: [
      'Designed to promote inclusive communication across linguistic and accessibility barriers.',
      'Supports text and speech translation across four languages: English, Hindi, Tamil, and Malayalam.',
      'Integrates real-time chat, speech recognition, text-to-speech synthesis, and Indian Sign Language (ISL) recognition.',
    ],
    techStack: ['Real-Time Chat', 'Speech Recognition', 'Text-to-Speech', 'ISL Recognition', 'Translation'],
    githubUrl: 'https://github.com/Devu64',
    demoUrl: null,
  },
  {
    id: 'lawlens',
    title: 'LawLens — AI-Powered Legal Document Assistant',
    guide: 'Self-Guided',
    dates: 'Dec 2026',
    category: 'AI & ML',
    shortDescription:
      'An AI-powered legal document assistant using RAG and ChromaDB to simplify legal document analysis and deliver context-based answers through an interactive chat interface.',
    fullDescription: [
      'Simplifies dense legal document review by retrieving relevant sections and generating context-aware responses.',
      'Built with a modern stack combining React on the frontend with FastAPI, Groq, Retrieval-Augmented Generation (RAG), and ChromaDB.',
      'Contributed directly to frontend engineering, including the interactive chat interface, document selection flow, and conversation management.',
    ],
    techStack: ['React', 'FastAPI', 'Groq', 'RAG', 'ChromaDB'],
    githubUrl: 'https://github.com/Devu64',
    demoUrl: null,
  },
  {
    id: 'ai-interview-coach',
    title: 'AI Interview Coach',
    guide: 'Self-Guided',
    dates: 'Jun 2026 – Jul 2026',
    category: 'Full-Stack',
    shortDescription:
      'A full-stack AI mock interview platform that generates role-specific questions, evaluates voice or text responses via the Gemini API, and ships containerized with Docker.',
    fullDescription: [
      'Generates role-specific interview questions tailored to candidate practice goals.',
      'Accepts both voice and text responses and delivers immediate structured feedback powered by the Gemini API.',
      'Includes secure user authentication and is containerized with Docker for streamlined cloud deployment.',
    ],
    techStack: ['Gemini API', 'Docker', 'User Auth', 'Voice & Text Input', 'Cloud Deployment'],
    githubUrl: 'https://github.com/Devu64',
    demoUrl: null,
  },
  {
    id: 'driveconnect',
    title: 'Smart Driver Booking and Management System — DriveConnect',
    guide: 'Self-Guided',
    dates: 'Dec 2026',
    category: 'Full-Stack',
    shortDescription:
      'A web application for coordinating driver bookings, availability, customer requests, alternative driver assignments, payments, and trip history.',
    fullDescription: [
      'Centralizes driver availability tracking, incoming customer booking requests, and automated or manual alternative driver assignments.',
      'Tracks payment records and complete trip history inside a structured SQLite database.',
      'Built end-to-end with HTML, CSS, JavaScript, Bootstrap, and Python Flask.',
    ],
    techStack: ['Python Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    githubUrl: 'https://github.com/Devu64',
    demoUrl: null,
  },
  {
    id: 'emotion-recommender',
    title: 'Emotion Based Music or Movie Recommendation System',
    guide: 'Guided by Dr. Sanjuna K.R',
    dates: 'Jan 2026 – Apr 2026',
    category: 'AI & ML',
    shortDescription:
      'An AI-powered recommendation engine that detects emotions through real-time facial expression recognition and suggests personalized music and movies matching the user’s mood.',
    fullDescription: [
      'Uses computer vision and deep learning with OpenCV, TensorFlow, and Keras to classify facial expressions in real time.',
      'Connects detected emotional states directly to personalized music and movie suggestions.',
      'Demonstrates applied integration of Python machine learning models with user-facing recommendation logic.',
    ],
    techStack: ['Python', 'OpenCV', 'TensorFlow', 'Keras'],
    githubUrl: 'https://github.com/Devu64',
    demoUrl: null,
  },
  {
    id: 'resume-analyzer',
    title: 'AI-Powered Resume Analyzer',
    guide: 'Guided by S Mohammed Shafeeq Hameed',
    dates: 'Academic Project',
    dateNote: 'Source resume lists placeholder date (Jan 2001); verify actual timeline.',
    category: 'Automation & Accessibility',
    shortDescription:
      'Automates resume screening and evaluates candidate skills against job requirements using AI and n8n workflow automation to streamline recruitment review.',
    fullDescription: [
      'Automates repetitive resume screening steps by comparing candidate skills directly against target job requirements.',
      'Built with AI analysis components orchestrated via n8n workflow automation.',
      'Helps streamline recruitment workflows by delivering faster, more structured resume evaluations.',
    ],
    techStack: ['AI', 'n8n Workflow Automation', 'Screening Automation'],
    githubUrl: 'https://github.com/Devu64',
    demoUrl: null,
  },
];

export const SKILLS: SkillItem[] = [
  // Languages
  {
    name: 'Python',
    category: 'Languages',
    evidence: ['Data Science Intern', 'DriveConnect', 'Emotion Recommendation System', 'Python Bootcamp'],
    mentionCount: 4,
  },
  {
    name: 'JavaScript',
    category: 'Languages',
    evidence: ['CodeSoft Internship', 'MERN Training', 'DriveConnect'],
    mentionCount: 3,
  },
  {
    name: 'Java',
    category: 'Languages',
    evidence: ['Professional Summary (Core Languages)'],
    mentionCount: 1,
  },
  {
    name: 'C',
    category: 'Languages',
    evidence: ['Resume Skills — Programming Languages'],
    mentionCount: 1,
  },
  {
    name: 'HTML & CSS',
    category: 'Languages',
    evidence: ['CodeSoft Internship', 'DriveConnect', 'Resume Skills'],
    mentionCount: 3,
  },

  // Frameworks & Web
  {
    name: 'React.js',
    category: 'Frameworks & Web',
    evidence: ['ICT Academy MERN Training', 'LawLens Legal Assistant'],
    mentionCount: 2,
  },
  {
    name: 'Node.js & Express.js',
    category: 'Frameworks & Web',
    evidence: ['ICT Academy MERN Training', 'REST APIs'],
    mentionCount: 2,
  },
  {
    name: 'Python Flask',
    category: 'Frameworks & Web',
    evidence: ['DriveConnect', 'Professional Summary'],
    mentionCount: 2,
  },
  {
    name: 'FastAPI',
    category: 'Frameworks & Web',
    evidence: ['LawLens Legal Assistant'],
    mentionCount: 1,
  },
  {
    name: 'Bootstrap',
    category: 'Frameworks & Web',
    evidence: ['DriveConnect'],
    mentionCount: 1,
  },
  {
    name: 'REST APIs',
    category: 'Frameworks & Web',
    evidence: ['ICT Academy MERN Training'],
    mentionCount: 1,
  },

  // Databases
  {
    name: 'MongoDB',
    category: 'Databases',
    evidence: ['ICT Academy MERN Training', 'Resume Skills'],
    mentionCount: 2,
  },
  {
    name: 'SQLite',
    category: 'Databases',
    evidence: ['DriveConnect', 'Resume Skills'],
    mentionCount: 2,
  },
  {
    name: 'PostgreSQL',
    category: 'Databases',
    evidence: ['Resume Skills — Databases'],
    mentionCount: 1,
  },
  {
    name: 'ChromaDB',
    category: 'Databases',
    evidence: ['LawLens Legal Assistant (RAG Vector Store)'],
    mentionCount: 1,
  },

  // AI & Data
  {
    name: 'Generative AI & Prompt Engineering',
    category: 'AI & Data',
    evidence: ['IBM SkillsBuild Internship', 'LawLens', 'AI Interview Coach'],
    mentionCount: 3,
  },
  {
    name: 'RAG & Groq',
    category: 'AI & Data',
    evidence: ['LawLens Legal Assistant'],
    mentionCount: 1,
  },
  {
    name: 'Gemini API',
    category: 'AI & Data',
    evidence: ['AI Interview Coach'],
    mentionCount: 1,
  },
  {
    name: 'TensorFlow & Keras',
    category: 'AI & Data',
    evidence: ['Emotion Recommendation System', 'Professional Summary'],
    mentionCount: 2,
  },
  {
    name: 'OpenCV',
    category: 'AI & Data',
    evidence: ['Emotion Recommendation System'],
    mentionCount: 1,
  },
  {
    name: 'Data Cleaning & EDA',
    category: 'AI & Data',
    evidence: ['Facein Technologies Internship', 'Resume Skills'],
    mentionCount: 2,
  },
  {
    name: 'n8n Workflow Automation',
    category: 'AI & Data',
    evidence: ['AI-Powered Resume Analyzer'],
    mentionCount: 1,
  },

  // Tools & Platforms
  {
    name: 'Docker',
    category: 'Tools & Platforms',
    evidence: ['AI Interview Coach (Cloud Deployment)'],
    mentionCount: 1,
  },
  {
    name: 'Cloud Computing Fundamentals',
    category: 'Tools & Platforms',
    evidence: ['IBM SkillsBuild & BharatCares Internship'],
    mentionCount: 1,
  },
  {
    name: 'Google Colab',
    category: 'Tools & Platforms',
    evidence: ['Resume Skills — Software'],
    mentionCount: 1,
  },
  {
    name: 'Visual Studio',
    category: 'Tools & Platforms',
    evidence: ['Resume Skills — Software'],
    mentionCount: 1,
  },
  {
    name: 'Android Development',
    category: 'Tools & Platforms',
    evidence: ['Resume Skills — Mobile Development'],
    mentionCount: 1,
  },
  {
    name: 'Windows 10 · MS Word · PowerPoint',
    category: 'Tools & Platforms',
    evidence: ['Resume Skills — OS & Software'],
    mentionCount: 1,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech, Computer Science and Engineering',
    institution: 'Adi Shankara Institute of Engineering and Technology (ASIET), Affiliated to KTU',
    dates: '2023 – Present',
    score: 'CGPA: 7.4',
    details: 'Alternate format lists 74.20 marks.',
  },
  {
    degree: 'Higher Secondary Education (Plus Two / 12th)',
    institution: 'MAMHSS, Kerala State Board',
    dates: '2022 – 2023',
    score: '96.00%',
  },
  {
    degree: 'Secondary Education (10th)',
    institution: 'Board listed as Other on academic portal resume',
    dates: 'Prior to 2022',
    score: '99.99%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Fundamentals of Artificial Intelligence',
    issuer: 'NPTEL',
  },
  {
    title: 'Python Bootcamp Certification',
  },
  {
    title: 'Project ASAP Certification',
  },
  {
    title: 'IBM SkillsBuild Academic Internship 2026 — Gen AI & Cloud Computing',
    issuer: 'AICTE & BharatCares',
  },
];

export const ACHIEVEMENTS: string[] = [
  'Participated in Brahma’25 – Blocknomics.',
  'Participated in Tink Her Hack organized by TinkerHub.',
  'Member of the Google Developer Student Club (GDSC).',
  'Member of the CSI Club.',
  'Served as an event volunteer for technical and academic activities.',
  'Active member of the NSS Unit during higher secondary education.',
  'Participated in an industrial visit to Softronics.',
];

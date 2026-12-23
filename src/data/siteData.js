export const heroPhrases = [
  'Full Stack Web Developer',
  'Problem Solver & Tech Enthusiast',
  'Building Real-World Web Applications'
];

export const aboutHighlights = [
  'I like interfaces that feel cinematic at first glance but stay simple to use.',
  'My best projects combine clear UI, strong logic, and visible real-world value.',
  'I build with a systems mindset: maintainable code, clean structure, and practical delivery.',
  'Every new project is a chance to improve design, deployment, and product thinking.'
];

export const portfolioSnapshot = [
  { label: 'Based in', value: 'Hyderabad, India' },
  { label: 'Focus', value: 'Full stack web projects' },
  { label: 'Current stage', value: 'B.Tech student' },
  { label: 'Goal', value: 'Build memorable products' }
];

export const skills = [
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Next.js']
  },
  {
    category: 'Core Skills',
    items: ['DSA', 'OS', 'OOPS', 'CN', 'DBMS']
  },
  {
    category: 'Backend',
    items: ['Express.js', 'FastAPI', 'Python', 'REST APIs']
  },
  {
    category: 'Database',
    items: ['MySQL', 'MongoDB']
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Docker', 'VS Code']
  },
  {
    category: 'Cloud & Deployment',
    items: ['Vercel', 'AWS', 'Render', 'Azure']
  }
];

export const projects = [
  {
    id: 'brief-ready',
    title: 'BriefReady',
    description:
      'An AI-powered Project Brief Review System for freelancers and small teams. It analyses a pasted client request before development starts, separates confirmed facts from assumptions, and produces an evidence-backed review, prioritised clarification questions, and an editable draft brief ready for PDF export.',
    tags: ['Python', 'React.js', 'FastAPI', 'Tailwind CSS', 'Google Gemini API'],
    github: 'https://github.com/shiva12pra/BriefReady',
    live: 'https://brief-ready-pi-gold.vercel.app/',
    featured: true
  },
  {
    id: 'Academic RAG Assistant',
    title: 'AI Study Assistant RAG',
    description: 'An AI-powered study assistant for engineering students that uses Retrieval-Augmented Generation (RAG) to answer questions from uploaded PDF documents using Google Gemini, LlamaIndex, ChromaDB, FastAPI, and React.js.',
    tags: ['React', 'RAG', 'Node.js', 'Tailwind CSS'],
    github: 'https://github.com/shiva12pra/ai-study-assistant-rag',
    live: 'https://ai-study-assistant-rag.vercel.app',
    featured: true
  },
  {
    id: 'wastewise-ai',
    title: 'WasteWiseAI',
    description:
      'Predictive & Demand-Driven Waste Collection: An AI-powered platform that predicts bin fill levels, prioritizes collection needs, and optimizes waste-collection routes using simulated IoT, GIS, and fleet data.',
    tags: ['React.js', 'TypeScript', 'Tailwind CSS', 'Leaflet (GIS Mapping)', 'Recharts (Data Visualization)'],
    github: 'https://github.com/shiva12pra/WastewiseAI',
    live: 'https://wastewise-ai-null.vercel.app/',
    featured: false
  },
  {
    id: 'Personal portfolio',
    title: 'Personal Portfolio Website',
    description: 'A personal portfolio website built using React.js to showcase projects, skills, and experience with a clean and responsive design.',
    tags: ['React.js', 'Node.js', 'CSS','HTML','JavaScript'],
    github: 'https://github.com/shiva12pra/FUTURE_FS_01',
    live: 'https://shivapradeep.vercel.app',
    featured: false
  }
];

export const resumeTimeline = [
  {
    year: '2022',
    title: '10th Standard (SSC)',
    institution: 'Sloka The School, Hyderabad',
    details: 'CGPA: 9.3/10.0',
    location: 'Hyderabad'
  },
  {
    year: '2022 - 2025',
    title: 'Polytechnic Diploma in Computer Science and Engineering',
    institution: 'Annamacharya Institute Of Technology And Sciences, Hyderabad',
    details: 'CGPA: 9.3/10.0',
    location: 'Hyderabad'
  },
  {
    year: '2025 - 2028 (ongoing)',
    title: 'B.Tech in Computer Science and Engineering',
    institution: 'Institute of Aeronautical Engineering, Hyderabad',
    details: 'CGPA: 8.2 / 10.0',
    location: 'Hyderabad'
  }
];

export const contactLinks = [
  { label: 'Email', value: 'mailto:shivapradeepnadikudi@gmail.com', icon: 'MdOutlineEmail' },
  { label: 'LinkedIn', value: 'https://www.linkedin.com/in/nadikudi-shiva-pradeep-42734a320', icon: 'MdOutlineWork' },
  { label: 'GitHub', value: 'https://github.com/shiva12pra', icon: 'MdOutlineCode' }
];

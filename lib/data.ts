export const OWNER = {
  name: 'Durgesh Dutt Sinha',
  title: 'AI/ML Engineer | MCA (AI & Machine Learning) Student',
  email: process.env.NEXT_PUBLIC_EMAIL || 'durgeshdsinha@gmail.com',
  phone: process.env.NEXT_PUBLIC_PHONE || '', // set NEXT_PUBLIC_PHONE to show it; empty hides the number
  location: 'Pune, Maharashtra, India',
  github: 'https://github.com/OxDurgeshxO',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/durgesh-dutt-s-4ba74924b',
  bio: 'MCA (AIML) student at Sri Balaji University, Pune. AI Program Fellow at UNLOX® & Be10x AI Cohort Member. Building AI applications, machine learning projects and full-stack web apps.',
}

export const SKILLS = [
  { name: 'System Architecture', level: 85, category: 'core' },
  { name: 'AI Engineering', level: 88, category: 'ai' },
  { name: 'Prompt Engineering', level: 90, category: 'ai' },
  { name: 'Autonomous AI Agents', level: 82, category: 'ai' },
  { name: 'Full-Stack Dev', level: 80, category: 'dev' },
  { name: 'AWS ML', level: 75, category: 'cloud' },
  { name: 'Python', level: 85, category: 'dev' },
  { name: 'TypeScript', level: 78, category: 'dev' },
  { name: 'React / Next.js', level: 80, category: 'dev' },
  { name: 'Data Analytics', level: 76, category: 'data' },
]

export const EXPERIENCE = [
  {
    role: 'AI Cohort Member',
    company: 'Be10x',
    period: 'May 2026 – Present',
    location: 'India',
    points: [
      'Built autonomous AI agents to optimize real-world workflows',
      'Developed full-stack AI product concepts from ideation to demo',
      'Utilized data analytics to derive and communicate actionable insights',
    ],
    color: '#6c63ff',
  },
  {
    role: 'AI Program Fellow',
    company: 'UNLOX®',
    period: 'Jun 2026 – Present',
    location: 'Maharashtra, India (Remote)',
    points: [
      'Hands-on end-to-end AI deployment pipelines',
      'Built and tested autonomous AI systems for industry use-cases',
      'Industry-level project execution under mentorship',
    ],
    color: '#f43f5e',
  },
  {
    role: 'Central Co-Ordination Team',
    company: 'School of Computer Studies – SBUP',
    period: 'Jan 2026',
    location: 'Pune',
    points: ['Volunteer at Freshers Central Coordination Team'],
    color: '#a855f7',
  },
]

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (AIML)',
    institution: 'Sri Balaji University, Pune',
    period: 'Jul 2025 – 2027 (Expected)',
    grade: 'Specialization: Artificial Intelligence & Machine Learning',
  },
  {
    degree: 'Bachelor of Computer Applications',
    institution: 'Sri Balaji University, Pune',
    period: 'Aug 2022 – Apr 2025',
    grade: 'Focus: AI, System Architecture, Prompt Engineering',
  },
]

export const CERTIFICATIONS = [
  { name: 'AWS Educate Emerging Talent Community Member', issuer: 'Amazon Web Services (AWS)', color: '#FF9900' },
  { name: 'AWS Educate Machine Learning Foundations', issuer: 'Amazon Web Services (AWS)', color: '#FF9900' },
]

export const VOLUNTEERING = [
  { role: 'Web Development Intern', org: 'InAmigos Foundation (IAF)', description: 'Built and maintained web pages for a non-profit organization.' },
]

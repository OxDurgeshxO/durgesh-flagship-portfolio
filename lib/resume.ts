/** The résumé, word for word as in public/resume.pdf. Change both together. The phone number is left off the site on purpose. */
import { OWNER } from '@/lib/data'

const GH = 'https://github.com/OxDurgeshxO'

export const RESUME = {
  headline: 'AI/ML Engineer | MCA (AI & Machine Learning) Student',
  summary:
    "MCA (Artificial Intelligence & Machine Learning) student at Sri Balaji University, Pune, graduating in 2027, looking for AI/ML engineering internships. I build and evaluate models with Python, PyTorch, scikit-learn and XGBoost, including an explainable churn model (0.870 ROC-AUC, SHAP), a tested engine that counts exercise reps and checks form from joint angles, and a real-time LLM voice assistant (Gemini Live API). I ship them as apps with FastAPI, Streamlit and React, and I'm comfortable with SQL, Docker, Git and automated testing.",
  education: [
    { what: 'Master of Computer Applications (MCA), AI & Machine Learning', where: 'Sri Balaji University, Pune', when: 'Jul 2025 – 2027 (Expected)' },
    { what: 'Bachelor of Computer Applications (BCA)', where: 'Sri Balaji University, Pune', when: 'Aug 2022 – Apr 2025', note: 'Focus: AI, System Architecture, Prompt Engineering' },
  ],
  skills: [
    ['Languages', 'Python, TypeScript, JavaScript, SQL, HTML5, CSS3, C/C++'],
    ['AI & Machine Learning', 'PyTorch, scikit-learn, XGBoost, Random Forest, SMOTE, SHAP, K-Means, DBSCAN, CNNs, Computer Vision (OpenCV), Pandas, NumPy, statistics, linear algebra'],
    ['Generative AI & LLMs', 'Gemini API, Gemini Live API, prompt engineering, prompt chaining, RAG, AI agents, multi-agent systems, MCP'],
    ['Web & Backend', 'React, Next.js, Node.js, FastAPI, REST APIs, WebSockets, Streamlit, Tailwind CSS'],
    ['Databases, Cloud & Tools', 'PostgreSQL (Neon), SQL query optimization, Drizzle ORM, Docker, Git, GitHub, GitHub Actions (CI), pytest, Cloudflare Pages, Vercel'],
    ['Engineering Practices', 'Code review, technical documentation, root cause analysis, unit testing'],
  ],
  projects: [
    {
      name: 'Bank Churn Prediction Studio – Explainable ML Dashboard', code: `${GH}/bank-churn-prediction-studio`, demo: 'https://bank-churn-prediction-studio-mrl8whyxpnhkyfvfwmtqwq.streamlit.app/',
      tech: 'Python, scikit-learn, XGBoost, SMOTE, SHAP, Streamlit, GitHub Actions',
      points: [
        'Trained and benchmarked XGBoost, Gradient Boosting, Random Forest (class-balanced and SMOTE) and logistic regression on 10,000 bank customer records; the chosen Gradient Boosting model reached 87.05% accuracy and 0.870 ROC-AUC on a stratified test split.',
        'Built a Streamlit dashboard with per-customer SHAP explanations and a retention-campaign ROI simulator on a saved scikit-learn pipeline.',
      ],
    },
    {
      name: 'AI Gym & Fitness Platform – Rep Counting & Form Checks', code: `${GH}/fitness-platform-architecture`,
      tech: 'Next.js, React, TypeScript, Tailwind CSS, Node.js test runner, GitHub Actions',
      points: [
        'Built a TypeScript library that works out 3D joint angles from body landmark points and uses state machines to count squat, push-up and Romanian deadlift reps and flag form faults with cues.',
        'Built a Next.js demo app with a calorie and macro planner, heart-rate zones, an exercise library and a rule-based coach, backed by 43 automated tests; live camera pose detection is the planned next step.',
      ],
    },
    {
      name: 'J.A.R.V.I.S. – Real-Time Multimodal AI Voice Assistant', code: `${GH}/jarvis-realtime-assistant`, demo: 'https://jarvis-assistant.durgeshdsinha.workers.dev/',
      tech: 'Python, FastAPI, WebSockets, React, TypeScript, Gemini API, Gemini Live API, Web Speech API, Cloudflare Workers',
      points: [
        'Built a React and TypeScript voice mode that streams 16 kHz microphone audio over a WebSocket to the Gemini Live API and plays the spoken replies, using single-use access tokens from a Cloudflare Worker.',
        'Built a FastAPI backend that streams Gemini text chat over WebSockets, and added browser speech input and spoken replies for public visitors with the Web Speech API.',
        'Added a pytest latency smoke test that fails if the 95th-percentile health-check response time goes above 250 ms.',
      ],
    },
    {
      name: 'MarketMatch-AI – Customer Segmentation & Lookalike Analytics', code: `${GH}/MarketMatch-AI`, demo: 'https://marketmatch-ai.durgeshdsinha.workers.dev/',
      tech: 'Python, scikit-learn, Pandas, NumPy, Streamlit, Plotly, Joblib',
      points: ['Built an end-to-end unsupervised ML pipeline on 4,000 retail customer records using RFM (Recency, Frequency, Monetary) features.'],
    },
    {
      name: 'RoleRadar – AI Resume Analyzer & Career Intelligence Platform', code: `${GH}/RoleRadar`, demo: 'https://roleradar.durgeshdsinha.workers.dev',
      tech: 'Next.js, React, TypeScript, Drizzle ORM, PostgreSQL (Neon), Tailwind CSS, unpdf, mammoth',
      points: [
        'Built a full-stack platform that parses PDF and DOCX resumes and scores their fit against 16 tech roles or a pasted job description.',
        'Implemented a rule-based 8-point ATS readiness check, keyword extraction and week-by-week skill roadmaps, with results stored through Drizzle ORM.',
      ],
    },
  ],
  experience: [
    { what: 'AI Program Fellow, UNLOX (Remote)', when: 'Jun 2026 – Present', points: ['Built and tested containerized AI deployment pipelines and evaluated autonomous AI agent workflows and machine learning models under technical mentorship.'] },
    { what: 'AI Cohort Member, Be10x (India)', when: 'May 2026 – Present', points: ['Built prompt-chaining workflows and full-stack AI prototypes for practical productivity automation.'] },
    { what: 'Web Development Intern, InAmigos Foundation (IAF) (Remote)', when: 'Jun 2026', points: ['Built a one-page 3D website about the foundation with React, TypeScript, Vite and Three.js, with a simpler version of the hero scene for small screens and reduced motion.'] },
    { what: 'Central Co-ordination Team Member, School of Computer Studies, Sri Balaji University, Pune', when: 'Jan 2026', points: [] },
  ],
  certifications: 'AWS Educate Machine Learning Foundations and AWS Educate Emerging Talent Community Member, Amazon Web Services (AWS)',
} satisfies {
  headline: string
  summary: string
  education: { what: string; where: string; when: string; note?: string }[]
  skills: string[][]
  projects: { name: string; code: string; demo?: string; tech: string; points: string[] }[]
  experience: { what: string; when: string; points: string[] }[]
  certifications: string
}

/** The text behind every "Copy summary" button, so the three of them cannot drift apart. */
export const COPY_SUMMARY = `${OWNER.name} | ${RESUME.headline}
${RESUME.summary}
Email: ${OWNER.email} | GitHub: ${OWNER.github} | LinkedIn: ${OWNER.linkedin}`

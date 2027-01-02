export interface ArchitectureNode {
  name: string;
  type: 'client' | 'service' | 'engine' | 'storage' | 'external';
  description: string;
}

export interface TechnicalTradeoff {
  decision: string;
  chosen: string;
  alternative: string;
  rationale: string;
}

/** Drawing on the project's card: see components/world/art.ts */
export type ArtKind = 'roc' | 'match' | 'voice' | 'cluster' | 'pixels' | 'joint';

export interface CaseStudy {
  slug: string;
  /** Short name, one fact and drawing for the 3D cards and the project rows. */
  card: { title: string; fact: string; art: ArtKind };
  title: string;
  tagline: string;
  category: string;
  badge: string;
  role: string;
  contribution: string;
  timeline: string;
  githubUrl: string;
  demoUrl?: string;
  accent: string;
  overview: string;
  problem: string;
  targetUsers: string[];
  metrics: { label: string; value: string; detail: string }[];
  technologies: { name: string; category: string }[];
  architecture: {
    summary: string;
    nodes: ArchitectureNode[];
    dataFlowSteps: string[];
    diagramAscii?: string;
  };
  tradeoffs: TechnicalTradeoff[];
  failureHandling: string[];
  securityPrivacy: string[];
  resultsAndImpact: string[];
  limitations: string[];
  futureRoadmap: string[];
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  'bank-churn': {
    slug: 'bank-churn',
    card: { title: 'Bank Churn Studio', fact: '0.870 ROC-AUC on 2,000 test customers', art: 'roc' },
    contribution: 'Trained and compared five models on the same split, saved the chosen one with its preprocessing as one pipeline, and built the Streamlit app with a reason for every score and a campaign simulator.',
    title: 'Bank Churn Studio',
    tagline: 'Churn Prediction with a Reason for Every Score',
    category: 'Machine Learning',
    badge: 'Live Demo',
    role: 'Solo Developer',
    timeline: 'August 2026 – Present',
    githubUrl: 'https://github.com/OxDurgeshxO/bank-churn-prediction-studio',
    demoUrl: 'https://bank-churn-prediction-studio-mrl8whyxpnhkyfvfwmtqwq.streamlit.app/',
    accent: '#34d399',
    overview:
      'Estimates which bank customers may leave, shows what pushed each score up or down, and tests what a retention campaign could return. A learning project on a public dataset of 10,000 customers.',
    problem:
      'A bank can offer a customer a reason to stay, but only if it knows who is likely to leave. A score alone is hard to act on, so the person using it also needs to see why it is high.',
    targetUsers: [
      'Retention teams who need a reason next to every score',
      'Students who want to see five models compared fairly on the same data',
    ],
    metrics: [
      { label: 'Test ROC-AUC', value: '0.870', detail: 'Gradient Boosting, on 2,000 customers it never saw' },
      { label: 'Accuracy', value: '87.05%', detail: 'Guessing that nobody leaves scores 79.65%' },
      { label: 'Cross-validation', value: '0.862', detail: 'Average ROC-AUC over five folds' },
      { label: 'Models compared', value: '5', detail: 'Same split and same preprocessing for each' },
    ],
    technologies: [
      { name: 'Python', category: 'Language' },
      { name: 'scikit-learn', category: 'Machine Learning' },
      { name: 'XGBoost', category: 'Machine Learning' },
      { name: 'SMOTE', category: 'Class Balancing, Compared' },
      { name: 'SHAP', category: 'Explanations' },
      { name: 'Streamlit', category: 'Web App' },
      { name: 'GitHub Actions', category: 'CI' },
    ],
    architecture: {
      summary:
        'One training script compares five models and saves the chosen one together with its preprocessing. The Streamlit app loads that single file, scores a customer and explains the score.',
      nodes: [
        { name: 'Preprocessing', type: 'engine', description: 'Scales the numbers and one-hot encodes country and gender.' },
        { name: 'Model comparison', type: 'engine', description: 'Gradient Boosting, XGBoost, two Random Forests and logistic regression, with five-fold cross-validation.' },
        { name: 'Saved pipeline', type: 'storage', description: 'The chosen model and its preprocessing in one file, so the app cannot prepare data differently.' },
        { name: 'SHAP explainer', type: 'engine', description: 'Charts the eight details that moved this score the most.' },
        { name: 'Streamlit app', type: 'client', description: 'Single customer score, campaign simulator, data charts and results by group.' },
      ],
      dataFlowSteps: [
        'The data is split once: 8,000 customers to train on and 2,000 to test on, with the same share of leavers in both.',
        'Five models are trained and compared with five-fold cross-validation.',
        'The chosen model and its preprocessing are saved together as one pipeline.',
        'The app loads that pipeline, scores a customer and explains the score.',
      ],
      diagramAscii: '[10,000 customers] -> [Train 8,000 / Test 2,000] -> [Five models] -> [Saved pipeline] -> [App: score + SHAP reasons]',
    },
    tradeoffs: [
      {
        decision: 'Where to cut the score',
        chosen: 'Flag a customer at 0.27 risk or more',
        alternative: 'The default cut-off of 0.5',
        rationale: 'It gave the best balance of precision and recall on held-out training data. The test customers were not used to choose it.',
      },
      {
        decision: 'How to explain a score',
        chosen: 'SHAP values for each customer',
        alternative: 'One importance chart for the whole model',
        rationale: 'Two customers with the same score can have different reasons for it.',
      },
    ],
    failureHandling: [
      'The campaign simulator counts only customers who were really going to leave, using the precision measured on the test set.',
      'The demo sleeps when nobody uses it. A button on its page wakes it, which can take a minute.',
    ],
    securityPrivacy: [
      'The data is a public practice dataset, not customers of a real bank.',
      'The project is for learning and not for real decisions about people.',
    ],
    resultsAndImpact: [
      '0.870 ROC-AUC and 87.05% accuracy on 2,000 test customers.',
      'At the 0.27 cut-off it finds 68% of the customers who left, and 59% of the customers it flags did leave.',
      'Gradient Boosting and XGBoost are level: the gap between them is smaller than the spread between folds.',
    ],
    limitations: [
      'It wrongly flags women nearly twice as often as men, and finds only 1 in 5 leavers under 35.',
      'The model was first picked for its test score, so 0.870 may be slightly optimistic.',
      'Campaign cost, customer value and success rate are assumptions the user sets.',
    ],
    futureRoadmap: [
      'Pick the model by cross-validation alone, then test it once.',
      'Try a separate cut-off for each age group and compare the errors.',
    ],
  },

  roleradar: {
    slug: 'roleradar',
    card: { title: 'RoleRadar', fact: 'Résumé against 16 tech roles', art: 'match' },
    contribution: "Architected the Next.js full-stack platform, deterministic ATS keyword parsing engine, and scoring rules. Designed Drizzle ORM schemas and interactive ATS feedback UI.",
    title: 'RoleRadar',
    tagline: 'Resume to Role Matching with Skill Gap Analysis',
    category: 'Full Stack & Career Tech',
    badge: 'Live Demo',
    role: 'Solo Developer',
    timeline: 'July 2026 – Present',
    githubUrl: 'https://github.com/OxDurgeshxO/RoleRadar',
    demoUrl: 'https://roleradar.durgeshdsinha.workers.dev',
    accent: '#a78bfa',
    overview:
      'RoleRadar checks a resume against 16 tech roles or a pasted job description, shows which skills match and which are missing, runs eight ATS readiness checks and drafts a week-by-week learning plan. Scoring is rule-based.',
    problem:
      'Applicants cannot tell how well a resume matches a role or a job posting, or which skills are missing.',
    targetUsers: [
      'Students and job seekers applying for tech roles',
      'Developers tailoring a resume to a specific job description',
    ],
    metrics: [
      { label: 'Role Benchmarks', value: '16 Tech Roles', detail: 'Required skills listed per role' },
      { label: 'ATS Readiness', value: '8-Point Audit', detail: 'Structure and content checks with a tip per failure' },
      { label: 'Storage', value: 'Dual-Mode', detail: 'In-memory fallback when PostgreSQL is unreachable' },
      { label: 'Scoring', value: 'Rule-Based', detail: 'Skill overlap, traceable to specific skills' },
    ],
    technologies: [
      { name: 'Next.js 16.2', category: 'Framework' },
      { name: 'React 19', category: 'Frontend' },
      { name: 'TypeScript 5.9', category: 'Language' },
      { name: 'Drizzle ORM', category: 'Database Layer' },
      { name: 'PostgreSQL (Neon)', category: 'Database' },
      { name: 'Tailwind CSS v4', category: 'Styling' },
      { name: 'unpdf & mammoth', category: 'Document Ingestion' },
    ],
    architecture: {
      summary:
        'Next.js API routes run a rule-based scoring pipeline and save results to PostgreSQL, with an in-memory store as fallback.',
      nodes: [
        { name: 'Multi-Format Parser', type: 'service', description: 'Extracts clean UTF-8 text from PDF, DOCX, TXT, and Markdown.' },
        { name: 'Taxonomy Engine', type: 'engine', description: 'Tokenizes and maps candidate keywords against canonical skill trees.' },
        { name: '8-Point ATS Evaluator', type: 'engine', description: 'Validates section structure, metric density, and action verbs.' },
        { name: 'Roadmap Builder', type: 'service', description: 'Turns missing skills into a week-by-week learning plan.' },
        { name: 'Dual-Mode Persistence', type: 'storage', description: 'Drizzle ORM + Neon PostgreSQL with instant in-memory fallback.' },
      ],
      dataFlowSteps: [
        'User uploads resume document (.pdf / .docx) or pastes text directly.',
        'The server extracts text from the file and enforces size and length limits.',
        'Keyword normalizer matches terms against the 16-role benchmark or user-supplied custom Job Description.',
        'Rule-based scoring computes role fit and runs the ATS readiness checks.',
        'Missing skills are turned into a week-by-week learning roadmap.',
        'Result stored to PostgreSQL via Drizzle; if offline or timeout, transparently persists to in-memory session store.',
      ],
      diagramAscii: `
[Resume Upload (PDF/DOCX)] ──> [Parser & Sanitizer]
                                     │
                                     ▼
                            [Skill Normalizer]
                                     │
                 ┌───────────────────┴───────────────────┐
                 ▼                                       ▼
        [16 Curated Benchmarks]                 [Custom JD Parser]
                 │                                       │
                 └───────────────────┬───────────────────┘
                                     ▼
                          [8-Point ATS Scorer]
                                     │
                                     ▼
                           [Roadmap Builder]
                                     │
                                     ▼
                      [Dual-Mode Storage Engine]
                      ├── Primary: Neon PostgreSQL
                      └── Fallback: In-Memory Store
      `,
    },
    tradeoffs: [
      {
        decision: 'Relational PostgreSQL vs Document NoSQL Store',
        chosen: 'PostgreSQL (Neon Serverless) via Drizzle ORM',
        alternative: 'MongoDB / DynamoDB',
        rationale:
          'Roles and saved analyses fit a relational schema, and Drizzle gives typed queries.',
      },
      {
        decision: 'Deterministic Scoring vs Pure LLM Scoring',
        chosen: 'Deterministic rules',
        alternative: '100% Pure LLM Evaluation Prompt',
        rationale:
          'The same resume always gets the same score, and every point can be traced to a skill.',
      },
    ],
    failureHandling: [
      'In-memory fallback: if PostgreSQL is unreachable (5 second connection timeout), results are kept in an in-memory store.',
      'Unreadable files: corrupted, protected or image-only files return an error that asks the user to paste the text.',
    ],
    securityPrivacy: [
      'Input limits: 5 MB maximum file size and 25,000 characters of resume text.',
      'Resume text is saved with each analysis. There is no automatic redaction of personal details.',
    ],
    resultsAndImpact: [
      'Scores a resume against 16 role profiles or a pasted job description.',
      'Deployed publicly on Cloudflare Workers (OpenNext), with Cloudflare KV storage.',
      'CI runs lint, typecheck, tests and build.',
    ],
    limitations: [
      'Multi-column visual resume tables with complex nested graphics may require manual text verification.',
      'Currently tailored to software, cloud, and data/AI engineering domains.',
    ],
    futureRoadmap: [
      'Direct PDF export with ATS-validated single-column typography templates.',
      'Gemini Live voice interview simulation based on generated skill gaps.',
    ],
  },

  fittrack: {
    slug: 'fittrack',
    card: { title: 'FitTrack', fact: 'Rep counting from joint angles', art: 'joint' },
    contribution: 'Built the web demo and the rep counting library, including the joint angle math and the state machine that counts a rep.',
    title: 'FitTrack Fitness App',
    tagline: 'Web Demo and a Tested Rep Counting Library',
    category: 'Full Stack & Fitness',
    badge: 'Prototype',
    role: 'Developer',
    timeline: 'August 2026 – Present',
    githubUrl: 'https://github.com/OxDurgeshxO/fitness-platform-architecture',
    demoUrl: 'https://fitness-coach.durgeshdsinha.workers.dev/',
    accent: '#fb7185',
    overview:
      "A front-end demo of a fitness app with a calorie planner, heart rate zones and an exercise guide, plus a tested TypeScript library that counts reps from body landmarks. The two are not connected yet, and the demo's pose data is sample data.",
    problem:
      'Counting reps from body landmarks sounds simple, but noisy angles near a threshold can count one rep twice. The counting rules need to be clear and testable.',
    targetUsers: [
      'People planning calories and training heart rate zones',
      'Developers who want rep counting logic they can read and test',
    ],
    metrics: [
      { label: 'Status', value: 'Prototype', detail: 'Front end only, with no backend' },
      { label: 'Rep Counters', value: '3 Exercises', detail: 'Squats, push-ups and Romanian deadlifts' },
      { label: 'Calorie Floor', value: '1200 kcal', detail: 'The planner never suggests less' },
      { label: 'Data', value: 'Not Saved', detail: 'Nothing you enter is stored or sent' },
    ],
    technologies: [
      { name: 'Next.js 16', category: 'Framework' },
      { name: 'React 19', category: 'Frontend' },
      { name: 'TypeScript', category: 'Language' },
      { name: 'Tailwind CSS', category: 'Styling' },
      { name: 'pnpm workspaces', category: 'Monorepo' },
    ],
    architecture: {
      summary:
        'A static Next.js app for the demo, next to separate TypeScript packages for joint angles, rep counting and workout sessions.',
      nodes: [
        { name: 'Web Demo', type: 'client', description: 'Calorie planner, heart rate zones, exercise list and a coach with prepared answers.' },
        { name: 'Joint Angles', type: 'engine', description: 'Calculates the angle at a joint from three body landmarks.' },
        { name: 'Rep Counter', type: 'engine', description: 'Moves between phases of an exercise and counts completed reps.' },
        { name: 'Workout Session', type: 'service', description: 'Groups reps into sets and sessions.' },
      ],
      dataFlowSteps: [
        'The library receives body landmarks as input.',
        'Three landmarks give the angle at a joint, such as the knee.',
        'The angle moves a state machine between the top and bottom of the exercise.',
        'A rep is counted when the full movement is complete.',
      ],
      diagramAscii: '[Body Landmarks] -> [Joint Angle] -> [Phase State Machine] -> [Rep Count]',
    },
    tradeoffs: [
      {
        decision: 'Angle rules vs a trained classifier',
        chosen: 'Angle rules',
        alternative: 'A model that classifies video clips',
        rationale: 'Rules can be read, tested and adjusted per exercise, and they need no training data.',
      },
    ],
    failureHandling: [
      'The calorie planner keeps targets at or above 1200 kcal.',
      'The demo coach checks for warning signs such as chest pain before anything else.',
    ],
    securityPrivacy: [
      'There is no backend. Everything in the demo runs in the browser.',
      'The camera view only shows your own video. Nothing is recorded or sent.',
    ],
    resultsAndImpact: [
      'Live demo on Cloudflare Workers.',
      'Rep counting and workout sessions are covered by automated tests.',
    ],
    limitations: [
      'No pose detection: reps, angle and accuracy in the demo are sample values.',
      'Heart rate, leaderboard and badges are sample data.',
      'The rep counting library is not connected to the web app yet.',
    ],
    futureRoadmap: [
      'Connect a pose detection model to the rep counting library.',
      'Measure its speed and accuracy on real videos.',
    ],
  },

  'marketmatch-ai': {
    slug: 'marketmatch-ai',
    card: { title: 'MarketMatch-AI', fact: '4,000 synthetic customers, grouped', art: 'cluster' },
    contribution: "Designed the RFM feature extraction pipeline, K-Means and DBSCAN clustering models in Python, PCA 2D/3D projection, and interactive Streamlit UI.",
    title: 'MarketMatch-AI',
    tagline: 'Customer Segmentation and Lookalike Search on Synthetic Data',
    category: 'Applied AI & Customer Intelligence',
    badge: 'Live Demo',
    role: 'ML Developer',
    timeline: 'July 2026 – Present',
    githubUrl: 'https://github.com/OxDurgeshxO/MarketMatch-AI',
    demoUrl: 'https://marketmatch-ai.durgeshdsinha.workers.dev/',
    accent: '#f43f5e',
    overview:
      'A customer segmentation app that groups 4,000 synthetic customer records by recency, frequency and spend, using K-Means (K=5), Gaussian Mixture Models (GMM) and DBSCAN.',
    problem:
      'Retail organizations frequently execute uniform marketing campaigns that burn capital on inactive customers while failing to nurture high-spending VIPs. High-dimensional transaction logs contain non-linear spend distributions and extreme outliers that distort traditional segmentation.',
    targetUsers: [
      'E-Commerce Growth Marketing Managers allocating campaign spend across Meta and Google Ads',
      'Retention Leads designing automated win-back and loyalty VIP discount campaigns',
      'Data Analysts modeling customer lifetime value (CLV) and churn probabilities',
    ],
    metrics: [
      { label: 'Customer Cohort', value: '4,000 Records', detail: 'Synthetic data created for this project' },
      { label: 'Cluster Quality', value: '0.507 Silhouette', detail: 'K-Means at K=5, on the synthetic data' },
      { label: 'Audience Export', value: '1-Click CSV', detail: 'Download the labelled customers' },
      { label: 'Methods', value: '3 Algorithms', detail: 'K-Means, GMM and DBSCAN' },
    ],
    technologies: [
      { name: 'Python 3.11', category: 'Language' },
      { name: 'Scikit-Learn', category: 'Machine Learning' },
      { name: 'Streamlit', category: 'Interactive Dashboard' },
      { name: 'Plotly 3D', category: 'Visualization' },
      { name: 'Pandas & NumPy', category: 'Data Engineering' },
      { name: 'Joblib', category: 'Model Serialization' },
    ],
    architecture: {
      summary:
        'An end-to-end unsupervised pipeline combining log-normal transformation, multi-algorithm clustering (K-Means, GMM, DBSCAN), and a nearest-neighbor lookalike recommendation engine with 3D interactive Plotly visualization.',
      nodes: [
        { name: 'RFM Feature Transformer', type: 'engine', description: 'Computes Recency, Frequency, and Monetary metrics with log1p scaling.' },
        { name: 'K-Means Clusterer (K=5)', type: 'engine', description: 'Segments users into Champions, Regulars, Potential, At-Risk, and Lost.' },
        { name: 'Gaussian Mixture Model', type: 'engine', description: 'Outputs soft probabilistic membership confidence percentages.' },
        { name: 'DBSCAN Anomaly Detector', type: 'engine', description: 'Flags spending whales and fraud anomalies in spatial density space.' },
        { name: 'k-NN Lookalike Engine', type: 'service', description: 'Calculates cosine similarity to match new leads to top cohorts.' },
      ],
      dataFlowSteps: [
        'Customer records are loaded from the bundled data or an uploaded CSV.',
        'Recency, frequency and monetary value describe each customer.',
        'Log1p scaling and StandardScaler normalize skewed monetary distributions.',
        'K-Means (K=5) groups customers into 5 personas.',
        'GMM computes soft cluster assignment probabilities; DBSCAN separates high-value outliers.',
        'Interactive Streamlit studio renders 3D Plotly visual coordinates and ROI marketing simulators.',
      ],
      diagramAscii: `
[Raw Transactions CSV] ──> [RFM Calculation Engine]
                                   │
                                   ▼
                         [Log1p & StandardScaler]
                                   │
              ┌────────────────────┼────────────────────┐
              ▼                    ▼                    ▼
     [K-Means Clusterer]     [GMM Soft Prob]     [DBSCAN Anomalies]
              │                    │                    │
              └────────────────────┬────────────────────┘
                                   ▼
                 [k-NN Lookalike Audience Engine]
                                   │
                                   ▼
          [Streamlit 3D Studio + 1-Click Meta/Google CSV]
      `,
    },
    tradeoffs: [
      {
        decision: 'Log-Normal Transformation vs Raw Standardization',
        chosen: 'np.log1p + StandardScaler',
        alternative: 'Raw StandardScaler only',
        rationale:
          'E-Commerce monetary spend follows a heavy power-law distribution. Standardizing raw data without log transformation compresses 95% of customers into an overlapping cluster due to extreme high spenders. Log scaling creates a Gaussian distribution ideal for distance-based clustering.',
      },
      {
        decision: 'K-Means + GMM Hybrid vs Single Clustering Model',
        chosen: 'Dual Unsupervised Model Suite',
        alternative: 'K-Means Only',
        rationale:
          'K-Means assigns hard boundaries, which can misclassify borderline users. GMM delivers soft probability percentages (e.g. 70% Champion, 30% Loyal Regular), enabling precise budget weighting for ad campaigns.',
      },
    ],
    failureHandling: [
      'If the dataset is missing, the app shows an error message instead of an empty dashboard.',
    ],
    securityPrivacy: [
      'The bundled data is synthetic, so it contains no real customers.',
      'The hosted demo runs in the browser with stlite.',
    ],
    resultsAndImpact: [
      'Five readable customer personas, with a silhouette score of 0.507.',
      'CSV export of the results.',
    ],
    limitations: [
      'Results come from synthetic data and have not been tested on real customers.',
      'Does not incorporate qualitative customer review sentiment.',
    ],
    futureRoadmap: [
      'Transformer-based sequential transaction modeling (Next-Basket Prediction).',
      'Automated Shopify & WooCommerce API webhook connectors.',
    ],
  },

  'jarvis-realtime-assistant': {
    slug: 'jarvis-realtime-assistant',
    card: { title: 'J.A.R.V.I.S.', fact: 'Voice assistant in the browser', art: 'voice' },
    contribution: "Built the React cockpit, voice input and spoken replies in the browser, a Cloudflare token proxy for owner-only Gemini Live voice, and a FastAPI WebSocket backend for local Gemini text chat.",
    title: 'jarvis-realtime-assistant',
    tagline: 'Browser Voice Assistant with a Sci-Fi Cockpit',
    category: 'Browser Voice AI',
    badge: 'Voice Assistant',
    role: 'Creator',
    timeline: 'August 2026 - Present',
    githubUrl: 'https://github.com/OxDurgeshxO/jarvis-realtime-assistant',
    demoUrl: 'https://jarvis-assistant.durgeshdsinha.workers.dev/',
    accent: '#38bdf8',
    overview:
      'A voice and text assistant with a sci-fi cockpit. Speech recognition and spoken replies run through the browser. It answers simple commands itself, looks up facts on Wikipedia and sends open questions to a public AI text service. An optional FastAPI backend adds Gemini text chat for local use.',
    problem:
      'Talking to an AI model by voice needs speech recognition, a language model and speech synthesis working as one conversation.',
    targetUsers: [
      'Developers exploring voice interfaces for language models',
      'People who want a voice assistant with a visual interface',
    ],
    metrics: [
      { label: 'Voice', value: 'Web Speech API', detail: 'Speech input and spoken replies in the browser' },
      { label: 'Open Questions', value: 'Pollinations AI', detail: 'Free public text service' },
      { label: 'Facts', value: 'Wikipedia', detail: 'Looked up from the browser' },
      { label: 'Owner-Only Voice', value: 'Gemini Live', detail: 'Through a Cloudflare token proxy' },
    ],
    technologies: [
      { name: 'React & TypeScript', category: 'Frontend' },
      { name: 'Web Speech API', category: 'Voice Input and Output' },
      { name: 'Gemini Live', category: 'Owner-Only Voice' },
      { name: 'Cloudflare Workers', category: 'Hosting and Token Proxy' },
      { name: 'FastAPI', category: 'Optional Local Backend' },
      { name: 'WebSockets', category: 'Local Text Chat' },
      { name: 'Python 3.11', category: 'Backend Language' },
    ],
    architecture: {
      summary:
        'The browser handles speech, commands and lookups by itself. The FastAPI backend is optional and runs only on the local machine.',
      nodes: [
        { name: 'React Client', type: 'client', description: 'Listens, speaks the reply and draws the cockpit.' },
        { name: 'Command Handler', type: 'engine', description: 'Answers simple commands such as arithmetic in the browser.' },
        { name: 'Wikipedia', type: 'external', description: 'Answers factual questions.' },
        { name: 'Pollinations AI', type: 'external', description: 'Answers open questions, using the recent chat.' },
        { name: 'FastAPI Backend', type: 'service', description: 'Optional Gemini text chat over a WebSocket, for local use only.' },
      ],
      dataFlowSteps: [
        'The visitor types a question or speaks it.',
        'The browser turns speech into text.',
        'Simple commands are answered in the browser.',
        'Factual questions go to Wikipedia, and open questions go to Pollinations AI.',
        'The reply appears in the chat, and the browser can read it aloud.',
      ],
      diagramAscii: '[Voice or Text] -> [Browser Commands] -> [Wikipedia or Pollinations AI] -> [Chat and Spoken Reply]',
    },
    tradeoffs: [
      {
        decision: 'Browser Speech vs Speech Models on a Server',
        chosen: 'Web Speech API',
        alternative: 'Whisper and Edge-TTS on a Python backend',
        rationale: 'The live site needs no server or API key. An earlier version ran Whisper and Edge-TTS on the backend; both were removed because the site did not use them.',
      },
      {
        decision: 'WebSocket vs HTTP for Local Chat',
        chosen: 'WebSocket',
        alternative: 'HTTP requests',
        rationale: 'The reply is sent piece by piece as Gemini writes it.',
      },
    ],
    failureHandling: [
      'The backend answers a bad message with an error and keeps the connection open.',
      'Backend requests to Gemini time out after 10 seconds.',
    ],
    securityPrivacy: [
      'Device details are sent with a question only when the question is about the device.',
      'The backend has no login, so it is for local use only.',
    ],
    resultsAndImpact: [
      'Ask by voice or text, and hear the reply.',
      'The live site works without an account or an API key.',
      'Public repository with a backend test suite running in CI.',
    ],
    limitations: [
      'Voice input depends on the browser, because not every browser supports speech recognition.',
      'The live site does not use Gemini for visitors. Gemini Live voice is for the owner only.',
    ],
    futureRoadmap: [
      'Local on-device speech recognition running via WebAssembly/WebGPU.',
    ],
  },
  'cnn-streamlit': {
    slug: 'cnn-streamlit',
    card: { title: 'CNN classifier', fact: '89.3% test accuracy, Fashion-MNIST', art: 'pixels' },
    contribution: "Trained a custom TensorFlow/Keras CNN on Fashion-MNIST, exported the weights to NumPy, and built a Streamlit app that runs the forward pass in the browser.",
    title: 'CNN-STREAMLIT',
    tagline: 'Fashion-MNIST Image Classifier with 89.3% Test Accuracy',
    category: 'Computer Vision & Deep Learning',
    badge: 'TensorFlow/Keras Vision',
    role: 'Deep Learning Engineer',
    timeline: 'July 2026 - Present',
    githubUrl: 'https://github.com/OxDurgeshxO/CNN-STREAMLIT',
    demoUrl: 'https://cnn-fashion-classifier.durgeshdsinha.workers.dev',
    accent: '#ec4899',
    overview:
      'A deep learning Convolutional Neural Network (CNN) built with TensorFlow/Keras and trained on the Fashion-MNIST dataset, achieving 89.3% test accuracy. The Streamlit classifier runs fully in the browser (stlite on Cloudflare Workers) using a pure NumPy forward pass.',
    problem:
      'Traditional machine learning classifiers struggle with image pixel data due to lack of spatial invariance and inability to capture hierarchical edge features. Deep learning models often remain locked in notebooks without an accessible interactive interface for non-technical verification.',
    targetUsers: [
      'Computer vision students and researchers studying CNN architecture design',
      'Retail catalog managers categorizing fashion apparel imagery automatically',
      'ML engineers exploring framework-free model inference in the browser',
    ],
    metrics: [
      { label: 'Accuracy', value: '89.3%', detail: 'Test accuracy on Fashion-MNIST dataset' },
      { label: 'Classes', value: '10 Categories', detail: 'Shirts, Shoes, Bags, Coats, Dresses' },
      { label: 'Inference Time', value: '~3.5 ms', detail: 'Median per image, measured in a desktop browser' },
      { label: 'Architecture', value: '2x Conv2D + Pool', detail: '121,930 parameters with a 64-unit dense layer' },
    ],
    technologies: [
      { name: 'Python 3.10', category: 'Language' },
      { name: 'TensorFlow / Keras', category: 'Deep Learning' },
      { name: 'stlite (Pyodide)', category: 'In-Browser Runtime' },
      { name: 'Streamlit', category: 'Web App' },
      { name: 'PIL & NumPy', category: 'Image Processing' },
      { name: 'Plotly', category: 'Prediction Charts' },
    ],
    architecture: {
      summary:
        'A multi-layer convolutional neural network architecture featuring Conv2D filters, ReLU activation and Max Pooling feeding a dense classification head.',
      nodes: [
        { name: 'Input Normalizer', type: 'service', description: 'Resizes, converts to grayscale, and normalizes pixel values to [0, 1].' },
        { name: 'Conv Block 1', type: 'engine', description: 'Conv2D (1->32 channels, 3x3 kernel) + ReLU + MaxPool(2x2).' },
        { name: 'Conv Block 2', type: 'engine', description: 'Conv2D (32->64 channels, 3x3 kernel) + ReLU + MaxPool(2x2).' },
        { name: 'Dense Classifier', type: 'engine', description: 'Flatten (1600) + Dense(64, ReLU) + Dense(10, softmax).' },
        { name: 'Streamlit UI (stlite)', type: 'client', description: 'Runs in the browser; users upload a clothing photo or pick a sample image for live predictions.' },
      ],
      dataFlowSteps: [
        'User uploads a clothing photo or picks one of the bundled sample images.',
        'Image preprocessor converts input to 28x28 grayscale, inverts colors if needed, and scales pixels to [0, 1].',
        'The 28x28 array is passed through a NumPy re-implementation of the trained Keras forward pass (weights from model_weights.npz).',
        'Conv2D layers extract hierarchical edges, textures, and apparel shape contours.',
        'Softmax layer calculates confidence distribution across all 10 target categories.',
        'Streamlit interface shows the predicted class and a bar chart of confidence for all 10 categories.',
      ],
      diagramAscii: '[Image Upload] -> [28x28 Grayscale] -> [Conv2D Block 1] -> [Conv2D Block 2] -> [Dense Classifier] -> [Softmax over 10 Classes]',
    },
    tradeoffs: [
      {
        decision: 'TensorFlow at runtime vs NumPy forward pass',
        chosen: 'Exported Keras weights to model_weights.npz and re-implemented the forward pass in NumPy',
        alternative: 'Loading the Keras model with TensorFlow at inference time',
        rationale: 'Dropping TensorFlow from the runtime keeps installs light and lets the same app run fully in the browser via stlite (Pyodide).',
      },
      {
        decision: 'Fashion-MNIST vs Standard MNIST',
        chosen: 'Fashion-MNIST',
        alternative: 'Standard digit MNIST',
        rationale: 'Fashion-MNIST features richer internal contours and realistic textures, making it a far more rigorous benchmark.',
      },
    ],
    failureHandling: [
      'Dynamic Channel Conversion: Handles RGB, RGBA, and CMYK image uploads by compositing transparency onto white and converting to single-channel luminance.',
      'Out-of-Bounds Resizing: Uses anti-aliased Lanczos resampling to preserve shape integrity when downsampling high-res images.',
    ],
    securityPrivacy: [
      'Local CPU Execution: Inference runs in-memory without sending images to any external third-party API.',
    ],
    resultsAndImpact: [
      '89.3% test accuracy on test set of 10,000 unseen apparel images.',
      'Interactive UI enabling real-time testing of custom user images.',
    ],
    limitations: [
      'Input images must be cropped closely to the garment to match Fashion-MNIST distribution.',
      'Low 28x28 resolution limits classification of complex layered outfits.',
    ],
    futureRoadmap: [
      'Transfer learning with MobileNetV3 or ResNet-18 for high-resolution 224x224 color fashion datasets.',
      'WebCam capture mode for real-time item scanning.',
    ],
  },
};

/** Display order of the flagship projects: 3D tour and project rows. */
// The 3D tour has room for five. The image classifier keeps its page, demo and search entry.
export const FLAGSHIP_ORDER = ['bank-churn', 'jarvis-realtime-assistant', 'marketmatch-ai', 'roleradar', 'fittrack'] as const;

/** Every project once. Cards, search, the recruiter page and structured data read this. */
export const PROJECTS: CaseStudy[] = Object.values(CASE_STUDIES);

// Compatibility alias ensuring /work/fitness-platform continues to resolve alongside /work/fittrack
CASE_STUDIES['fitness-platform'] = {
  ...CASE_STUDIES.fittrack,
  slug: 'fitness-platform',
};


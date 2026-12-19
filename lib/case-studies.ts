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

export interface CaseStudy {
  slug: string;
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
  roleradar: {
    slug: 'roleradar',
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
      'Live Gemini 2.0 Flash voice interview simulation based on generated skill gaps.',
    ],
  },

  fittrack: {
    slug: 'fittrack',
    contribution: "Engineered client-side MediaPipe landmark ingestion pipeline, trigonometric joint angle calculations, and real-time state machine for rep tracking.",
    title: 'FitTrack AI Fitness Platform',
    tagline: 'Edge Computer Vision & Real-Time Biomechanical Feedback Platform',
    category: 'Computer Vision & Wearable IoT',
    badge: 'Enterprise Multi-Modal Spec',
    role: 'Computer Vision & Systems Architect',
    timeline: 'August 2026 – Present',
    githubUrl: 'https://github.com/OxDurgeshxO/fitness-platform-architecture',
    accent: '#fb7185',
    overview:
      'FitTrack is a production-grade 9-page multi-modal fitness architecture utilizing Google MediaPipe 33-point skeletal landmark detection, trigonometric joint-angle vector kinematics, and web worker isolation to provide real-time form correction under 50ms latency.',
    problem:
      'Running deep learning computer vision models directly in client web browsers typically saturates the main JavaScript UI thread, dropping frame rates below 15 FPS and rendering real-time form correction feedback unusable on standard consumer laptops.',
    targetUsers: [
      'Athletes and gym members requiring real-time squat and deadlift biomechanical validation',
      'Physical therapy patients monitoring range-of-motion recovery',
      'Personal trainers managing distributed client telemetry across wearable sensors',
    ],
    metrics: [
      { label: 'Pose Inference', value: '< 45ms Latency', detail: '33-point skeletal landmark computation in background thread' },
      { label: 'UI Responsiveness', value: '60 FPS Solid', detail: 'Zero main-thread jank achieved via Web Worker offloading' },
      { label: 'Platform Scope', value: '9 Core Modules', detail: 'Workouts, telemetry, AI coach, diet, analytics, and IoT' },
      { label: 'Camera Privacy', value: '100% Client-Side', detail: 'Zero video stream upload to external cloud servers' },
    ],
    technologies: [
      { name: 'TypeScript', category: 'Language' },
      { name: 'Google MediaPipe Pose', category: 'Computer Vision' },
      { name: 'Web Workers API', category: 'Concurrency' },
      { name: 'WebSockets', category: 'Realtime Telemetry' },
      { name: 'Canvas 2D / WebGL', category: 'Rendering' },
      { name: 'Tailwind CSS', category: 'UI' },
    ],
    architecture: {
      summary:
        'A decoupled multi-threaded pipeline where camera frames are transferred via OffscreenCanvas to a dedicated Web Worker running MediaPipe, while the main thread renders 60 FPS visual telemetry.',
      nodes: [
        { name: 'Camera Stream Capturer', type: 'client', description: 'Requests 720p 30fps webcam feed with explicit user consent.' },
        { name: 'Offscreen Web Worker', type: 'engine', description: 'Executes MediaPipe 33 landmark inference without blocking UI.' },
        { name: 'Joint Kinematics Engine', type: 'engine', description: 'Computes dot-product cosine angles across hip, knee, and ankle.' },
        { name: 'Form Validation State Machine', type: 'service', description: 'Tracks repetition ascent/descent states and depth flags.' },
        { name: 'Audio Speech Feedback', type: 'client', description: 'Synthesizes real-time posture adjustments via Web Speech API.' },
      ],
      dataFlowSteps: [
        'User grants webcam permission; video element acquires 720p feed.',
        'Frames are captured and piped into a dedicated Web Worker via transferable ImageBitmap.',
        'MediaPipe predicts 33 3D skeletal coordinates with sub-50ms inference.',
        'Kinematics engine calculates joint vectors (e.g., knee flexion angle θ = arccos(v1 · v2)).',
        'State machine validates rep completion (e.g., squat depth < 90°) and identifies valgus collapse.',
        'Telemetry dispatched to main thread for HUD overlay and voice synthesis feedback.',
      ],
      diagramAscii: `
[Webcam Feed (720p)] ──> [ImageBitmap Transfer]
                                │
                                ▼ (Background Thread)
                       [MediaPipe Web Worker]
                                │
                                ▼
                    [Joint-Angle Trigonometry]
                                │
                                ▼
                    [Form State & Rep Machine]
                                │
                                ▼ (Dispatched to UI)
         [Canvas 60 FPS HUD] + [Web Audio Speech Feedback]
      `,
    },
    tradeoffs: [
      {
        decision: 'Web Worker Landmark Inference vs Main Thread',
        chosen: 'Web Worker with Transferable ImageBitmaps',
        alternative: 'Direct Canvas Processing on Main Thread',
        rationale:
          'MediaPipe inference consumes 15–25ms of CPU time per frame. Keeping it on the main thread causes UI stuttering and unresponsiveness. Workers guarantee a smooth 60 FPS user experience.',
      },
      {
        decision: 'Trigonometric Heuristic Validation vs End-to-End Deep Learning Classifier',
        chosen: 'Geometric Joint Angle Heuristics',
        alternative: 'End-to-End Video Action Recognition Transformer',
        rationale:
          'Biomechanical exercise rules (e.g. knee depth past parallel) are mathematically well-defined. Geometric heuristics are 100x faster, fully explainable, and execute with zero server GPU cost.',
      },
    ],
    failureHandling: [
      'Low Light / Partial Occlusion: When landmark confidence drops below 0.65, the system flags a "Step Back into Frame" toast and pauses rep incrementing.',
      'Thermal Throttle Detection: If frame processing exceeds 80ms consecutively, downscales resolution dynamically from 720p to 480p to preserve hardware stability.',
    ],
    securityPrivacy: [
      'Absolute Video Isolation: All image frames remain inside browser RAM and are immediately garbage collected. No video is ever sent over the network.',
      'Opt-In Device Authorization: Camera hardware is only accessed after an explicit button click with clear indicator LEDs.',
    ],
    resultsAndImpact: [
      'Stable 60 FPS telemetry overlay on standard laptop hardware.',
      'Deterministic biomechanical angle-threshold heuristic verified across standard squat and push-up exercise routines.',
      'Zero cloud video processing costs.',
    ],
    limitations: [
      'Baggy clothing can introduce 5–10% variance in joint coordinate estimation.',
      'Requires adequate room lighting and full-body framing.',
    ],
    futureRoadmap: [
      'Wearable BLE heart rate telemetry integration.',
      'Apple Watch & Wear OS companion sensor sync.',
    ],
  },

  'marketmatch-ai': {
    slug: 'marketmatch-ai',
    contribution: "Designed the RFM feature extraction pipeline, K-Means and DBSCAN clustering models in Python, PCA 2D/3D projection, and interactive Streamlit UI.",
    title: 'MarketMatch-AI',
    tagline: 'Enterprise E-Commerce RFM Customer Intelligence & Lookalike Studio',
    category: 'Applied AI & Customer Intelligence',
    badge: 'Tier-S Showcase',
    role: 'Lead ML Engineer & Data Architect',
    timeline: 'July 2026 – Present',
    githubUrl: 'https://github.com/OxDurgeshxO/MarketMatch-AI',
    demoUrl: 'https://marketmatch-ai.durgeshdsinha.workers.dev/',
    accent: '#f43f5e',
    overview:
      'An enterprise customer segmentation and lookalike audience platform transforming 4,000 retail records into actionable marketing cohorts using log-transformed RFM feature engineering, K-Means ($K=5$), Gaussian Mixture Models (GMM), and DBSCAN anomaly detection.',
    problem:
      'Retail organizations frequently execute uniform marketing campaigns that burn capital on inactive customers while failing to nurture high-spending VIPs. High-dimensional transaction logs contain non-linear spend distributions and extreme outliers that distort traditional segmentation.',
    targetUsers: [
      'E-Commerce Growth Marketing Managers allocating campaign spend across Meta and Google Ads',
      'Retention Leads designing automated win-back and loyalty VIP discount campaigns',
      'Data Analysts modeling customer lifetime value (CLV) and churn probabilities',
    ],
    metrics: [
      { label: 'Customer Cohort', value: '4,000 Records', detail: 'Verified real-world e-commerce purchase logs' },
      { label: 'Cluster Quality', value: '0.507 Silhouette', detail: 'Optimized K-Means inertia and GMM BIC validation' },
      { label: 'Audience Export', value: '1-Click CSV', detail: 'Formatted for Meta Ads & Google Customer Match' },
      { label: 'Inference Speed', value: '< 10ms', detail: 'Pre-serialized .joblib pipelines in memory' },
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
        'Raw transaction ledger ingested via CSV (Customer ID, Invoice Date, Quantity, Price).',
        'RFM feature transformation computes Recency, Frequency, and Monetary Value per customer.',
        'Log1p scaling and StandardScaler normalize skewed monetary distributions.',
        'K-Means ($K=5$) classifies customers into 5 strategic persona tiers.',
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
      'Missing Value Imputation: Automatically flags and filters negative order quantities (returns/cancellations) into an isolated audit track.',
      'Dataset Drift Warning: If new incoming CSV data shifts feature standard deviations by > 25%, triggers a retrain notification.',
    ],
    securityPrivacy: [
      'Customer Anonymization: Hashes customer email and IDs with SHA-256 before model ingestion.',
      'Ephemeral Processing: In-memory Pandas processing without persisting customer PII to disk.',
    ],
    resultsAndImpact: [
      'Validated RFM behavioral cohort segmentation with higher conversion potential in targeted campaign simulations.',
      '5 distinct, interpretable customer personas validated by business leadership.',
      '1-click export compatible with Meta Ads Custom Audiences and Klaviyo email lists.',
    ],
    limitations: [
      'Requires at least 1,000 transaction records for statistically stable GMM covariance convergence.',
      'Does not incorporate qualitative customer review sentiment.',
    ],
    futureRoadmap: [
      'Transformer-based sequential transaction modeling (Next-Basket Prediction).',
      'Automated Shopify & WooCommerce API webhook connectors.',
    ],
  },

  'jarvis-realtime-assistant': {
    slug: 'jarvis-realtime-assistant',
    contribution: "Engineered FastAPI WebSocket backend streaming audio with Gemini 2.0 Flash, Edge-TTS synthesis pipeline, and React Web Audio visualizer HUD.",
    title: 'jarvis-realtime-assistant',
    tagline: 'Realtime Voice AI & Iron Man HUD with WebSockets and Gemini 2.0 Flash',
    category: 'Realtime AI Voice & WebSocket Systems',
    badge: 'Voice Assistant',
    role: 'Creator',
    timeline: 'August 2026 - Present',
    githubUrl: 'https://github.com/OxDurgeshxO/jarvis-realtime-assistant',
    demoUrl: 'https://jarvis-assistant.durgeshdsinha.workers.dev/',
    accent: '#38bdf8',
    overview:
      'A voice assistant with an Iron Man style HUD. The FastAPI backend transcribes speech with Whisper, sends the text to Google Gemini and speaks the reply with Edge-TTS over WebSockets. The online demo runs the front end only.',
    problem:
      'Talking to an AI model by voice needs speech recognition, a language model and speech synthesis working as one conversation.',
    targetUsers: [
      'Developers exploring voice interfaces for language models',
      'People who want a voice assistant with a visual interface',
    ],
    metrics: [
      { label: 'Transport', value: 'WebSockets', detail: 'Audio in and spoken reply out' },
      { label: 'Speech-to-Text', value: 'Whisper', detail: 'Model loaded once and cached' },
      { label: 'LLM Engine', value: 'Gemini', detail: 'Short, speech-friendly replies' },
      { label: 'Speech Output', value: 'Edge-TTS', detail: 'Neural voice synthesis' },
    ],
    technologies: [
      { name: 'FastAPI', category: 'Backend Engine' },
      { name: 'Python 3.11', category: 'Backend Language' },
      { name: 'WebSockets', category: 'Realtime Protocol' },
      { name: 'Gemini 2.0 Flash', category: 'Frontier AI' },
      { name: 'Whisper STT', category: 'Speech-to-Text' },
      { name: 'Edge-TTS', category: 'Speech Synthesis' },
      { name: 'React & TypeScript', category: 'Frontend Client' },
    ],
    architecture: {
      summary:
        'A browser client sends recorded audio over a WebSocket to FastAPI, which runs speech-to-text, the language model and speech synthesis in sequence.',
      nodes: [
        { name: 'React Client', type: 'client', description: 'Records microphone input and draws the audio-reactive HUD.' },
        { name: 'WebSocket Endpoint', type: 'service', description: 'Receives audio and returns the transcript and spoken reply.' },
        { name: 'Whisper STT', type: 'engine', description: 'Transcribes the recording with a cached model.' },
        { name: 'Gemini', type: 'external', description: 'Generates a short text reply.' },
        { name: 'Edge-TTS', type: 'service', description: 'Synthesizes the reply as audio.' },
      ],
      dataFlowSteps: [
        'The browser records the user speaking.',
        'Audio is sent over a WebSocket to the FastAPI backend, followed by an end-of-audio message.',
        'Whisper transcribes the recording.',
        'The transcript goes to Gemini with a system prompt that asks for concise replies.',
        'Edge-TTS synthesizes the full reply.',
        'The client plays the audio while the HUD animates.',
      ],
      diagramAscii: '[Microphone] -> [WebSocket] -> [Whisper STT] -> [Gemini] -> [Edge-TTS] -> [Browser Playback]',
    },
    tradeoffs: [
      {
        decision: 'WebSockets vs HTTP Polling / Server-Sent Events',
        chosen: 'Bi-directional WebSockets',
        alternative: 'HTTP POST with Server-Sent Events (SSE)',
        rationale: 'One connection carries audio, transcripts and status updates in both directions.',
      },
      {
        decision: 'Local Whisper vs Cloud STT API',
        chosen: 'Local Whisper',
        alternative: 'Third-party proprietary speech cloud APIs',
        rationale: 'No per-request transcription fee, and caching the model avoids reloading it on each turn.',
      },
    ],
    failureHandling: [
      'Pipeline errors are sent to the client and the server returns to listening.',
      'If Whisper is not installed, speech-to-text falls back to a simulated mode.',
    ],
    securityPrivacy: [
      'Audio is written to a temporary file for transcription and deleted afterwards.',
      'Allowed HTTP origins are set through CORS configuration.',
    ],
    resultsAndImpact: [
      'Spoken question in, spoken answer out through one pipeline.',
      'Interactive HUD that reacts to audio.',
      'Public repository with a backend test suite running in CI.',
    ],
    limitations: [
      'The voice pipeline is turn-based: the reply is synthesized after the full response is ready.',
      'The online demo does not run the Python backend.',
    ],
    futureRoadmap: [
      'WebRTC direct data channel support for ultra-low latency mobile streaming.',
      'Local on-device Whisper model running via WebAssembly/WebGPU.',
    ],
  },
  'cnn-streamlit': {
    slug: 'cnn-streamlit',
    contribution: "Trained a custom TensorFlow/Keras CNN on Fashion-MNIST with data augmentation and dropout, exported the weights to NumPy, and built a Streamlit app that runs the forward pass in the browser.",
    title: 'CNN-STREAMLIT',
    tagline: 'Deep Learning Convolutional Neural Network Image Classifier',
    category: 'Computer Vision & Deep Learning',
    badge: 'TensorFlow/Keras Vision',
    role: 'Deep Learning Engineer',
    timeline: 'July 2026 - Present',
    githubUrl: 'https://github.com/OxDurgeshxO/CNN-STREAMLIT',
    demoUrl: 'https://cnn-fashion-classifier.durgeshdsinha.workers.dev',
    accent: '#ec4899',
    overview:
      'A deep learning Convolutional Neural Network (CNN) built with TensorFlow/Keras and trained on the Fashion-MNIST dataset, achieving ~91.4% test accuracy. The Streamlit classifier runs fully in the browser (stlite on Cloudflare Workers) using a pure NumPy forward pass.',
    problem:
      'Traditional machine learning classifiers struggle with image pixel data due to lack of spatial invariance and inability to capture hierarchical edge features. Deep learning models often remain locked in notebooks without an accessible interactive interface for non-technical verification.',
    targetUsers: [
      'Computer vision students and researchers studying CNN architecture design',
      'Retail catalog managers categorizing fashion apparel imagery automatically',
      'ML engineers exploring framework-free model inference in the browser',
    ],
    metrics: [
      { label: 'Accuracy', value: '91.4%', detail: 'Test accuracy on Fashion-MNIST dataset' },
      { label: 'Classes', value: '10 Categories', detail: 'Shirts, Shoes, Bags, Coats, Dresses' },
      { label: 'Latency', value: '< 45ms', detail: 'CPU inference per single grayscale image' },
      { label: 'Architecture', value: '2x Conv2D + Pool', detail: 'Dropout regularization preventing overfitting' },
    ],
    technologies: [
      { name: 'Python 3.10', category: 'Language' },
      { name: 'TensorFlow / Keras', category: 'Deep Learning' },
      { name: 'stlite (Pyodide)', category: 'In-Browser Runtime' },
      { name: 'Streamlit', category: 'Web App' },
      { name: 'PIL & NumPy', category: 'Image Processing' },
      { name: 'Matplotlib', category: 'Model Analytics' },
    ],
    architecture: {
      summary:
        'A multi-layer convolutional neural network architecture featuring Conv2D filters, ReLU activation and Max Pooling feeding a dense classification head, with Dropout(0.5) and data augmentation during training.',
      nodes: [
        { name: 'Input Normalizer', type: 'service', description: 'Resizes, converts to grayscale, and normalizes pixel values to [0, 1].' },
        { name: 'Conv Block 1', type: 'engine', description: 'Conv2D (1->32 channels, 3x3 kernel) + ReLU + MaxPool(2x2).' },
        { name: 'Conv Block 2', type: 'engine', description: 'Conv2D (32->64 channels, 3x3 kernel) + ReLU + MaxPool(2x2).' },
        { name: 'Dense Classifier', type: 'engine', description: 'Flatten (1600) + Dense(64, ReLU) + Dense(10, softmax); Dropout(0.5) is applied only during training.' },
        { name: 'Streamlit UI (stlite)', type: 'client', description: 'Runs in the browser; users upload a clothing photo or pick a sample image for live predictions.' },
      ],
      dataFlowSteps: [
        'User uploads a clothing photo or picks one of the bundled sample images.',
        'Image preprocessor converts input to 28x28 grayscale, inverts colors if needed, and scales pixels to [0, 1].',
        'The 28x28 array is passed through a NumPy re-implementation of the trained Keras forward pass (weights from model_weights.npz).',
        'Conv2D layers extract hierarchical edges, textures, and apparel shape contours.',
        'Softmax layer calculates confidence distribution across all 10 target categories.',
        'Streamlit interface renders top-3 predictions with visual confidence percentage bars.',
      ],
      diagramAscii: '[Image Upload] -> [28x28 Grayscale] -> [Conv2D Block 1] -> [Conv2D Block 2] -> [Dense Classifier] -> [Softmax Top-3 Predictions]',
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
      'Dynamic Channel Conversion: Handles RGB, RGBA, and CMYK image uploads by automatically stripping alpha channels and converting to single-channel luminance.',
      'Out-of-Bounds Resizing: Uses anti-aliased bicubic interpolation to preserve shape integrity when downsampling high-res images.',
    ],
    securityPrivacy: [
      'Local CPU Execution: Inference runs in-memory without sending images to any external third-party API.',
    ],
    resultsAndImpact: [
      '91.4% test accuracy on test set of 10,000 unseen apparel images.',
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

// Compatibility alias ensuring /work/fitness-platform continues to resolve alongside /work/fittrack
CASE_STUDIES['fitness-platform'] = {
  ...CASE_STUDIES.fittrack,
  slug: 'fitness-platform',
};


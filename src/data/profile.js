// Single source of truth for every piece of text on the site.
// Every fact below comes from Shrishti's resume or her GitHub READMEs/notebooks.
// Edit here, not in the components.

export const profile = {
  name: 'Shrishti Gupta',
  role: 'Aspiring AI/ML Engineer',
  tags: ['Data Science', 'Deep Learning', 'Generative AI'],
  headline:
    'Aspiring AI/ML Engineer building intelligent solutions through Machine Learning, Deep Learning and Generative AI.',
  heroIntro:
    "Data Science undergraduate at IIT Madras building deep learning and NLP systems, and the error analysis that tells me where they break.",
  intro:
    'I am a Data Science undergraduate at IIT Madras, passionate about building intelligent systems and solving real-world problems using Machine Learning and Artificial Intelligence.',
  email: 'guptashubhi006@gmail.com',
  github: 'https://github.com/23f2004336',
  githubHandle: '23f2004336',
  linkedin: 'https://www.linkedin.com/in/shrishti-gupta-6200823a8',
  linkedinHandle: 'shrishti-gupta-6200823a8',
  huggingface: 'https://huggingface.co/Shrishti03',
  resume: '/Shrishti_Gupta_Resume.pdf',
  resumeFileName: 'Shrishti_Gupta_Resume.pdf',
}

export const about = [
  'I am a student in the B.S. Data Science and Applications programme at IIT Madras, currently at the BSc level, on the Deep Learning and Generative AI track, graduating in 2027.',
  'Most of what I know I have learned by building. I have fine-tuned transformer models for audio and code-mixed text, built a regression pipeline with heavy feature engineering, and shipped two models as live demos on Hugging Face Spaces.',
  'What I enjoy most is the step after the first model works: finding out where it fails. On my Hinglish sentiment project the overall score looked fine, but the Hinglish slice told a different story, so I dug into the confusion matrix and the labels themselves.',
  'Right now I am moving from classical ML and fine-tuning towards LLM applications: retrieval-augmented generation, evaluation, and agentic workflows.',
]

// level: 'built' = used in a project with code on GitHub. 'exploring' = currently learning.
export const skillGroups = [
  {
    title: 'Programming',
    icon: 'Code2',
    items: [
      { name: 'Python', level: 'built' },
      { name: 'SQL', level: 'built' },
      { name: 'JavaScript', level: 'built' },
    ],
  },
  {
    title: 'Data Science',
    icon: 'BarChart3',
    items: [
      { name: 'NumPy', level: 'built' },
      { name: 'Pandas', level: 'built' },
      { name: 'Scikit-learn', level: 'built' },
      { name: 'Error Analysis', level: 'built' },
    ],
  },
  {
    title: 'Machine Learning',
    icon: 'FlaskConical',
    items: [
      { name: 'XGBoost', level: 'built' },
      { name: 'LightGBM', level: 'built' },
      { name: 'Optuna', level: 'built' },
      { name: 'Feature Engineering', level: 'built' },
      { name: 'Model Evaluation', level: 'built' },
    ],
  },
  {
    title: 'Deep Learning',
    icon: 'Brain',
    items: [
      { name: 'PyTorch', level: 'built' },
      { name: 'Hugging Face Transformers', level: 'built' },
      { name: 'librosa', level: 'built' },
      { name: 'Weights & Biases', level: 'built' },
    ],
  },
  {
    title: 'NLP & Generative AI',
    icon: 'Sparkles',
    items: [
      { name: 'Transformer fine-tuning (mBERT, MuRIL, AST)', level: 'built' },
      { name: 'TF-IDF baselines', level: 'built' },
      { name: 'LLMs', level: 'exploring' },
      { name: 'RAG', level: 'exploring' },
      { name: 'Agentic AI', level: 'exploring' },
    ],
  },
  {
    title: 'Backend & Deployment',
    icon: 'Server',
    items: [
      { name: 'Hugging Face Hub & Spaces', level: 'built' },
      { name: 'Flask REST APIs', level: 'built' },
      { name: 'SQLAlchemy', level: 'built' },
      { name: 'Celery & Redis', level: 'built' },
      { name: 'Vue.js 3', level: 'built' },
      { name: 'Git & GitHub', level: 'built' },
      { name: 'FastAPI', level: 'exploring' },
      { name: 'Docker', level: 'exploring' },
    ],
  },
]

export const projects = [
  {
    id: 'messy-mashup',
    featured: true,
    category: 'Deep Learning · Audio',
    icon: 'Music',
    title: 'Noise-Robust Music Genre Classification',
    subtitle: 'Messy Mashup competition, IIT Madras',
    summary:
      'Fine-tuned an 86M-parameter Audio Spectrogram Transformer to classify 10 music genres from noisy, mixed audio. Top score among 1,389 participants.',
    problem:
      'Training data was clean instrument stems from single songs, but the test set was noisy mashups: stems from different songs of the same genre, tempo-synchronised and layered with environmental noise. A model that memorises individual songs fails on that shift.',
    approach: [
      'Generated about 8,000 synthetic mashup files from the training stems so the model saw mixed audio during training.',
      'Injected ESC-50 environmental noise at random intensities and applied time-stretch (0.9 to 1.1) to close the clean versus noisy gap.',
      'Fine-tuned an Audio Spectrogram Transformer (86M parameters) in PyTorch with Hugging Face Transformers.',
      'Ran 10 tracked experiments in Weights & Biases and diagnosed failure modes such as sample-rate mismatch and distribution shift.',
      'At inference, averaged 36 crops per clip (3 time shifts × 12 crops) weighted by confidence for more stable predictions.',
    ],
    metrics: [
      { value: '0.920', label: 'Test Macro F1' },
      { value: 'Top', label: 'score of 1,389 participants' },
      { value: '10', label: 'genres' },
      { value: '86M', label: 'parameters' },
    ],
    notes:
      'The validation split was made on mashups rather than songs, so validation F1 (0.92 to 0.95) is optimistic. The 0.920 figure is the held-out test leaderboard score.',
    tech: ['PyTorch', 'Hugging Face Transformers', 'AST', 'librosa', 'ESC-50', 'Weights & Biases', 'Hugging Face Spaces'],
    github: 'https://github.com/23f2004336/23f2004336-dl-genai-project-t12026',
    demo: 'https://huggingface.co/spaces/Shrishti03/Messy_Mashup_Music_Genre_Classifier',
  },
  {
    id: 'hinglish-sentiment',
    featured: true,
    category: 'NLP · Transformers',
    icon: 'MessageSquare',
    title: 'Hinglish Sentiment Classification',
    subtitle: 'Code-mixed English and romanized Hindi',
    summary:
      'Fine-tuned mBERT and MuRIL for 3-class sentiment on 114K rows of English and Hinglish text, with error analysis focused on the Hinglish slice the overall score hides.',
    problem:
      'Sentiment models trained mostly on English struggle with Hinglish, where romanized Hindi slang and code-mixing change meaning. Hinglish is only about 5% of the data, so an overall score can look good while the Hinglish slice is weak.',
    approach: [
      'Built a TF-IDF + Logistic Regression baseline, then fine-tuned mBERT (3 epochs) and MuRIL (2 epochs).',
      'Cleaned text (escaped characters, mentions, broken t.co links) and tagged Hinglish rows with a romanized-Hindi word heuristic, checked by hand on a sample.',
      'Reported Macro F1 separately for overall, English and Hinglish test rows, since classes are uneven.',
      'Analysed MuRIL errors on the Hinglish slice: the model predicts neutral for 71% of rows when only 59% are neutral, missing negative and positive tweets (recall 0.49 and 0.45).',
      'Published the model on the Hugging Face Hub with a live demo on Spaces.',
    ],
    metrics: [
      { value: '0.847', label: 'Overall Macro F1' },
      { value: '0.518 → 0.624', label: 'Hinglish Macro F1 (baseline → MuRIL)' },
      { value: '114K', label: 'rows of text' },
      { value: '8,538', label: 'test rows' },
    ],
    notes:
      'mBERT reached 0.630 on the Hinglish slice. With 485 Hinglish test rows, the 0.006 gap to MuRIL is within noise, so the two models are effectively tied.',
    tech: ['Hugging Face Transformers', 'mBERT', 'MuRIL', 'Scikit-learn', 'TF-IDF', 'Hugging Face Hub', 'Spaces'],
    github: 'https://github.com/23f2004336/hinglish-sentiment',
    demo: 'https://huggingface.co/spaces/Shrishti03/hinglish-sentiment',
  },
  {
    id: 'ecommerce',
    featured: true,
    category: 'Machine Learning · Regression',
    icon: 'ShoppingCart',
    title: 'E-Commerce Purchase Value Prediction',
    subtitle: 'Feature engineering and model comparison',
    summary:
      'A regression pipeline that predicts how much a shopping session will spend, built on 116,000 sessions and comparing 8 models.',
    problem:
      'Predict how much a user session will spend from behavioural session data, where raw features are skewed and high-cardinality.',
    approach: [
      'Engineered interaction, ratio and log features for skewed variables, and encoded high-cardinality categories.',
      'Compared 8 models under the same validation setup, from gradient boosting to voting and stacking ensembles.',
      'Selected features with XGBoost, then tuned it with random search and Optuna (50 trials).',
    ],
    metrics: [
      { value: '116K', label: 'shopping sessions' },
      { value: '8', label: 'models compared' },
      { value: '50', label: 'Optuna trials' },
    ],
    notes: null,
    tech: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'LightGBM', 'Optuna'],
    github: 'https://github.com/23f2004336/ecommerce-purchase-value-prediction',
    demo: null,
  },
  {
    id: 'hms',
    featured: false,
    category: 'Full-Stack · Backend',
    icon: 'Stethoscope',
    title: 'Hospital Management System',
    subtitle: 'Flask REST API + Vue.js 3, IIT Madras course project',
    summary:
      'Role-based platform for admins, doctors and patients with JWT authentication, background jobs and caching. Graded S (95/100).',
    problem:
      'Hospitals need appointment booking without conflicts, plus reports and exports that should not block the web request.',
    approach: [
      'Flask REST API with JWT authentication and three roles (Admin, Doctor, Patient), and a Vue.js 3 front end.',
      'Normalised 6-table schema in SQLAlchemy with cascade delete rules.',
      'Checks for existing bookings before creating an appointment to prevent double-booking.',
      'Celery jobs for daily reminders, monthly doctor reports and async CSV export (returns HTTP 202).',
      'Redis caching with TTL on high-read endpoints.',
    ],
    metrics: [
      { value: 'S', label: 'grade (95/100)' },
      { value: '3', label: 'user roles' },
      { value: '6', label: 'table schema' },
    ],
    notes: null,
    tech: ['Python', 'Flask', 'Vue.js 3', 'SQLAlchemy', 'SQLite', 'JWT', 'Celery', 'Redis'],
    github: 'https://github.com/23f2004336/Hospital_Management_System_v2_t12026',
    demo: null,
  },
]

export const achievements = [
  {
    icon: 'Trophy',
    value: 'Top of 1,389',
    title: 'Top score, Messy Mashup competition',
    detail: 'Macro F1 of 0.920 on the test leaderboard, across 11,146 submissions, in an IIT Madras deep learning course competition hosted on Kaggle.',
  },
  {
    icon: 'GraduationCap',
    value: 'Grade S · 95/100',
    title: 'Hospital Management System project',
    detail: 'Highest grade band for the Modern Application Development full-stack project at IIT Madras.',
  },
  {
    icon: 'Sparkles',
    value: 'Grade A',
    title: 'Deep Learning and Generative AI',
    detail: 'Top performer in the course, IIT Madras B.S. programme.',
  },
  {
    icon: 'CheckCircle2',
    value: 'AWS Academy',
    title: 'AWS Cloud Foundations badge',
    detail: 'Covered VPC, EC2, RDS, ELB, Auto Scaling and CloudWatch.',
  },
]

export const education = {
  school: 'Indian Institute of Technology Madras',
  degree: 'B.S. in Data Science and Applications',
  track: 'Deep Learning & Generative AI track · Diplomas in Programming and Data Science',
  period: '2023 – 2027 (expected)',
  cgpa: '8.04',
  coursework: [
    'Machine Learning Foundations',
    'Statistics for Data Science',
    'Deep Learning and Generative AI',
    'Database Management Systems',
    'Modern Application Development',
    'Tools in Data Science',
  ],
}

export const exploring = [
  { title: 'Retrieval-Augmented Generation', detail: 'Chunking, embeddings, retrieval quality and evaluating answers against a test set.' },
  { title: 'Large Language Models', detail: 'Prompting, structured outputs and when fine-tuning is worth it.' },
  { title: 'Agentic AI', detail: 'Tool use and multi-step workflows, and how to keep them reliable.' },
  { title: 'AI Engineering', detail: 'Serving models behind APIs, containers and monitoring in production.' },
]

// Scores behind the Hinglish project's chart (from the repo README results table).
export const sliceScores = {
  all: { label: 'All text', rows: '8,538 test rows', scores: [0.817, 0.847, 0.847] },
  hinglish: { label: 'Hinglish only', rows: '485 test rows', scores: [0.518, 0.63, 0.624] },
  models: ['TF-IDF', 'mBERT', 'MuRIL'],
}

import { InternshipProgram, InternshipProgramId } from '../types';

// Edit freely: durations, modules and tools are shown as-is on the Internships page.
// Program ids must stay in sync with the CHECK constraint in supabase/migrations.
export const internshipPrograms: InternshipProgram[] = [
  {
    id: 'gen-ai',
    name: 'Generative AI Engineering',
    shortName: 'Gen AI',
    tagline: 'Build LLM apps that do real work.',
    summary:
      'Go from prompts to production: retrieval-augmented generation, agents with tool use, evaluation and guardrails, shipped as a real API.',
    durationWeeks: 12,
    level: 'Intermediate · Python basics needed',
    modes: ['Online', 'Hybrid'],
    accent: '#A78BFA',
    modules: [
      { title: 'Python for AI & working with model APIs', weeks: 2, topics: ['Async Python', 'REST & streaming APIs', 'Tokens, context & cost'] },
      { title: 'Prompt engineering & evaluation', weeks: 2, topics: ['Structured outputs', 'Few-shot design', 'Eval sets & regression tests'] },
      { title: 'Embeddings, vector search & RAG', weeks: 3, topics: ['Chunking strategies', 'pgvector', 'Hybrid search & re-ranking'] },
      { title: 'Agents & tool use', weeks: 2, topics: ['Function calling', 'Multi-step workflows', 'Failure handling'] },
      { title: 'Safety, guardrails & deployment', weeks: 3, topics: ['Prompt-injection defence', 'FastAPI + Docker', 'Monitoring in production'] },
    ],
    tools: ['Python', 'FastAPI', 'LangChain', 'pgvector', 'Hugging Face', 'Docker'],
    capstone: 'A RAG assistant over a real knowledge base, deployed with an evaluation suite.',
    outcomes: ['Design and ship an LLM feature end to end', 'Measure quality with evals, not vibes', 'Defend an AI app against misuse'],
    eligibility: 'Final-year students and graduates in CS, IT, ECE or related fields, comfortable with basic Python.',
  },
  {
    id: 'oracle',
    name: 'Oracle Database & PL/SQL',
    shortName: 'Oracle',
    tagline: 'Master the database enterprises run on.',
    summary:
      'Design schemas, write fast SQL, and put business logic in PL/SQL packages, then tune, secure and back it up the way production teams do.',
    durationWeeks: 10,
    level: 'Beginner to Intermediate',
    modes: ['Online', 'Offline', 'Hybrid'],
    accent: '#F97316',
    modules: [
      { title: 'Relational design & normalisation', weeks: 1, topics: ['ER modelling', 'Keys & constraints', 'Normal forms'] },
      { title: 'SQL in depth', weeks: 2, topics: ['Joins & subqueries', 'Analytic functions', 'Hierarchical queries'] },
      { title: 'PL/SQL programming', weeks: 3, topics: ['Procedures & functions', 'Packages & triggers', 'Exceptions & cursors'] },
      { title: 'Performance tuning', weeks: 2, topics: ['Indexes', 'Execution plans', 'Statistics & hints'] },
      { title: 'Administration & cloud', weeks: 2, topics: ['Users, roles & security', 'Backup & recovery', 'Oracle Cloud & APEX basics'] },
    ],
    tools: ['Oracle Database', 'SQL Developer', 'PL/SQL', 'Oracle APEX', 'OCI'],
    capstone: 'An inventory and billing system with PL/SQL business logic and an APEX front end.',
    outcomes: ['Model and build a production schema', 'Write and tune complex SQL', 'Package business rules in PL/SQL'],
    eligibility: 'Students and graduates from any engineering or BCA/MCA/B.Sc background. No prior database experience needed.',
  },
  {
    id: 'full-stack',
    name: 'Full Stack Web Development',
    shortName: 'Full Stack',
    tagline: 'Ship production web apps, front to back.',
    summary:
      'React and TypeScript on the front, Node.js and SQL/NoSQL on the back, with auth, testing and CI/CD: the same stack our studio ships for clients.',
    durationWeeks: 16,
    level: 'Beginner to Advanced',
    modes: ['Online', 'Offline', 'Hybrid'],
    accent: '#0596D9',
    modules: [
      { title: 'Web foundations & TypeScript', weeks: 3, topics: ['Semantic HTML & modern CSS', 'JavaScript in depth', 'TypeScript'] },
      { title: 'React applications', weeks: 4, topics: ['Components & state', 'Routing & data fetching', 'Accessibility'] },
      { title: 'APIs with Node.js', weeks: 3, topics: ['Express & REST design', 'Validation', 'Error handling'] },
      { title: 'Databases', weeks: 2, topics: ['PostgreSQL', 'MongoDB', 'Migrations & indexing'] },
      { title: 'Auth, security & testing', weeks: 2, topics: ['Sessions & JWT', 'OWASP Top 10', 'Unit & end-to-end tests'] },
      { title: 'Deployment & DevOps', weeks: 2, topics: ['Docker', 'CI/CD pipelines', 'Cloud hosting'] },
    ],
    tools: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Git', 'Docker'],
    capstone: 'A multi-user SaaS app with authentication, role-based access and automated deploys.',
    outcomes: ['Build and deploy a full product alone', 'Work in a real Git and code-review workflow', 'Secure an app against common attacks'],
    eligibility: 'Anyone serious about software engineering. Beginners start from foundations; experienced learners can fast-track.',
  },
  {
    id: 'ai-data-science',
    name: 'AI & Data Science',
    shortName: 'AI & DS',
    tagline: 'Turn raw data into models and decisions.',
    summary:
      'Clean, explore and visualise data, then build, evaluate and deploy machine-learning and deep-learning models on real datasets.',
    durationWeeks: 14,
    level: 'Beginner to Advanced',
    modes: ['Online', 'Offline', 'Hybrid'],
    accent: '#10B981',
    modules: [
      { title: 'Python for data', weeks: 2, topics: ['NumPy', 'pandas', 'Data cleaning'] },
      { title: 'Statistics & exploratory analysis', weeks: 2, topics: ['Distributions', 'Hypothesis testing', 'EDA workflow'] },
      { title: 'Visualisation & storytelling', weeks: 2, topics: ['Matplotlib & Seaborn', 'Power BI dashboards', 'Presenting insights'] },
      { title: 'Machine learning', weeks: 4, topics: ['Regression & classification', 'Feature engineering', 'Model evaluation'] },
      { title: 'Deep learning', weeks: 2, topics: ['Neural networks', 'PyTorch', 'Computer vision & NLP basics'] },
      { title: 'SQL, MLOps & deployment', weeks: 2, topics: ['SQL for analysts', 'Experiment tracking', 'Serving a model'] },
    ],
    tools: ['Python', 'pandas', 'scikit-learn', 'PyTorch', 'SQL', 'Power BI'],
    capstone: 'An end-to-end prediction project: from a messy dataset to a deployed model and dashboard.',
    outcomes: ['Take a dataset from raw to insight', 'Train and evaluate ML models honestly', 'Deploy a model others can use'],
    eligibility: 'Students and graduates from engineering, science, commerce or maths backgrounds. No coding experience required.',
  },
];

export const programById = (id: string) =>
  internshipPrograms.find((p) => p.id === id) as InternshipProgram | undefined;

export const programIds = internshipPrograms.map((p) => p.id) as InternshipProgramId[];

export const internshipFaqs: { q: string; a: string }[] = [
  {
    q: 'Who can apply?',
    a: 'Final-year students, recent graduates and career switchers. Each track lists its own eligibility. Gen AI expects basic Python; the others start from the fundamentals.',
  },
  {
    q: 'Is it online or in person?',
    a: 'Choose Online (live sessions + remote mentoring), Offline at our Hassan studio, or Hybrid. The modes available for each track are shown on its card.',
  },
  {
    q: 'What happens after I apply?',
    a: 'We review every application and invite shortlisted candidates to a short orientation call. You can follow your status (Applied, Shortlisted, Enrolled, Completed) in the Student Portal at any time.',
  },
  {
    q: 'Do I get a certificate?',
    a: 'Yes. Interns who complete the sprints and present their capstone receive an AB TechSol internship certificate, plus a portfolio project they can show employers.',
  },
  {
    q: 'Can I apply to more than one track?',
    a: 'Yes, you can apply to each track once. We recommend focusing on one at a time so you finish with a strong capstone.',
  },
  {
    q: 'How is my data protected?',
    a: 'Accounts are verified by email, passwords are hashed by our authentication provider and never stored by us, and database rules ensure only you and our admissions team can see your application.',
  },
];

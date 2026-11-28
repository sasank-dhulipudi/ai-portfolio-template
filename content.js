/* ============================================================
   content.js — the settings for the interactive parts of the site.
   Edit this file, then the text in index.html (search for "Alex Rivera").
   ============================================================ */
window.SITE = {
  name: 'Alex Rivera',
  email: 'alex@example.com',          // shown on the site and used by "Ask my portfolio"
  formEmail: 'alex@example.com',      // where the contact form delivers messages (FormSubmit.co)
  timezone: 'America/Los_Angeles',    // live clock in the contact card
  tzLabel: 'PT',

  /* The three scrolling rows of skill tags */
  marquee: [
    ['LLMs', 'RAG', 'Agents', 'Prompt Engineering', 'Embeddings', 'Vector Search', 'Evaluation', 'NLP'],
    ['Python', 'SQL', 'PyTorch', 'Scikit-learn', 'XGBoost', 'Pandas', 'NumPy', 'Git'],
    ['Classification', 'Forecasting', 'Statistics', 'A/B Testing', 'ETL', 'APIs', 'Streamlit', 'Dashboards']
  ],

  /* Certificates that open full size when clicked (data-cert="..." in index.html) */
  certs: {
    degree: ['assets/cert-1.webp', 'Master of Science certificate, full size'],
    course: ['assets/cert-2.webp', 'Course certificate, full size']
  },

  /* Skill universe: 4 groups x up to 6 skills. Each skill: [name, where you used it] */
  universe: [
    { h: 'Generative & Agentic AI', k: [
      ['RAG', 'DocuSense: retrieval over 12k internal documents with cited answers.'],
      ['Agents', 'A tool-using agent that drafts weekly reports from three data sources.'],
      ['LLM apps', 'Two internal assistants shipped to 200+ colleagues.'],
      ['Embeddings', 'Semantic search that replaced keyword search in DocuSense.'],
      ['Evaluation', 'A test set of 300 questions to measure every release.'],
      ['Prompting', 'Structured prompts with schema-checked outputs.']]},
    { h: 'Machine Learning', k: [
      ['PyTorch', 'Text classification model for support tickets.'],
      ['Scikit-learn', 'Churn model and its weekly retraining job.'],
      ['XGBoost', 'Demand forecast used in planning meetings.'],
      ['Forecasting', 'Weekly demand forecasts at Northwind Labs.'],
      ['NLP', 'Entity extraction from contracts.'],
      ['Validation', 'Holdout and backtest reports for every model.']]},
    { h: 'Data', k: [
      ['Python', 'The common thread across every project here.'],
      ['SQL', 'Analytics pipelines at Contoso Analytics.'],
      ['Pandas', 'Feature engineering for the churn model.'],
      ['Dashboards', 'KPI dashboards for operations teams.'],
      ['Statistics', 'A/B test analysis and experiment design.'],
      ['ETL', 'Nightly pipelines feeding the warehouse.']]},
    { h: 'Engineering', k: [
      ['APIs', 'Model-serving endpoints for internal apps.'],
      ['Streamlit', 'Demo apps for stakeholders.'],
      ['Git', 'Code review and CI on every project.'],
      ['Testing', 'Unit and regression tests for data code.'],
      ['Cloud', 'Deployments on a managed cloud platform.'],
      ['Docs', 'Runbooks so others can operate what I build.']]}
  ],

  /* "Ask my portfolio": questions it can answer. k = keywords, a = answer, s = [label, link] sources.
     It only answers from this list, and says so when it doesn't know. */
  askSuggestions: ['Why hire Alex?', 'Tell me about DocuSense', 'What is the tech stack?', 'Where has Alex worked?', 'How do I get in touch?'],
  ask: [
    { q: 'Why hire Alex?', k: 'hire fit why role strong candidate summary about who strength value best',
      a: 'Alex combines software engineering with applied machine learning, and ships AI features that are measured before they are trusted.', s: [['About', '#about']] },
    { q: 'Tell me about DocuSense', k: 'docusense rag retrieval documents project flagship case study',
      a: 'DocuSense is a retrieval-augmented assistant that answers questions over internal documents and cites the passage behind every answer.', s: [['Case study', '#projects']] },
    { q: 'What is the tech stack?', k: 'stack skills tech technologies tools python sql pytorch language framework',
      a: 'Python, SQL, PyTorch, Scikit-learn, XGBoost, embeddings and retrieval, Streamlit and APIs.', s: [['Skills', '#skills']] },
    { q: 'Where has Alex worked?', k: 'experience employer job jobs history company companies career previous worked',
      a: 'Machine Learning Engineer at Northwind Labs, and Data Analyst at Contoso Analytics before that.', s: [['Experience', '#xp']] },
    { q: 'Education and certifications?', k: 'education degree masters university certification certificate course study',
      a: 'M.S. in Computer Science, plus certificates listed in the Credentials section.', s: [['Credentials', '#certifications']] },
    { q: 'How do I get in touch?', k: 'contact reach email mail phone call talk interview resume cv linkedin message',
      a: 'Use the contact form or email EMAIL.', s: [['Contact', '#contact']] },
    { q: '', k: 'visa sponsorship sponsor salary compensation pay rate expected expectation',
      a: "That isn't something this site covers, and I'd rather not guess. Please ask directly: EMAIL.", s: [['Contact', '#contact']] }
  ]
};

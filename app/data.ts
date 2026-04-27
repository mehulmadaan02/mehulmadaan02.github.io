export const portfolio = {
  name: "Mehul Madaan",
  role: "Data Scientist",
  tagline: "Computer Vision | Deep Learning | NLP | AI Research",
  about:
    "I'm a software engineer passionate about building scalable, user-focused products. I love clean code, great design, and solving hard problems.",

  links: {
    github: "https://github.com/mehulmadaan02",
    linkedin: "https://www.linkedin.com/in/mehul-madaan/",
    twitter: "https://twitter.com/yourusername",
    email: "mehul.madaan0208@gmail.com",
    resume: "", // URL to your resume PDF
  },

  // ── Knowledge Panel (right-side card on "All" tab) ───────────────────────
  knowledgePanel: {
    image: "/images/profile.jpeg",
    location: "London, United Kingdom",
    nationality: "Indian",
    summary:
      "Data Scientist with an MSc in CS from the University of Warwick. Research-driven and industry experience in developing, validating, and deploying AI systems for real-world applications. Strong background in machine learning, statistical modelling, and AI model validation, with hands-on experience across healthcare imaging, safety analytics, and large-scale data pipelines. Proficient in Python, SQL, deep learning frameworks, and cloud-based ML workflows, with a strong focus on accuracy, robustness, and interpretability.",
    quickFacts: [
      { label: "Role", value: "Data Scientist" },
      { label: "Based in", value: "London, United Kingdom" },
      { label: "Open to", value: "Full-time / Contract" },
    ],
  },

  // ── People Also Ask ──────────────────────────────────────────────────────
  peopleAlsoAsk: [
    {
      question: "What technologies does Mehul specialize in?",
      answer:
        "I specialize in Python, SQL, and deep learning frameworks like TensorFlow and PyTorch. I have experience with cloud platforms such as AWS and GCP, and I'm proficient in building data pipelines and deploying machine learning models.",
    },
    {
      question: "Is Mehul available for freelance work?",
      answer:
        "Yes! I'm open to freelance and contract opportunities. Feel free to reach out via the Contact section or email me directly.",
    },
    {
      question: "What kind of projects has Mehul worked on?",
      answer:
        "I've worked on a variety of projects, including developing AI models for healthcare imaging, building safety analytics platforms, and creating large-scale data pipelines for machine learning workflows. You can find more details in the Projects section.",
    },
    {
      question: "Where did Mehul study?",
      answer:
      "I have an MSc in Computer Science from the University of Warwick, where I focused on machine learning and AI research. I am also the receipent of the 2024 UK-India TOEFL Scholarship.",
    },
  ],

  // ── Skills ───────────────────────────────────────────────────────────────
  skills: [
    {
      category: "Languages",
      items: ["Python", "C++", "SQL", "LaTeX"],
    },
    {
      category: "Frameworks",
      items: ["TensorFlow", "PyTorch", "Pandas", "NumPy", "Scikit-Learn", "Matplotlib", "FastAPI", "Seaborn", "NLTK", "SciPy", "OpenCV", "Captum"],
    },
    {
      category: "Cloud",
      items: ["AWS", "GCP"],
    },
    {
      category: "Tools",
      items: ["PyCharm IDE", "Microsoft VSCode", "Jupyter Notebook", "Google Colab"],
    },
    {
      category: "DevOps",
      items: ["Docker", "Git", "Kubernetes", "CI/CD"],
    },
    {
      category: "ML/AI",
      items: ["Deep Learning", "Generative Models", "Large Language Models (LLMs)", "Retrieval-Augmented Generation (RAG)", "Prompt Engineering", "Image & Video Processing", "Neural Networks", "Computer Vision", "Recommender Systems", "Natural Language Processing", "Transformers (BERT, LLaMA)", "Topic Modelling"],
    },
    {
      category: "Collaboration",
      items: ["Agile", "Scrum", "Stakeholder Communication"],
    },
  ],

  // ── Experience ───────────────────────────────────────────────────────────
  experience: [
    {
      company: "MOZARK AI",
      role: "Data Scientist",
      period: "Oct 2022 – Mar 2024",
      description: [
        "Designed, deployed, and maintained end-to-end production ML systems for large-scale image and video analysis, automating visual quality assessment and reducing manual QA effort by 80% across customer workflows.",
        "Built model training, inference, and evaluation pipelines for computer vision tasks including freeze detection, template matching, and text detection, processing 10,000+ real-world video scenarios weekly in production.",
        "Worked hands-on with customer data, model architectures, and inference stacks, debugging performance issues across accuracy, latency, and reliability to ensure models served real users at scale.",
        "Developed and optimised real-time and batch model-serving pipelines, improving API response latency by 40% through efficient OpenCV routines, FastAPI services, and system-level optimisations.",
        "Generated actionable insights and KPIs from model outputs, enabling clients to identify performance risks, optimise streaming quality, and improve operational outcomes.",
        "Productionised ML workflows using Docker and cloud infrastructure (AWS, GCP), ensuring scalable deployment, monitoring, and maintainability under evolving customer requirements.",
        "Collaborated closely with software engineers and product stakeholders to integrate AI models into existing platforms, ensuring system-level reliability, scalability, and interpretability.",
      ],
      url: "https://mozark.ai",
    },
    {
      company: "University of Maryland, College Park",
      role: "Research Intern - NLP",
      period: "May 2021 – Aug 2021",
      description: [
        "Conducted research-focused development of an NLP-based feedback and evaluation system, investigating continual learning and lifelong learning paradigms for adaptive text models.",
        "Designed and implemented interpretable sentiment analysis pipelines, applying Integrated Gradients to analyse feature attribution and model decision pathways.",
        "Performed comparative evaluation of NLP techniques using quantitative metrics and visual analytics to assess learning behaviour over time.",
        "Collaborated closely with PhD researchers, contributing to research discussions, experiment design, and result interpretation in a lab-driven environment.",
      ],
      url: "https://umd.edu",
    },
    {
      company: "Indian Institute of Technology, BHU",
      role: "Research Intern - NLP and Recommender Systems",
      period: "May 2020 – Aug 2020",
      description: [
        "Conducted applied research on NLP-driven recommender systems, leveraging transformer-based architectures (BERT) for personalised content recommendation.",
        "Designed and evaluated semantic embedding pipelines using Word2Vec and Doc2Vec, generating dense vector representations for song lyrics and user preference modelling.",
        "Implemented BERT-based recommendation workflows (BERT4Rec) and compared performance against classical ML baselines.",
        "Studied and applied offline evaluation metrics (Precision@K, Recall@K, NDCG) to rigorously assess recommender system performance.",
      ],
      url: "https://iitbhu.ac.in",
    },
  ],

  // ── Projects ─────────────────────────────────────────────────────────────
  projects: [
    {
      name: "Project One",
      description: [
        "A short description of what this project does and why it matters.",
        "Add more bullet points here to describe the project in detail.",
      ],
      tech: ["React", "Node.js", "PostgreSQL"],
      github: "https://github.com/yourusername/project-one",
      live: "https://project-one.vercel.app",
    },
    {
      name: "Project Two",
      description: [
        "A short description of what this project does and why it matters.",
      ],
      tech: ["Next.js", "TypeScript"],
      github: "https://github.com/yourusername/project-two",
      live: "",
    },
    {
      name: "Project Three",
      description: [
        "A short description of what this project does and why it matters.",
      ],
      tech: ["Python", "FastAPI", "Docker"],
      github: "https://github.com/yourusername/project-three",
      live: "",
    },
  ],

  // ── Education ────────────────────────────────────────────────────────────
  education: [
    {
      school: "University of Warwick",
      degree: "MSc. Computer Science",
      period: "2024 – 2025",
      url: "https://warwick.ac.uk",
      description: [
        "Recipient of the 2024 UK-India TOEFL Scholarship",
        "Modules - Data Analytics, Data Mining, Image and Video Analysis, NLP, High Performance Computing, Advanced Computer Security, Sensor Networks and Mobile Data Communication, Foundation of Computing, Research Methods.",
        "Dissertation - Leveraging Large Language Models for Automated Radiology Report Generation for Chest X-Ray images.",
      ],
    },
    {
      school: "Guru Gobind Singh Indraprastha University",
      degree: "B.Tech Electronics and Communication Engineering",
      period: "2018 – 2022",
      url: "https://ggsipu.ac.in",
      description: [
        "CGPA: 8.09.",
        "Eighth Semester Class Topper - SGPA - 9.875 - Dept. of ECE.",
        "Best Major Project - \"Handwriting Generation and Synthesis using RNNs\" - Dept. of ECE.",
      ],
    },
  ],

  // ── Images ───────────────────────────────────────────────────────────────
  // Add your photos to public/images/ and list them here.
  images: [
    { src: "/images/photo1.jpg", title: "Caption for photo 1", category: "Travel" },
    { src: "/images/photo2.jpg", title: "Caption for photo 2", category: "Travel" },
    { src: "/images/photo3.jpg", title: "Caption for photo 3", category: "Work" },
    { src: "/images/photo4.jpg", title: "Caption for photo 4", category: "Work" },
    { src: "/images/photo5.jpg", title: "Caption for photo 5", category: "Personal" },
    { src: "/images/photo6.jpg", title: "Caption for photo 6", category: "Personal" },
  ],

  // ── Contact ──────────────────────────────────────────────────────────────
  contact: {
    phone: "+44 7741545054",
    location: "London, United Kingdom",
    // Sign up at https://formspree.io → create a form → paste the form ID below.
    // e.g. if your endpoint is https://formspree.io/f/abcdefgh, set this to "abcdefgh"
    formspreeId: "xaqagndk",
  },
};

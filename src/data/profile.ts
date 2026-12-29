// Everything about you that isn't a blog post, project or paper lives here.
// Edit this file to update the home, research and about pages.

export const profile = {
  name: "Sourav",
  fullName: "Sourav Mohon Biswas",
  location: "Sylhet, Bangladesh",
  githubUser: "sourav-codes99",
  resumeUrl: "/resume.pdf", // put resume.pdf in the public/ folder
  roles: [
    "CSE Undergrad",
    "URA @ DeepNet Lab",
    "AI/ML & NLP Researcher",
    "Programmer",
    "Public Speaker",
  ],
  intro: [
    "is a CSE undergraduate from Sylhet, Bangladesh, with a growing focus on Artificial Intelligence, Machine Learning and Natural Language Processing.",
    "I enjoy turning ideas into working software, from Bangla NLP research to climate-data tools for farmers. Beyond code, I lead a BNCC platoon as Cadet Sergeant, debate, and teach IELTS part-time. This site holds things I've built and notes I pick up along the way.",
  ],
  aboutTeaser:
    "I'm based in Sylhet, studying CSE at Leading University. Alongside research and programming, I lead in BNCC, debate, and teach IELTS.",
};

export type Experience = {
  role: string;
  org: string;
  period: string;
  summary: string;
};

export const experience: Experience[] = [
  {
    role: "Undergraduate Research Assistant",
    org: "DeepNet Lab",
    period: "Jul 2026 – Present",
    summary:
      "Learning and applying research methods across AI, machine learning and natural language processing.",
  },
  {
    role: "Assistant IT Secretary",
    org: "Leading University Research Society",
    period: "Nov 2026 – Present",
    summary:
      "Executive Committee 2026–27. Executive Member since Oct 2025, supporting research events, workshops and student engagement.",
  },
  {
    role: "Cadet Sergeant",
    org: "Bangladesh National Cadet Corps (BNCC)",
    period: "Jul 2025 – Present",
    summary:
      "Highest-ranking cadet of the Leading University BNCC Platoon, leading and coordinating 40+ cadets through training, camps, parades and official ceremonies.",
  },
  {
    role: "IELTS Instructor",
    org: "Part-time",
    period: "Oct 2024 – Present",
    summary:
      "Helping students improve their English communication through structured guidance and personalised strategies (IELTS Band 7.0, Listening 8.5).",
  },
  {
    role: "Campus Ambassador",
    org: "Phitron",
    period: "Dec 2025 – Dec 2026",
    summary:
      "Represented Phitron at Leading University and built student networks around programming education.",
  },
  {
    role: "Chemistry Instructor",
    org: "Excel Coaching Centre",
    period: "Sep 2024 – Mar 2025",
    summary:
      "Taught HSC-level Organic, Inorganic and Physical Chemistry with concept-based learning, quizzes and mock tests.",
  },
];

export const researchIntro =
  "My interests centre on natural language processing for Bangla, machine learning and data-driven applications. I'm developing them as an undergraduate research assistant at DeepNet Lab.";

export const researchInterests = [
  {
    title: "Bangla NLP",
    body: "Language technology for a low-resource language: text classification, harmful-content detection and data augmentation.",
  },
  {
    title: "Transformer models",
    body: "How pre-trained transformers can be adapted and evaluated for Bangla tasks with limited labelled data.",
  },
  {
    title: "Data for social good",
    body: "Turning open data, such as NASA climate data, into accessible tools for farmers and underserved communities.",
  },
];

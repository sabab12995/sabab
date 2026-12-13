/* =====================================================================
   data.js — THE MAIN FILE TO EDIT
   Every page reads its content from here. Each section contains ONE demo
   item: edit it, and copy/paste the { ... }, block to add more items.
   Put image files in the "images" folder (e.g. "images/profile.jpg").
   HTML like <strong>bold</strong> or <a href="...">link</a> works in text.
   ===================================================================== */

/* ---------- ABOUT / PERSONAL ---------- */
const DATA_PERSONAL = {
  firstName: "Mahmudur Rahman",
  lastName:  "Sabab",
  fullName:  "Mahmudur Rahman Sabab",
  photo:     "images/profile.jpeg",
  uniLine:   "Your Degree / Position<br>NSU, City, Country",
  location:  "Your Area<br>City-0000, Country",
  email:     "sabab12995@gmail.com",
  emailDisplay: "sabab12995@gmail.com",
  pronouns:  "he/him",
  subtitle:  "Your Department | Research Area 1 | Research Area 2 | Research Area 3",
  bio: [
    "This is <em>Mahmudur Rahman Sabab</em>; however, you can call me <strong>Sabab</strong>. I am studying <strong>Your Major</strong> at <a href='https://example.edu'>Your University</a>, maintaining a <strong>CGPA of X.XX/4.00</strong>.",
    "My research interests center on <strong>Topic One</strong> and <strong>Topic Two</strong>. Describe the kind of problems you work on and what you want to do next (graduate studies, collaboration, jobs, etc.).",
    "Add a paragraph about your thesis, current internship, leadership roles, or anything else you want visitors to know."
  ],
  socials: [
    { icon: "🎓", title: "Google Scholar", url: "https://scholar.google.com/" },
    { icon: "💻", title: "GitHub",         url: "https://github.com/your-username" },
    { icon: "🔬", title: "ResearchGate",   url: "https://www.researchgate.net/" }
  ],
  scholar: "https://scholar.google.com/",
  cvLink:  "https://drive.google.com/",       // link to your CV PDF
  carousel: [
    { src: "images/carousel1.jpg", alt: "Photo 1" }
  ],
  lastUpdated: "Month 2026"
};

/* ---------- NEWS (newest first) ---------- */
const DATA_NEWS = [
  { date: "Month 2026",
    text: "Submitted my first manuscript to <em>Journal Name</em>. <a href='https://example.com' target='_blank'>[Link]</a>" }
];

/* ---------- PUBLICATIONS ----------
   featured: true  -> also appears under "Selected Publications" on the About page
   paperLink: ""   -> leave empty if no link yet (the Paper button is hidden)
   me              -> your name as written in authors (highlighted)                  */
const DATA_PUBLICATIONS = [
  {
    title:   "Does process nitrous oxide change textile wastewater reuse plans? A cost-carbon groundwater analysis for the Dhaka industrial belt, Bangladesh",
    authors: ["Rupok Islam Avi", "Parth Pratim Das Pritam", "Mahmudur Rahman Sabab"],
    me:      "Mahmudur Rahman Sabab",
    badge:   "Under Review · Journal of Water Process Engineering · 2026",
    venue:   "Under Review in Journal of Water Process Engineering, 2026",
    year:    2026,
    paperLink: "https://track.authorhub.elsevier.com/?uuid=af862e20-53c1-48c6-b914-5a240035cc7e",
    image:   "images/pub1.jpg",
    abstract:"Paste the abstract of your paper here.",
    featured: true
  }
];

/* ---------- RESEARCH PAGE ---------- */
const DATA_RESEARCH = {
  intro: "My research sits at the intersection of <strong>Field One</strong> and <strong>Field Two</strong>. Write 1–2 sentences about the kind of problems you work on.",

  // status: "ongoing" | "review" | "published"
  projects: [
    {
      status: "ongoing",
      statusLabel: "● Ongoing — Thesis",
      title: "Your Ongoing Research Title",
      meta:  "Undergraduate Thesis · Department · Supervisor: Dr. Name",
      description: [
        "Describe the problem you are working on and why it matters.",
        "Describe your approach, methods, and results so far."
      ],
      tags: ["Python", "Method 1", "Method 2"]
    }
  ],

  interests: [
    { icon: "📐", title: "Research Interest One",
      text: "Short description of this interest area, the methods you use, and where you apply them." }
  ],

  timeline: [
    { date: "Month 2026", title: "Milestone title (e.g. Manuscript submitted)",
      text: "One or two lines describing what happened." }
  ],

  collaborators: [
    { name: "Dr. Supervisor Name", role: "Thesis Supervisor<br>Department, University", type: "Supervisor" }
  ],

  tools: ["Python", "Git", "LaTeX"]
};

/* ---------- AWARDS (any order; the page sorts by year) ---------- */
const DATA_AWARDS = [
  {
    year: 2025, month: "May",
    title: "1st Place — Competition Name | Organizer",
    images: ["images/award1.jpg"],
    description: "Describe the award: what the competition was, who organized it, how many teams took part, what your role was, and what you won (trophy, scholarship, certificate). Long text is automatically collapsed with a Read more button.",
    links: [{ label: "Event Website", url: "https://example.com" }]
  }
];

/* ---------- PROJECTS ---------- */
const DATA_PROJECTS = [
  {
    title: "Your Project Name",
    image: "images/project1.jpg",
    description: "One or two sentences about what the project does and what problem it solves.",
    tags: ["Python", "Flask", "SQL"],
    githubLink: "https://github.com/your-username/your-project"   // "" shows "Coming soon"
  }
];

/* ---------- CERTIFICATIONS ---------- */
const DATA_CERTS = [
  {
    title: "Certificate Name",
    image: "images/cert1.jpg",
    details: [["Institution", "Coursera / University"], ["Subject", "Subject Area"], ["Date", "May 2, 2024"]],
    skills: ["Skill 1", "Skill 2", "Skill 3"],
    verifyLink: "https://example.com/verify"
  }
];

/* ---------- CV PAGE ---------- */
const DATA_CV = {
  education: [
    { years: "2021 - 2025", degree: "B.Sc. in Your Major", school: "Your University",
      dept: "Your Department", bullets: ["CGPA: X.XX/4.00", "Undergraduate thesis on Your Topic"] }
  ],
  skills: [
    ["Programming", "Python, C/C++, SQL"],
    ["Analysis",    "Microsoft Excel, matplotlib, PowerBI"]
  ]
};

// EDIT ME: everything personal lives here.
const SITE = {
  photo: "photo.jpg", // e.g. "photo.jpg" (put the file in this folder)
  video: "", // YouTube embed link (https://www.youtube.com/embed/ID) or "video.mp4"
  hobbies: [], // e.g. ["Painting", "Badminton"]
  showDraftTags: true, // set false after you have checked every draft text
};
const PROJECTS = [
  {
    id: "data-poisoning",
    name: "Availability Data Poisoning for Privacy",
    year: "2024",
    art: "noise",
    summary:
      "Adversarial images (EM, I-FGSM) that protect data from model training and withstand JPEG compression defence.",
    stack: ["Python", "EM and I-FGSM", "Image processing"],
    desc: "Explores how small perturbations can make images hard to learn from, as a way to protect privacy. The work focused on getting past JPEG compression used as a defence.",
    challenges: [
      "Keeping perturbations effective after JPEG compression.",
      "Balancing attack strength against how visible the changes are.",
    ],
    future: [
      "Test against more defences.",
      "Measure transfer across more model architectures.",
    ],
    live: "",
    repo: "https://github.com/Munia2319/SNAP",
  },
  {
    id: "agent-orchestrator",
    name: "Multi-Agent Workflow Orchestrator",
    year: "2025",
    art: "nodes",
    summary:
      "A Blazor .NET web application that coordinates multiple AI agents.",
    stack: ["Blazor", ".NET", "AI agents"],
    desc: "A web application that orchestrates several AI agents within one workflow.",
    challenges: [
      "Passing context reliably between agents.",
      "Handling a failed step without breaking the whole workflow.",
    ],
    future: [
      "Add guardrails on agent tool calls.",
      "Add run history and monitoring.",
    ],
    live: "",
    repo: "https://github.com/Munia2319/Flow-Manager",
  },
  {
    id: "course-management",
    name: "University Course Management System",
    year: "2025",
    art: "db",
    summary:
      "A secure MySQL database with role-based access control, encryption and backups.",
    stack: ["MySQL", "RBAC", "Encryption"],
    desc: "A database design for managing university courses, with access limited by role, encrypted data and a backup strategy.",
    challenges: [
      "Defining roles that give each user only the access they need.",
      "Protecting sensitive fields while keeping queries practical.",
    ],
    future: ["Add audit logging.", "Build a web front end."],
    live: "",
    repo: "https://github.com/Munia2319/Secure_Cms_database",
  },
  {
    id: "identity-risk",
    name: "Digital Identity Renewal Risk Assessment",
    year: "2024",
    art: "shield",
    summary:
      "Risk assessment of a national identity document renewal system with ISO 27001-aligned measures.",
    stack: ["Risk assessment", "ISO/IEC 27001", "Threat modelling"],
    desc: "Identified key threats to a national Digital Identity Document renewal system and proposed security measures aligned with ISO 27001.",
    challenges: [
      "Setting a clear scope for a system with many actors.",
      "Ranking risks consistently.",
    ],
    future: [
      "Map controls to each risk in a register.",
      "Reassess after controls are applied.",
    ],
    live: "",
    repo: "https://github.com/Munia2319/Risk-Assessment-of-Renewal-of-DID",
  },
];
const POSTS = [
  {
    title: "From Dhaka to Luxembourg",
    text: [
      "I studied Computer Science and Engineering at Jahangirnagar University in Bangladesh, and worked as a full stack developer at BuyNow in Dhaka in 2022.",
      "In 2023 I received the Erasmus Mundus scholarship for the CYBERUS master's in software cybersecurity, a joint programme with the University of Luxembourg and Université Bretagne Sud. Along the way I also attended a winter school at Tallinn University of Technology in Estonia.",
    ],
  },
  {
    title: "My first time attacking a model",
    text: [
      "In May 2024 I joined Radboud University in the Netherlands as a research intern, working on data poisoning, adversarial example generation with I-FGSM, and image processing.",
      "The poisons reduced robust accuracy by up to 10%. I continued in AI security in 2025 at SnT in Luxembourg, studying threat models where the attacker has only limited access and partial knowledge.",
    ],
  },
];

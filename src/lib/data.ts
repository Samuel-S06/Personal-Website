export const personalInfo = {
  name: "Samuel Sosa",
  location: "Los Angeles, California",
  email: "sosamuel@seas.upenn.edu",
  github: "https://github.com/Samuel-S06",
  linkedin: "https://www.linkedin.com/in/samuel-sosa-298163253",
  profilePicture: "/Headshot_3.jpg",
  heroDescription:
    "Hi, I’m Samuel Sosa, an aspiring software engineer with a strong interest in machine learning research and full-stack development. I enjoy creating web projects that use AI in creative and practical ways, like building smarter tools, interactive apps, or helpful automation. When I’m not coding, you’ll likely find me running outdoors, reading classic novels (think Slaughterhouse-Five), or exploring the art of calligraphy.",
};

export const workExperience = [
  {
    company: "California Institute of Technology",
    location: "Pasadena, CA",
    position: "Software Engineering Intern",
    period: "May 2025 – Aug 2025",
    achievements: [
    "Implemented sequential pattern training for a Neural Cellular Automata (NCA) model in JAX, achieving over 90% accuracy in pattern regeneration tasks.",
    "Developed 15+ comprehensive unit tests using JAX and Optax, ensuring 100% test coverage and reproducibility across training runs.",
    "Created visualization pipelines with Matplotlib and ImageIO to monitor and analyze pattern growth and regeneration."
    ],
  },
  {
    company: "Stanford University",
    location: "Remote",
    position: "Research Assistant",
    period: "June 2023 – Aug 2024",
    achievements: [
      "Implemented Fully Parameterized Quantile Functions (FQF) for distributional reinforcement learning with Soft Actor-Critic.",
      "Built and trained a CNN-based behavior cloning model for Snake using datasets from human and heuristic gameplay.",
      "Achieved 93% test accuracy in predicting player actions, demonstrating effective imitation learning from logged data."
    ],
  },
];

export const education = [
  {
    institution: "University of Pennsylvania",
    location: "Philadelphia, Pennsylvania",
    degree: "Computer Science, B.S.",
    period: "2024 - 2028",
    achievements: [
      "Vice President of Events of Wharton Data Analytics Club (WUDAC)",
      "Writer-Editor of Penn Undergraduate Science Journal",
      "Latin America Committee of Wharton International Business and Economics Club (WIBEC)",
    ],
  },
];
export const skills = {
  programmingLanguages: [
    "Java",
    "Python",
    "JavaScript",
    "OCaml",
  ],
  frontendDevelopment: [
    "HTML/CSS",
    "JavaScript",
    "React",
  ],
  backendDevelopment: ["Node.js", "Express.js", "Java", "Python"],
  databaseAndStorage: ["NoSQL (MongoDB)"],
  cloudAndDevOps: ["AWS"],
  toolsAndServices: [
    "Testing (Postman, JUnit, pytest)",
    "Machine Learning (JAX, Optax)",
  ],
};

export const projects = [
  {
    title: "Neural Cellular Automata | May 2025 - Aug 2025",
    github: "https://github.com/Samuel-S06/CalTech2025_RD-CRN_Project",
    description: [
      "Reimplemented Neural Cellular Automata (NCA), a model where cells change based on neighbor interactions to create patterns and images, in JAX",
      "Conducted sequential pattern formation experiments to mimic natural processes, such as butterfly wing development, using Optax for gradient optimization",
      "Verified that both JAX and TensorFlow implementations produced matching results, confirming correctness and reproducibility",
      "Developed visualization pipelines to monitor NCA growth, generating animations from training frames with Matplotlib and imageio",
    ],
  },
  {
    title: "Online Bookstore | June 2025 – July 2025",
    github: "https://github.com/loremipsum/dolorapp",
    description: [
      "Developed a full-stack bookstore website using the MERN (MongoDB, Express, React, Node.js) stack for browsing, searching, and managing books.",
      "Built a responsive React frontend with interactive components for adding, editing, and deleting book entries.",
      "Implemented a Node.js + Express backend connected to MongoDB Atlas (free tier), enabling efficient CRUD operations on a book inventory scalable to 200k+ records.",
    ],
  },
];

export const awards = [
  {
    name: "Gertz Hack Club Founder",
    issuer: "Hack Club",
    date: "Jan 2024",
    type: "Taught HTML/CSS to 10+ students; led first student-run coding club in school history.",
    position: "Web Dev",
  },
  {
    name: "Best Design Award",
    issuer: "NASA JPL Invention Challenge",
    date: "Nov 2023",
    type: "Co-Captain of 5+ person team; received award out of 44 entries",
    position: "Robotics",
  },
  {
    name: "Best Research Paper",
    issuer: "Lumiere Education",
    date: "July 2023",
    type: "6000-word ML paper on skin lesion classication",
    position: "Research",
  },
];

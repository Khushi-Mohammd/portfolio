// Skills Section Logo's
import htmlLogo from "./tech_logo/html.png";
import cssLogo from "./tech_logo/css.png";
import javascriptLogo from "./tech_logo/javascript.png";
import reactjsLogo from "./tech_logo/reactjs.png";
import reduxLogo from "./tech_logo/redux.png";
import tailwindcssLogo from "./tech_logo/tailwindcss.png";
import materialuiLogo from "./tech_logo/materialui.png";
import bootstrapLogo from "./tech_logo/bootstrap.png";
import springbootLogo from "./tech_logo/springboot.png";
import nodejsLogo from "./tech_logo/nodejs.png";
import expressjsLogo from "./tech_logo/express.png";
import mysqlLogo from "./tech_logo/mysql.png";
import mongodbLogo from "./tech_logo/mongodb.png";
import firebaseLogo from "./tech_logo/firebase.png";
import cLogo from "./tech_logo/c.png";
import cppLogo from "./tech_logo/cpp.png";
import javaLogo from "./tech_logo/java.png";
import pythonLogo from "./tech_logo/python.png";
import typescriptLogo from "./tech_logo/typescript.png";
import gitLogo from "./tech_logo/git.png";
import githubLogo from "./tech_logo/github.png";
import vscodeLogo from "./tech_logo/vscode.png";
import postmanLogo from "./tech_logo/postman.png";
import mcLogo from "./tech_logo/mc.png";
import figmaLogo from "./tech_logo/figma.png";
import netlifyLogo from "./tech_logo/netlify.png";
import vercelLogo from "./tech_logo/vercel.png";
import postgreLogo from "./tech_logo/postgre.png";
import csharpLogo from "./tech_logo/csharp.png";

// Education Section Logo's
import glaLogo from "./education_logo/gla_logo.png";
import bsaLogo from "./education_logo/bsa_logo.png";
import vpsLogo from "./education_logo/vps_logo.png";

// Project Section Logo's
import dreamForgeImage from "./project_logo/dream_forge.png";
import neuraChatAIImage from "./project_logo/neura_chat.png";
import wanderLustImage from "./project_logo/wanderlust.png";

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Material UI", logo: materialuiLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node JS", logo: nodejsLogo },
      { name: "Express JS", logo: expressjsLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "MongoDB", logo: mongodbLogo },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Compass", logo: mcLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
];

export const education = [
  {
    id: 0,
    img: glaLogo,
    school: "GLA University, Mathura",
    date: "Sept 2022 - July 2024",
    grade: "7.81 CGPA",
    desc: "I have completed my Master's degree (MCA) in Computer Applications from GLA University, Mathura. During my time at GLA, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at GLA University has been instrumental in shaping my technical abilities and professional growth.",
    degree: "Master of Computer Applications - MCA",
  },
  {
    id: 1,
    img: bsaLogo,
    school: "BSA College, Mathura",
    date: "Sept 2018 - Aug 2021",
    grade: "73.2%",
    desc: "I completed my Bachelor's degree in Computer Science (B.Sc.) from BSA College, Mathura. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at BSA College allowed me to work on projects that applied theoretical concepts to real-world problems.",
    degree: "Bachelor of Science - BSC (Computer Science)",
  },
  {
    id: 2,
    img: vpsLogo,
    school: "Vatsalya Public School Govardhan, Mathura",
    date: "Apr 2017 - March 2018",
    grade: "78%",
    desc: "I completed my class 12 education from Vatsalya Public School, Govardhan, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
    degree: "CBSE(XII) - PCM with Computer Science",
  },
  {
    id: 3,
    img: vpsLogo,
    school: "Vatsalya Public School Govardhan, Mathura",
    date: "Apr 2015 - March 2016",
    grade: "87.5%",
    desc: "I completed my class 10 education from Vatsalya Public School, Govardhan, under the CBSE board, where I studied Science with Computer.",
    degree: "CBSE(X), Science with Computer Application",
  },
];

export const projects = [
  {
    id: 0,
    title: "DreamForge",
    description:
      "A full-stack MERN application that lets users generate AI-powered images using the ClipDrop API and purchase credits securely via Stripe. It features JWT authentication, real-time credit management, and a modern, responsive UI built with React, TailwindCSS, and Framer Motion.",
    image: dreamForgeImage,
    tags: [
      "React",
      "MongoDB",
      "Mongoose",
      "Express",
      "Node.js",
      "TailwindCSS",
      "Framer Motion",
      "React Router",
      "Axios",
      "JWT",
      "Stripe",
      "ClipDrop API",
    ],
    github: "https://github.com/Khushi-Mohammd/dream-forge",
    webapp: "https://dream-forge.onrender.com",
  },
  {
    id: 1,
    title: "NeuraChat AI",
    description:
      "A full-stack MERN chat application that leverages OpenAI's GPT models to deliver real-time, intelligent conversations. It supports multi-threaded chats, persistent storage with MongoDB, and a sleek, responsive React interface for a seamless user experience.",
    image: neuraChatAIImage,
    tags: [
      "React",
      "MongoDB",
      "Mongoose",
      "Express",
      "Node.js",
      "CSS",
      "Context API",
      "OpenAI API",
    ],
    github: "https://github.com/Khushi-Mohammd/NeuraChat-AI",
    webapp: "https://neurachat-ai.onrender.com",
  },
  {
    id: 2,
    title: "Wanderlust",
    description:
      "A full-stack MERN web application that lets users explore, create, and manage travel listings with integrated reviews and maps. It features secure authentication with Passport.js, Cloudinary-powered image uploads, and geolocation using the OpenCage API and Leaflet.js, all wrapped in a responsive, user-friendly Bootstrap interface.",
    image: wanderLustImage,
    tags: [
      "MongoDB",
      "Mongoose",
      "Express",
      "Node.js",
      "EJS",
      "JavaScript",
      "Bootstrap",
    ],
    github: "https://github.com/Khushi-Mohammd/Wanderlust",
    webapp: "https://wanderlust-project-wgvw.onrender.com/listings",
  },
];

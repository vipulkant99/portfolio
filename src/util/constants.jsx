import { FaGithub } from "react-icons/fa6";
import { IoNewspaperOutline } from "react-icons/io5";

export const jobTitles = [
  "Mobile Developer",
  "Software Developer",
  "Full-Stack Developer | GenAI",
];

// The first sentence of About, and the rest of it
export const aboutIntro =
  "Full-stack developer with 3+ years of experience building mobile and web applications, from the first screen to the backend behind it.";

export const aboutDetails =
  "I currently work at HouzeGuru, an early-stage consumer tech startup, where I build Flutter apps and Node.js services for A Wise Home, an AI-powered home management platform for Indian families. I work mainly with Flutter, Node.js and PostgreSQL, and I'm increasingly focused on backend engineering and applied GenAI, including LLM-based systems and RAG pipelines.";

// Languages, frontend and version control
export const FrontendStacks = [
  {
    name: "Dart",
    src: "/techstack/dart.svg",
  },
  {
    name: "Javascript",
    src: "/techstack/js.svg",
  },
  {
    name: "TypeScript",
    src: "/techstack/typescript.svg",
  },
  {
    name: "Python",
    src: "/techstack/python.svg",
  },
  {
    name: "HTML",
    src: "/techstack/html.svg",
  },
  {
    name: "CSS",
    src: "/techstack/css.svg",
  },
  {
    name: "Tailwind CSS",
    src: "/techstack/tailwind.svg",
  },
  {
    name: "Flutter",
    src: "/techstack/flutter.svg",
  },
  {
    name: "React.js",
    src: "/techstack/reactjs.svg",
  },
  {
    name: "Next.js",
    src: "/techstack/nextjs.svg",
  },
  {
    name: "Git",
    src: "/techstack/git.svg",
  },
  {
    name: "GitHub",
    src: "/techstack/github.svg",
  },
];

// Backend, databases, cloud and AI
export const BackendStacks = [
  {
    name: "Node.js",
    src: "/techstack/node.svg",
  },
  {
    name: "Express.js",
    src: "/techstack/expressjs.svg",
  },
  {
    name: "PostgreSQL",
    src: "/techstack/postgresql.svg",
  },
  {
    name: "Mongo DB",
    src: "/techstack/mongo.svg",
  },
  {
    name: "MySQL",
    src: "/techstack/sql.svg",
  },
  {
    name: "Firebase",
    src: "/techstack/firebase.svg",
  },
  {
    name: "Supabase",
    src: "/techstack/supabase.svg",
  },
  {
    name: "Docker",
    src: "/techstack/docker.svg",
  },
  {
    name: "GCP",
    src: "/techstack/gcp.svg",
  },
  {
    name: "Linux",
    src: "/techstack/linux.svg",
  },
  {
    name: "OpenAI API",
    src: "/techstack/openai.svg",
  },
  {
    name: "LangChain",
    src: "/techstack/langchain.svg",
  },
];

export const EducationTimeline = [
  {
    start: "2017",
    time: "2017 - 2020",
    degree: "Bachelor of Computer Applications (BCA)",
    company: "GLA University",
  },
  {
    start: "2020",
    time: "2020 - 2022",
    degree: "Master of Computer Applications (MCA)",
    company: "GLA University",
  },
];

export const certificates = [
  {
    name: "Supervised Machine Learning",
    issuer: "DeepLearning.AI",
    logo: "/certificates/deeplearning.png",
    logoSize: "h-9 w-9",
  },
  {
    name: "Introduction to Machine Learning with Python",
    issuer: "IBM",
    logo: "/certificates/ibm.svg",
    logoSize: "w-11",
  },
  {
    name: "NodeJS – The Complete Guide",
    issuer: "Udemy",
    logo: "/certificates/udemy.svg",
    logoSize: "h-8",
  },
];

export const WorkTimeline = [
  {
    index: 0,
    start: "2025",
    time: "September 2025 – Present",
    company: "HouzeGuru Technologies Pvt. Ltd.",
    title: "Software Consultant",
    content: [
      "Built the Calendar module end-to-end, covering the Flutter UI and the Node.js/Express REST APIs.",
      "Developed the Location Tracking module in Flutter, with consent-based tracking and geofencing alerts.",
      "Built REST APIs across multiple modules using Node.js, Express and PostgreSQL.",
      "Resolved UI and functional bugs beyond my core modules.",
    ],
  },
  {
    index: 1,
    start: "2022",
    time: "February 2022 – February 2024",
    company: "Esparse Matrix Solutions Pvt. Ltd.",
    title: "Junior Flutter Developer",
    content: [
      "Developed production-grade Flutter applications with Firebase integrations.",
      "Published and maintained apps on Google Play Store and Apple App Store.",
      "Integrated REST APIs for real-time data synchronization.",
    ],
  },
];

export const projectDetails = [
  {
    title: "Avinya",
    image: "/project/avinya.png",
    info: "A learning app for schools, coaching centers and instructors. Students can watch their classes, take quizzes, and view or download study materials.",
    techStack: [
      {
        name: "Flutter",
        src: "/techstack/flutter.svg",
      },
      {
        name: "Node.js",
        src: "/techstack/node.svg",
      },
      {
        name: "Express.js",
        src: "/techstack/expressjs.svg",
      },
      {
        name: "MongoDB",
        src: "/techstack/mongo.svg",
      },
    ],
  },
  {
    title: "Avinya Admin",
    image: "/project/avinya_admin.png",
    info: "The teacher's side of Avinya, where instructors can post lectures, share notes and create quizzes for their students.",
    techStack: [
      {
        name: "Flutter",
        src: "/techstack/flutter.svg",
      },
      {
        name: "Node.js",
        src: "/techstack/node.svg",
      },
      {
        name: "Express.js",
        src: "/techstack/expressjs.svg",
      },
      {
        name: "MongoDB",
        src: "/techstack/mongo.svg",
      },
    ],
  },
  {
    title: "Node Shop",
    image: "/project/node-shop.png",
    info: "Node Shop is a scalable e-commerce backend using Node.js, Express.js, and MongoDB, with WebSocket integration for real-time order status and inventory updates. Designed and developed RESTful APIs for product, user, and cart management. Integrated Stripe for secure payments and implemented role-based access control for admin and users.",
    techStack: [
      {
        name: "Node.js",
        src: "/techstack/node.svg",
      },
      {
        name: "Express.js",
        src: "/techstack/expressjs.svg",
      },
      {
        name: "MongoDB",
        src: "/techstack/mongo.svg",
      },
    ],
  },
  {
    title: "LA Logistics",
    image: "/project/la.png",
    info: "A delivery app for logistics companies. Delivery staff can scan packages, update their status and track their location.",
    techStack: [
      {
        name: "Flutter",
        src: "/techstack/flutter.svg",
      },
      {
        name: "Node.js",
        src: "/techstack/node.svg",
      },
      {
        name: "Express.js",
        src: "/techstack/expressjs.svg",
      },
      {
        name: "MongoDB",
        src: "/techstack/mongo.svg",
      },
    ],
  },
  {
    title: "LA Logistics Office",
    image: "/project/la_office.png",
    info: "The admin side of LA Logistics, where office staff can track delivery staff, assign new packages, and update or remove existing ones.",
    techStack: [
      {
        name: "Flutter",
        src: "/techstack/flutter.svg",
      },
      {
        name: "Node.js",
        src: "/techstack/node.svg",
      },
      {
        name: "Express.js",
        src: "/techstack/expressjs.svg",
      },
      {
        name: "MongoDB",
        src: "/techstack/mongo.svg",
      },
    ],
  },
  {
    title: "The Wild Oasis",
    image: "/project/wild-oasis.png",
    info: "The Wild Oasis is a hotel cabin booking application for staff to handle cabin reservations, customer check-ins, and check-outs efficiently. Implemented features for creating and managing cabins, tracking availability, and managing customer details. Designed a dynamic dashboard to display real-time booking data, occupancy rates, and overall hotel performance metrics.",
    techStack: [
      {
        name: "Javascript",
        src: "/techstack/js.svg",
      },
      {
        name: "React.js",
        src: "/techstack/reactjs.svg",
      },
      {
        name: "Supabase.js",
        src: "/techstack/supabase.svg",
      },
    ],
  },
];

export const testimonialData = [
  {
    name: "Aditya B Raj Sharma",
    title: "Solution Engineer at Cashfree",
    img: "/testmonial/aditya1.jpeg",
    info: "A reliable and skilled Flutter developer, Vipul consistently delivers high-performance, cross-platform apps with seamless backend integration and clean UI/UX. His strong grasp of databases, RESTful APIs, and end-to-end functionality, paired with a collaborative and solution-oriented mindset, makes him a valuable asset to any team.",
    link: "https://www.linkedin.com/in/adityabraj/",
  },
  {
    name: "Nikhil Chimurkar",
    title: "Founder at Spam.It",
    img: "/testmonial/nikhil.jpg",
    info: "Vipul is a solid Flutter dev who’s great at building smooth, responsive apps. He’s super comfortable with Firebase, real-time updates, animations, and state management. Always writes clean, maintainable code and thinks through the full user flow. Easy to work with, quick to debug, and always ready to jump in with solutions.",
    link: "https://www.linkedin.com/in/nikhil-ch2701",
  },
  {
    name: "Varun Patel",
    title: "Big Data Engineer at Optum",
    img: "/testmonial/vaun.jpeg",
    info: "A dependable and proficient full-stack web developer, Vipul excels in building responsive, scalable applications using React, Node.js, Express.js, and MongoDB. His strong command of both frontend and backend technologies, combined with clean coding practices and API integration skills, enables him to deliver smooth, end-to-end solutions. Vipul’s attention to performance, clarity in UI development, and backend logic makes him a valuable contributor to any modern web project.",
    link: "https://www.linkedin.com/in/varunpatel06/",
  },
  {
    name: "Esparse Matrix Solutions Pvt. Ltd.",
    title: "",
    img: "/testmonial/esparse.png",
    info: "During his tenure from February 2022 to February 2024, Vipul played a key role in developing and publishing mobile applications for both Google Play and App Store. His expertise in Flutter, Firebase integration, and API collaboration consistently elevated our projects.",
    link: "https://www.linkedin.com/company/sparse-matrix-solutions/posts/?feedView=all",
  },
  {
    name: "Shubhangi Kumari",
    title: "Associate Consultant at Capgemini",
    img: "/testmonial/shubhangi.jpeg",
    info: "I’ve had the privilege of working alongside Vipul Kant Chaturvedi, a highly skilled and versatile Flutter Developer and Full Stack Developer, and I can confidently say that he is an exceptional professional with a rare combination of technical expertise and team-oriented mindset. His dedication, attention to detail, and ability to adapt quickly to new technologies have made him an invaluable asset to our team. Any organization would be fortunate to have someone of Vipul’s caliber, and I look forward to seeing the great things he continues to accomplish.",
    link: "https://www.linkedin.com/in/shubhangi-kumari-399732214/",
  },
  {
    name: "Vishalsingh Rajput",
    title: "Director at Esparse Matrix Solutions Pvt. Ltd.",
    img: "/testmonial/vishal.jpeg",
    info: "Working with Vipul was a pleasure — his problem-solving skills, adaptability, and dedication stood out in every project. He approached challenges with creativity and delivered high-quality results on time.",
    link: "https://www.linkedin.com/in/vishalsingh-rajput-651a9925/",
  },
];

export const socials = [
  {
    title: "LinkedIn",
    description: "in/vipul-99",
    href: "https://www.linkedin.com/in/vipul-99/",
    icon: <img src="/socials/linkedin.svg" alt="LinkedIn" className="h-12 w-12 object-contain" />,
  },
  {
    title: "GitHub",
    description: "vipulkant99",
    href: "https://github.com/vipulkant99",
    icon: <FaGithub className="h-12 w-12" />,
  },
  {
    title: "Email",
    description: "vcvedi99@gmail.com",
    href: "mailto:vcvedi99@gmail.com",
    icon: <img src="/socials/google.svg" alt="Google" className="h-12 w-12 object-contain" />,
  },
  {
    title: "X",
    description: "@vipulkant99",
    href: "https://x.com/vipulkant99",
    icon: <img src="/socials/x.svg" alt="X" className="h-12 w-12 object-contain dark:invert" />,
  },
  {
    title: "Resume",
    description: "Download PDF",
    href: "/resume.pdf",
    icon: <IoNewspaperOutline className="h-12 w-12" />,
  },
];

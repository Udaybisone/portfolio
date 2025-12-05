export const projects = [
  {
    title: "E-Learning Website",
    period: "2024",
    description:
      "A MERN-based e-learning platform with separate roles for instructors and students, enabling course creation, browsing, and secure purchases.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "RTK Query",
      "JWT"
    ],
    challenges: [
      "Built a full MERN stack system supporting 2 user roles, with secure login/signup and a user-friendly course browsing and purchase experience.",
      "Implemented 3-layer secure authentication and authorization using JWT, middleware, and cookie-based token storage with proper CORS configuration.",
      "Integrated React with Redux Toolkit and RTK Query for centralized state management across 15+ pages, improving performance and responsiveness."
    ],
    github: "https://github.com/Udaybisone/E-Learning",
    demo: "https://e-learning-frontend-wedt.onrender.com/"
  },
  {
    title: "StrangerCam",
    period: "2024",
    description:
      "A real-time random video chat app with peer-to-peer streaming for two-way audio and video communication.",
    technologies: ["EJS", "Node.js", "Express.js", "WebRTC", "Socket.IO"],
    challenges: [
      "Developed low-latency peer-to-peer video calling using WebRTC and Socket.IO, ensuring smooth 2-way audio/video sync.",
      "Architected live user matching logic to instantly pair random users for real-time video and text chat.",
      "Designed an intuitive real-time chat interface with robust connection handling for a smooth user experience."
    ],
    github: "https://github.com/Udaybisone/StrangerCam",
    demo: "https://video-calling-app-4s8b.onrender.com/"
  },
  {
    title: "MediMeet",
    period: "2024",
    description:
      "A doctor appointment booking platform with dashboards and role-based access for patients, doctors, and admins.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Axios", "JWT"],
    challenges: [
      "Implemented secure booking flow and dashboards with role-based access for patients, doctors, and admins using JWT.",
      "Used React Context API for centralized state management and smooth data handling across different user roles.",
      "Leveraged Axios for efficient API communication and improved performance across protected routes."
    ],
    github: "https://github.com/Udaybisone/MediMeet",
    demo: "https://medimeet-rp9a.onrender.com/"
  }
];

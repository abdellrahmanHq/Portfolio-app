export const ROLES = [
  'Intelligent Systems Engineer',
  'Full-Stack Web Developer',
  'Machine Learning Engineer',
  'Computer Vision Developer',
];

export const STATS = [
  { label: 'Built & Deployed', number: 8, prefix: '+', suffix: ' Projects', accent: 'cyan' },
  { label: 'Academic Standing', text: '93% GPA', accent: 'amber' },
  { label: 'Based In', text: 'Amman, Jordan', accent: 'violet' },
  { label: 'Experience', number: 4, prefix: '+', suffix: ' Months ', accent: 'cyan' },
];

export const PROJECTS = [
  { id: '01', tag: 'Robotics', title: 'Monitoring Submarine Robot (MSR)', description: 'An autonomous underwater vehicle (AUV) integration utilizing a YOLOv11 computer vision model to detect and classify real-time coral health metrics in marine environments.', link: 'https://github.com/abdellrahmanHq/Monitoring-Submarine-Robot-MSR-' },
  { id: '02', tag: 'Web', title: 'Vnews Website', description: 'A full-stack production news application built with a responsive React frontend ecosystem powered by a structured Ruby on Rails REST API.', link: 'https://github.com/abdellrahmanHq/Vnews' },
  { id: '03', tag: 'AI', title: 'Gemini Chatbot', description: 'An AI-powered conversational application designed with Streamlit, leveraging the Gemini API for highly optimized contextual question-answering systems.', link: 'https://github.com/abdellrahmanHq/gemini-chatbot' },
  { id: '04', tag: 'Web', title: 'E-Commerce Platform', description: 'A scalable web shop application featuring full product lifecycle management, cart states, safe routing protocols, and custom database lookups.', link: 'https://github.com/abdellrahmanHq/E-commerce' },
  { id: '05', tag: 'Web', title: 'School Website Portal', description: 'A multi-user portal tailored for academic structures, simplifying grade registers, tracking dynamic student dashboards, and organizing administration access blocks.', link: 'https://github.com/abdellrahmanHq/school_api' },
  { id: '06', tag: 'Web', title: 'My Blog', description: 'A high-performance personal publishing canvas configured for ultra-fast content loading, structured layouts, and fluid Markdown integration.', link: 'https://github.com/abdellrahmanHq/My-Blog-' },
  { id: '07', tag: 'Web', title: 'Responsive Web App', description: 'A modern framework project targeting mobile-first optimization loops, dynamic fluid columns, and flexible layouts across all screen viewport sizes.', link: 'https://github.com/abdellrahmanHq/responsive-web-app' },
  { id: '08', tag: 'AI', title: 'IMDB Clone App', description: 'A modular cinematic database explorer that consumes public movie APIs to handle lighting-fast client-side sorting, search filters, and detail modals.', link: 'https://github.com/abdellrahmanHq/IMDB-Clone-App' },
];

export const FILTERS = ['All', 'AI', 'Robotics', 'Web'];

export const SKILL_GROUPS = [
  { category: 'Languages', accent: 'cyan', skills: ['Python', 'Ruby', 'C', 'C++', 'C#', 'JavaScript', 'HTML5', 'CSS'] },
  { category: 'Full Stack Development', accent: 'emerald', skills: ['React', 'Ruby on Rails', 'Node.js', '.NET', 'SQL', 'NoSQL', 'Bootstrap', 'Ajax', 'Git/GitHub'] },
  { category: 'AI', accent: 'violet', skills: ['TensorFlow', 'Scikit-Learn', 'PyTorch', 'OpenCV', 'YOLO'] },
  { category: 'Robotics & Hardware', accent: 'amber', skills: ['ROS2', 'Arduino', 'Jetson Nano', 'LEGO Mindstorms', 'MATLAB', 'Linux'] },
];

export const SECTIONS = ['About', 'Projects', 'Experience', 'Skills', 'Education', 'Contact'];

export const EXPERIENCE = [
  { 
    role: 'Teacher Assistant', 
    company: 'Tafilah Technical University', 
    duration: '1 March 2026 – 1 June 2026', 
    buttonText: 'view_credentials()', 
    certLink: 'https://drive.google.com/file/d/16Gd24zZrLPsDxFWytTJw3xJxrMVNq4-W/view?usp=sharing' 
  },
  { 
    role: 'Full Stack Developer Intern', 
    company: 'Vertex Solutions', 
    duration: 'June 2026 – Present', 
    buttonText: 'view_platform()', 
    certLink: 'https://www.facebook.com/profile.php?id=61584941754895' 
  },
];

export const EDUCATION = [
  { 
    degree: 'Bachelor in Intelligent Systems Engineering', 
    school: 'Tafilah Technical University', 
    detail: '2021 – 2026 · Excellent Grade (93%)', 
    certLink: 'https://drive.google.com/file/d/1czU134_mtFbc0ltI1iJI2ZNnJ2pvS7WZ/view?usp=sharing' 
  },
  { 
    degree: 'Erasmus+ Global Exchange Program', 
    school: 'Technical University of Ostrava', 
    detail: 'International Mobility Semester', 
    certLink: 'https://drive.google.com/file/d/1fiC7v6-onJ-xlUf_MfxqIlCggl6aYkoR/view?usp=sharing' 
  },
  { 
    degree: 'English for Business Interviews', 
    school: 'Berlitz Language Center, Jordan', 
    detail: 'Professional Workshop Certification', 
    certLink: 'https://drive.google.com/file/d/1siFfDkY1LDN6o-r-V5zarV6aLasUnxkT/view?usp=sharing' 
  },
];
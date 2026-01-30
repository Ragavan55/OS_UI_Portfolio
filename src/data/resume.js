// Resume data for Ragavan Aruchamy
export const resumeData = {
  personal: {
    name: 'RAGAVAN ARUCHAMY',
    location: 'Udumalpet, Tiruppur, Tamil Nadu, India – 642207',
    phone: '+91 9025969735',
    email: 'ragavana12@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ragavan-a-860a4425b/',
    github: 'https://github.com/Ragavan55'
  },
  
  summary: `Junior Full Stack Developer with hands-on experience in React, Next.js, Django and the MERN stack. Built and deployed real-world applications including dashboards, blog platforms and business systems through internships and ongoing production work. Strong problem-solver with solid fundamentals in REST APIs, databases and responsive UI development.`,
  
  skills: {
    languages: ['Python', 'C++', 'JavaScript'],
    frontend: ['HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'React.js', 'Next.js'],
    backend: ['Django', 'Node.js', 'Express.js', 'REST APIs'],
    databases: ['MySQL', 'MongoDB'],
    tools: ['Git', 'GitHub', 'VS Code', 'Postman', 'Firebase', 'Eclipse', 'Arduino IDE', 'GitHub Copilot', 'ThingSpeak (IoT)'],
    soft: ['Problem Solving', 'Teamwork', 'Time Management', 'Flexibility', 'Resilience', 'Attentiveness']
  },
  
  experience: [
    {
      title: 'Frontend Developer (On-site)',
      company: 'Advart Technologies Pvt. Ltd',
      location: 'Coimbatore',
      period: 'Sep 2025 – Present',
      points: [
        'Developing and maintaining a web-based product ("Dot") using Next.js (React), TypeScript and Tailwind CSS',
        'Developed 20+ reusable UI components, reducing development time by 30%',
        'Building dashboards and forms based on product requirements',
        'Integrating REST APIs and supporting backend workflows using Python and MySQL',
        'Contributing to performance improvements and clean, reusable frontend architecture'
      ]
    },
    {
      title: 'MERN Full Stack Intern (On-site)',
      company: 'KGiSL Microcollege',
      location: 'Coimbatore',
      period: 'Jun 2025 – Aug 2025',
      points: [
        'Developed core modules for a real-time Placement Management System using MongoDB, Express.js, React.js and Node.js',
        'Worked on student onboarding, placement tracking, admin workflows and dashboard features',
        'Implemented CRUD functionality and integrated frontend with backend services'
      ]
    },
    {
      title: 'Python Full Stack Developer Intern (On-site)',
      company: 'Nandha InfoTech Pvt. Ltd',
      location: 'Coimbatore',
      period: 'Jan 2025 – Feb 2025',
      points: [
        'Built a Django blog application with authentication, media uploads, comments, likes and moderation features',
        'Developed backend logic and templates to support end-to-end blog workflows'
      ]
    },
    {
      title: 'MERN Stack Development Intern (Online)',
      company: 'NoviTech',
      location: 'Coimbatore',
      period: 'Jul 2024 – Aug 2024',
      points: [
        'Developed full-stack web applications using MERN stack with complete CRUD operations',
        'Worked on API integration and frontend components for end-user features'
      ]
    },
    {
      title: 'Web Development Intern (Online)',
      company: 'Neha Solutions',
      location: 'Coimbatore',
      period: 'Feb 2024 – Mar 2024',
      points: [
        'Built responsive static and dynamic webpages using HTML, CSS and JavaScript',
        'Improved UI consistency and usability through structured styling and layouts'
      ]
    }
  ],
  
  projects: [
    {
      name: 'Business Management Web Application',
      tech: 'Next.js, TypeScript, Tailwind CSS, REST APIs, Python, MySQL',
      status: 'Production',
      points: [
        'Contributed to building a production-level business management system from scratch',
        'Developed UI components, dashboards and forms; integrated APIs',
        'Collaborated with cross-functional team'
      ]
    },
    {
      name: 'Blog Website',
      tech: 'Django, Bootstrap, HTML, JavaScript',
      points: [
        'Built a full-stack blogging platform with secure authentication and role-based moderation',
        'Implemented post creation/editing, media uploads, comments, likes and admin controls'
      ]
    },
    {
      name: 'Expense Tracker Application',
      tech: 'MongoDB, Express.js, React.js, Node.js (MERN)',
      points: [
        'Developed an expense management app to add, view and delete transactions',
        'Implemented real-time balance calculation and persistent storage'
      ]
    },
    {
      name: 'Sea Border Detection System',
      tech: 'Django, Bootstrap, IoT',
      points: [
        'Developed a location-based geo-alert system integrating Django with IoT sensors',
        'Triggered alerts for sea border crossing detection'
      ]
    },
    {
      name: 'Fire Service Management Dashboard',
      tech: 'Django, Bootstrap',
      points: [
        'Designed and built a centralized dashboard to monitor incidents, personnel and resource allocation',
        'Included geo-mapping visualization for operational tracking'
      ]
    }
  ],
  
  education: [
    {
      degree: 'B.E. Computer Science and Engineering',
      institution: 'Akshaya College of Engineering and Technology',
      period: '2022 – 2026',
      grade: 'CGPA: 8.2'
    },
    {
      degree: 'HSC',
      institution: 'Annai Abirami Matric Hr. Sec. School',
      period: '2020 – 2022',
      grade: '83.1%'
    },
    {
      degree: 'SSLC',
      institution: 'Annai Abirami Matric Hr. Sec. School',
      period: '2018 – 2020',
      grade: '96%'
    }
  ]
};

// Helper function to format resume as text
export function formatResume() {
  return `RAGAVAN ARUCHAMY
Udumalpet, Tiruppur, Tamil Nadu, India – 642207
Phone: +91 9025969735 | Email: ragavana12@gmail.com
LinkedIn: https://www.linkedin.com/in/ragavan-a-860a4425b/
GitHub: https://github.com/Ragavan55

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY

${resumeData.summary}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TECHNICAL SKILLS

• Languages: ${resumeData.skills.languages.join(', ')}
• Frontend: ${resumeData.skills.frontend.join(', ')}
• Backend: ${resumeData.skills.backend.join(', ')}
• Databases: ${resumeData.skills.databases.join(', ')}
• Tools/Platforms: ${resumeData.skills.tools.join(', ')}
• Soft Skills: ${resumeData.skills.soft.join(', ')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXPERIENCE

${resumeData.experience.map(exp => `${exp.title} — ${exp.company}
${exp.location} | ${exp.period}

${exp.points.map(p => `• ${p}`).join('\n')}

─────────────────────────────────────────────────────────────────────`).join('\n\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROJECTS

${resumeData.projects.map(proj => `${proj.name}
${proj.tech}
${proj.points.map(p => `• ${p}`).join('\n')}

─────────────────────────────────────────────────────────────────────`).join('\n\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EDUCATION

${resumeData.education.map(edu => `• ${edu.degree}
  ${edu.institution}
  ${edu.period} | ${edu.grade}`).join('\n\n')}`;
}

// Portfolio data structure - Ragavan Aruchamy's Portfolio
export const portfolioData = [
  {
    id: 'my-computer',
    name: 'My Computer',
    type: 'folder',
    icon: 'computer',
    position: { x: 50, y: 50 },
    children: [
      {
        id: 'about-folder',
        name: 'About Me',
        type: 'folder',
        icon: 'folder',
        children: [
          {
            id: 'profile',
            name: 'Profile.txt',
            type: 'file',
            icon: 'txt',
            content: `RAGAVAN ARUCHAMY

Location: Udumalpet, Tiruppur, Tamil Nadu, India – 642207
Phone: +91 9025969735
Email: ragavana12@gmail.com
LinkedIn: https://www.linkedin.com/in/ragavan-a-860a4425b/
GitHub: https://github.com/Ragavan55

SUMMARY
Junior Full Stack Developer with hands-on experience in React, Next.js, Django and the MERN stack. Built and deployed real-world applications including dashboards, blog platforms and business systems through internships and ongoing production work. Strong problem-solver with solid fundamentals in REST APIs, databases and responsive UI development.`
          }
        ]
      }
    ]
  }
];

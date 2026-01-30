// Portfolio data structure - Ragavan Aruchamy's Resume
import { resumeData, formatResume } from './resume.js';
import heroImage from '../assets/image2.jpg';
import image1 from '../assets/image1.jpg';
import image3 from '../assets/image3.jpg';
import image4 from '../assets/image4.jpg';
import image5 from '../assets/image5.jpg';
import image6 from '../assets/image6.jpg';
import image7 from '../assets/image7.jpg';
import image8 from '../assets/image8.jpg';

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
            content: `${resumeData.personal.name}

Location: ${resumeData.personal.location}
Phone: ${resumeData.personal.phone}
Email: ${resumeData.personal.email}
LinkedIn: ${resumeData.personal.linkedin}
GitHub: ${resumeData.personal.github}

SUMMARY
${resumeData.summary}`
          },
          {
            id: 'skills',
            name: 'Technical Skills.txt',
            type: 'file',
            icon: 'txt',
            content: `TECHNICAL SKILLS

Languages:
${resumeData.skills.languages.map(s => `• ${s}`).join('\n')}

Frontend Technologies:
${resumeData.skills.frontend.map(s => `• ${s}`).join('\n')}

Backend Technologies:
${resumeData.skills.backend.map(s => `• ${s}`).join('\n')}

Databases:
${resumeData.skills.databases.map(s => `• ${s}`).join('\n')}

Tools & Platforms:
${resumeData.skills.tools.map(s => `• ${s}`).join('\n')}

Soft Skills:
${resumeData.skills.soft.map(s => `• ${s}`).join('\n')}`
          }
        ]
      },
      {
        id: 'experience-folder',
        name: 'Experience',
        type: 'folder',
        icon: 'folder',
        children: resumeData.experience.map((exp, index) => ({
          id: `exp${index + 1}`,
          name: `${exp.company.split(' ')[0]}.txt`,
          type: 'file',
          icon: 'txt',
          content: `${exp.title}
${exp.company}
${exp.location} | ${exp.period}

${exp.points.map(p => `• ${p}`).join('\n')}`
        }))
      },
      {
        id: 'projects-folder',
        name: 'Projects',
        type: 'folder',
        icon: 'folder',
        children: resumeData.projects.map((proj, index) => ({
          id: `project${index + 1}`,
          name: `${proj.name}.txt`,
          type: 'file',
          icon: 'code',
          content: `${proj.name}

Technologies: ${proj.tech}

${proj.points.map(p => `• ${p}`).join('\n')}${proj.status ? `\n\nStatus: ${proj.status}` : ''}`
        }))
      },
      {
        id: 'education-folder',
        name: 'Education',
        type: 'folder',
        icon: 'folder',
        children: resumeData.education.map((edu, index) => ({
          id: `edu${index + 1}`,
          name: `${edu.degree}.txt`,
          type: 'file',
          icon: 'txt',
          content: `${edu.degree}
${edu.institution}
${edu.period}
${edu.grade}`
        }))
      }
    ]
  },
  {
    id: 'resume',
    name: 'Resume.txt',
    type: 'file',
    icon: 'txt',
    position: { x: 50, y: 180 },
    content: formatResume()
  },
  {
    id: 'wallpapers',
    name: 'Wallpapers',
    type: 'folder',
    icon: 'folder',
    position: { x: 50, y: 310 },
    children: [
      {
        id: 'wallpaper-hero',
        name: 'Hero Profile.png',
        type: 'file',
        icon: 'image',
        imageSrc: heroImage,
        content: 'Profile wallpaper'
      },
      {
        id: 'wallpaper-1',
        name: 'Windows 7 Blue.jpg',
        type: 'file',
        icon: 'image',
        imageSrc: image1,
        content: 'Classic Windows 7 wallpaper'
      },
      {
        id: 'wallpaper-2',
        name: 'Windows 7 Dark.jpg',
        type: 'file',
        icon: 'image',
        imageSrc: image3,
        content: 'Windows 7 dark theme'
      },
      {
        id: 'wallpaper-3',
        name: 'Windows XP Bliss.jpg',
        type: 'file',
        icon: 'image',
        imageSrc: image4,
        content: 'Iconic Windows XP wallpaper'
      },
      {
        id: 'wallpaper-4',
        name: 'Daisy Flowers.jpg',
        type: 'file',
        icon: 'image',
        imageSrc: image5,
        content: 'Beautiful daisy flowers'
      },
            {
        id: 'wallpaper-4',
        name: 'Daisy Flowers.jpg',
        type: 'file',
        icon: 'image',
        imageSrc: image6,
        content: 'Beautiful daisy flowers'
      },
            {
        id: 'wallpaper-4',
        name: 'Daisy Flowers.jpg',
        type: 'file',
        icon: 'image',
        imageSrc: image7,
        content: 'Beautiful daisy flowers'
      },
            {
        id: 'wallpaper-4',
        name: 'Daisy Flowers.jpg',
        type: 'file',
        icon: 'image',
        imageSrc: image8,
        content: 'Beautiful daisy flowers'
      }
    ]
  },
  {
    id: 'contact',
    name: 'Contact.txt',
    type: 'file',
    icon: 'txt',
    position: { x: 50, y: 440 },
    content: `CONTACT INFORMATION

Name: ${resumeData.personal.name}

Phone: ${resumeData.personal.phone}
Email: ${resumeData.personal.email}

LinkedIn: ${resumeData.personal.linkedin}
GitHub: ${resumeData.personal.github}

Location: ${resumeData.personal.location}

Feel free to reach out for opportunities, collaborations, or just to connect!`
  }
];

export default portfolioData;

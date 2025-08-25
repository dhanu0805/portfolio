
import { useState } from 'react';
import { Github, ExternalLink, Code, ChevronRight, ChevronDown } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'AClub',
    description: 'Centralized Club Management App',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80',
    technologies: ['Flutter', 'Node.js', 'MongoDB'],
    details: 'A comprehensive club management application that centralizes all club activities, member management, event scheduling, and communications. Built with Flutter for the frontend and Node.js with MongoDB for the backend.',
    features: [
      'User authentication and role-based access',
      'Event creation and management',
      'Member directory and profiles',
      'In-app notifications',
      'Resource sharing'
    ],
    github: 'https://github.com',
    live: ''
  },
  {
    id: 2,
    title: 'Hoot',
    description: 'Real-time Communication App',
    image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80',
    technologies: ['Flutter', 'APIs', 'Play Store'],
    details: 'A communication skills development application deployed on the Google Play Store. Hoot helps users improve their communication abilities through interactive exercises and real-world scenarios.',
    features: [
      'Personalized learning paths',
      'Progress tracking',
      'Interactive exercises',
      'Real-time feedback',
      'Social sharing capabilities'
    ],
    github: 'https://github.com',
    live: 'https://play.google.com'
  },
  {
    id: 3,
    title: 'AI Voice Assistant Bot',
    description: 'Voice-Controlled Assistant',
    image: 'https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
    technologies: ['Flutter', 'Gemini API'],
    details: 'An intelligent voice assistant built with Flutter and powered by the Gemini API. This application can understand voice commands and perform various tasks based on user requests.',
    features: [
      'Natural language processing',
      'Voice command recognition',
      'Task automation',
      'Integration with device functions',
      'Customizable responses'
    ],
    github: 'https://github.com',
    live: ''
  },
  {
    id: 4,
    title: 'Real-time Chat App',
    description: 'Firebase-powered Messaging',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80',
    technologies: ['Flutter', 'Firebase', 'Firestore', 'Authentication'],
    details: 'A real-time chat application built with Flutter and Firebase. Users can create accounts, join chat rooms, and exchange messages instantly. The app leverages Firebase Authentication for user management and Firestore for message storage.',
    features: [
      'User authentication',
      'Real-time messaging',
      'Group chats',
      'Media sharing',
      'Message notifications'
    ],
    github: 'https://github.com',
    live: ''
  },
  {
    id: 5,
    title: 'Leez',
    description: 'Product Listing & Booking Platform',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
    technologies: ['Flutter', 'Mobile App', 'API Integration'],
    details: 'A mobile application built with Flutter that creates a responsive and user-friendly product listing and booking platform. Users can browse catalogs, view reviews, manage wishlists, and send booking requests with date and time selections.',
    features: [
      'Product catalog with detailed information',
      'Real-time customer reviews and ratings',
      'Wishlist functionality',
      'Booking request system with date/time selection',
      'Booking confirmation with detailed summary'
    ],
    github: 'https://github.com',
    live: ''
  }
];

const ProjectCard = ({ project }) => {
  const [expanded, setExpanded] = useState(false);
  
  return (
    <div className="project-card flex flex-col h-full">
      <div className="h-48 overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{project.title}</h3>
        <p className="text-gray-600 mb-3">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, index) => (
            <span 
              key={index} 
              className="px-2 py-1 bg-blue-50 text-portfolio-blue text-xs rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
        
        <button 
          className="text-portfolio-blue hover:text-portfolio-blue-dark flex items-center gap-1 text-sm mt-auto mb-4"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          {expanded ? 'Hide Details' : 'View Details'}
        </button>
        
        {expanded && (
          <div className="mt-2 mb-4 animate-fade-in">
            <p className="text-gray-700 mb-3 text-sm">
              {project.details}
            </p>
            <h4 className="font-medium text-gray-800 mb-2 text-sm">Key Features:</h4>
            <ul className="list-disc pl-5 mb-4 text-sm text-gray-600 space-y-1">
              {project.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        )}
        
        <div className="flex gap-3 mt-auto">
          <a 
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-portfolio-gray hover:text-portfolio-blue transition-colors duration-200"
          >
            <Github size={20} />
          </a>
          
          {project.live && (
            <a 
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-portfolio-gray hover:text-portfolio-blue transition-colors duration-200"
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title">Projects</h2>
        <p className="text-gray-600 max-w-2xl mb-10">
          Here are some of my recent Flutter projects that showcase my skills in mobile app development, 
          UI/UX design, and integration with various backend technologies.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <a 
            href="https://github.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-portfolio-blue hover:text-portfolio-blue-dark"
          >
            <Code size={20} />
            <span>View more projects on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

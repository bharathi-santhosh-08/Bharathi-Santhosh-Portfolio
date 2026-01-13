import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { useRef, useState } from 'react';
import AnimatedText from '@/components/AnimatedText';
import Button from '@/components/Button';

interface Project {
  title: string;
  tech: string[];
  description: string;
  color: 'cyan' | 'purple' | 'pink';
  github: string;
}

const projects: Project[] = [
  {
    title: 'Lucky Biryani Website',
    tech: ['HTML', 'CSS', 'Responsive CSS'],
    description: 'A clean and visually appealing restaurant website built using pure HTML and CSS, showcasing attractive layout and beginner-friendly structure.',
    color: 'cyan',
    github: 'https://github.com/bharathi-santhosh-08/Lucky-Biryani-Project',
  },
  {
    title: 'iPhone UI Website',
    tech: ['Bootstrap'],
    description: 'A fully responsive iPhone-themed UI built using only Bootstrap, demonstrating the power of Bootstrap for modern UI design.',
    color: 'cyan',
    github: 'https://github.com/bharathi-santhosh-08/apple-iPhone',
  },
  {
    title: 'Smartshop Dashboard',
    tech: ['HTML', 'CSS', 'JavaScript'],
    description: 'An interactive dashboard with product listing, cart management, API fetching, weather data, and DOM manipulation.',
    color: 'cyan',
    github: 'https://github.com/bharathi-santhosh-08/Smartshop-Dashboard',
  },
  {
    title: 'Online Hospital Appointment Booking System',
    tech: ['React JS', 'JavaScript', 'HTML', 'CSS'],
    description: 'Allows users to register, login, view doctors, book, manage, and cancel appointments with a clean UI.',
    color: 'cyan',
    github: 'https://github.com/bharathi-santhosh-08/Online-Hospital-Appointment-Booking-System',
  },
  {
    title: 'Online Food Ordering System',
    tech: ['Django', 'HTML', 'Bootstrap', 'CSS', 'MySQL'],
    description: 'Full-stack system with authentication, cart, checkout, order tracking, and admin dashboard.',
    color: 'cyan',
    github: 'https://github.com/bharathi-santhosh-08/Online-Food-Ordering-System',
  },
  {
    title: 'Blog Website',
    tech: ['Django', 'MySQL', 'Bootstrap', 'CSS'],
    description: 'Dynamic blog platform with admin content management and responsive frontend.',
    color: 'cyan',
    github: 'https://github.com/bharathi-santhosh-08/Blog-Website-using-Django-Framework',
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateXValue = ((y - centerY) / centerY) * -15;
    const rotateYValue = ((x - centerX) / centerX) * 15;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const glowColors = {
    cyan: 'hsla(185, 100%, 50%, 0.3)',
  };

  const borderColors = {
    cyan: 'hsla(185, 100%, 50%, 0.5)',
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${isHovered ? 20 : 0}px)`,
        transformStyle: 'preserve-3d',
        boxShadow: isHovered ? `0 25px 50px ${glowColors[project.color]}` : undefined,
      }}
      className="glass-card rounded-2xl p-6 transition-all duration-300 h-full flex flex-col"
    >
      {/* Top Border Glow */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
        style={{ 
          background: `linear-gradient(90deg, transparent, ${borderColors[project.color]}, transparent)`,
          opacity: isHovered ? 1 : 0.5,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        <h3 
          className="font-display text-xl font-bold mb-3 pr-12"
          style={{ 
            color: project.color === 'cyan' ? 'hsl(185 100% 50%)' : 
                   project.color === 'purple' ? 'hsl(270 70% 60%)' : 'hsl(320 80% 60%)'
          }}
        >
          {project.title}
        </h3>
        
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech) => (
            <motion.span
              key={tech}
              whileHover={{ scale: 1.05 }}
              className="px-3 py-1 text-xs rounded-full bg-muted text-muted-foreground border border-border"
            >
              {tech}
            </motion.span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-auto">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open(project.github, '_blank')}
            className="p-2 rounded-full bg-muted text-muted-foreground hover:text-primary transition-colors"
          >
            <Github size={18} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-full bg-muted text-muted-foreground hover:text-primary transition-colors opacity-50 cursor-allowed"
          >
            <ExternalLink size={18} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsPage = () => {
  return (
    <div className="min-h-[calc(100vh-6rem)] px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            <AnimatedText text="My Projects" />
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my work and the technologies I've mastered
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-4">
            Want to see more of my work?
          </p>
          <Button 
            href="https://github.com/bharathi-santhosh-08" 
            variant="outline"
          >
            <Github size={20} />
            View GitHub Profile
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectsPage;

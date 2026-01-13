import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import Scene3D from '@/components/Scene3D';
import AnimatedText from '@/components/AnimatedText';
import Button from '@/components/Button';
import profilePhoto from '@/assets/profile-photo.png';

const HomePage = () => {
  return (
    <div className="relative min-h-[calc(100vh-6rem)] flex items-center justify-center px-4">
      <Scene3D variant="hero" />

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-8 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left space-y-6 z-10"
        >

          {/* Main Heading */}
          <h1 className="font-display text-5xl sm:text-5xl lg:text-5xl font-bold leading-tight">
            <AnimatedText text="Hi, I'm" delay={0.3} />
            <span className="gradient-cyan text-glow-cyan">
              <AnimatedText text="Bharathi Santhosh" delay={0.3} />
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-xl sm:text-2xl text-secondary font-display"
          >
            Python Full-Stack Developer & Software Trainer
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="text-muted-foreground text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            I build scalable web applications using modern technologies and enjoy turning ideas into real-world solutions. With 1.5 years of experience as a Software Trainer, I combine strong development skills with the ability to explain and implement concepts clearly.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <Button to="/projects" variant="primary" size="lg">
              View Projects
              <ArrowRight size={20} />
            </Button>
            <Button href="/resume/Bharathi_Resume.pdf" variant="outline" size="lg" download>
              <Download size={20} />
              Download Resume
            </Button>
          </motion.div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, type: 'spring' }}
          className="relative flex justify-center lg:justify-end z-10"
        >
          <div className="relative">
            {/* Glow Effect */}
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 blur-3xl"
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            
            {/* Image Container */}
            <motion.div
              className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden neon-border pulse-glow"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <img
                src={profilePhoto}
                alt="Bharathi A"
                className="w-full h-full object-cover object-top"
              />
              
              {/* Overlay */}
              <div className="inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </motion.div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.3 }}
              className="absolute -right-4 top-1/4 glass-card px-4 py-2 rounded-full"
            >
              <span className="text-primary font-display text-sm">1.5+ Years</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.5 }}
              className="absolute -left-4 bottom-1/4 glass-card px-4 py-2 rounded-full"
            >
              <span className="text-secondary font-display text-sm">Full-Stack</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ opacity: [1, 0], y: [0, 15] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-primary"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HomePage;

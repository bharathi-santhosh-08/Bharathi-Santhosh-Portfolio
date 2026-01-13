import { motion } from 'framer-motion';
import { Download, FileText, Eye } from 'lucide-react';
import AnimatedText from '@/components/AnimatedText';
import GlassCard from '@/components/GlassCard';
import Button from '@/components/Button';

const ResumePage = () => {
  return (
    <div className="min-h-[calc(100vh-6rem)] px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            <AnimatedText text="Resume" />
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Download my resume to learn more about my experience
          </p>
        </motion.div>

        {/* Resume Preview Card */}
        <GlassCard className="p-8 text-center" hover3D glowColor="cyan">
          {/* File Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
            className="relative inline-block mb-8"
          >
            <motion.div
              animate={{ 
                boxShadow: [
                  '0 0 20px hsla(185, 100%, 50%, 0.3)',
                  '0 0 40px hsla(185, 100%, 50%, 0.5)',
                  '0 0 20px hsla(185, 100%, 50%, 0.3)',
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-32 h-40 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center"
            >
              <FileText size={48} className="text-primary" />
            </motion.div>
            
            {/* Corner fold effect */}
            <div className="absolute top-0 right-0 w-8 h-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-12 h-12 bg-muted transform rotate-45 translate-x-4 -translate-y-4" />
            </div>
          </motion.div>

          {/* Resume Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <h2 className="font-display text-2xl font-bold gradient-text mb-2">
              Bharathi A
            </h2>
            <p className="text-secondary text-lg mb-4">
              Python Full-Stack Developer & Software Trainer
            </p>
            <p className="text-muted-foreground">
              1.5+ years of experience in software training and development
            </p>
          </motion.div>

          {/* Resume Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="grid sm:grid-cols-3 gap-4 mb-8"
          >
            {[
              { label: 'Projects', value: '6+' },
              { label: 'Technologies', value: '12+' },
              { label: 'Students Trained', value: '100+' },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="p-4 rounded-xl bg-muted/50"
              >
                <p className="font-display text-2xl font-bold text-primary">
                  {item.value}
                </p>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Download Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: 'spring' }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Button 
              href="/resume/Bharathi_Resume.pdf" 
              variant="primary" 
              size="lg"
              download
            >
              <Download size={20} />
              Download Resume
            </Button>
            <Button 
              href="/resume/Bharathi_Resume.pdf" 
              variant="outline" 
              size="lg"
            >
              <Eye size={20} />
              View Resume
            </Button>
          </motion.div>
        </GlassCard>

      </div>
    </div>
  );
};

export default ResumePage;

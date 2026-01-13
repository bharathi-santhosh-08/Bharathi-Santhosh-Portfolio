import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import AnimatedText from '@/components/AnimatedText';
import GlassCard from '@/components/GlassCard';

interface Certification {
  title: string;
  issuer?: string;
  color: 'cyan' | 'purple' | 'pink';
}

const certifications: Certification[] = [
  {
    title: 'Python Full-Stack Development',
    issuer: 'Login360, Coimbatore',
    color: 'cyan',
  },
  {
    title: 'Advanced Diploma in Python Programming (ADPP)',
    issuer: 'CSC, Sirkali',
    color: 'cyan',
  },
  {
    title: 'Diploma in Computer Application (DCA)',
    issuer: 'G-Tec Computer Education, Puthur',
    color: 'cyan',
  },
];

const CertificationCard = ({ cert, index }: { cert: Certification; index: number }) => {
  const glowColors = {
    cyan: 'hsla(185, 100%, 50%, 0.3)',
    purple: 'hsla(270, 70%, 60%, 0.3)',
    pink: 'hsla(320, 80%, 60%, 0.3)',
  };

  const textColors = {
    cyan: 'text-primary',
    purple: 'text-secondary',
    pink: 'text-accent',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateY: -10 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: `0 20px 50px ${glowColors[cert.color]}`,
      }}
      className="glass-card rounded-2xl p-8 relative overflow-hidden group cursor-pointer"
    >
      {/* Background Glow */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${glowColors[cert.color]}, transparent 70%)`,
        }}
      />

      {/* Certificate Icon */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 + index * 0.2, type: 'spring' }}
        className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${textColors[cert.color]}`}
        style={{
          background: `linear-gradient(135deg, ${glowColors[cert.color]}, transparent)`,
          border: `1px solid ${glowColors[cert.color]}`,
        }}
      >
        <Award size={32} />
      </motion.div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className={`font-display text-xl font-bold mb-2 ${textColors[cert.color]}`}>
          {cert.title}
        </h3>
        {cert.issuer && (
          <p className="text-muted-foreground flex items-center gap-2">
            <span>{cert.issuer}</span>
          </p>
        )}
      </div>

      {/* Corner Decoration */}
      <motion.div
        className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
        whileHover={{ scale: 1.2, rotate: 45 }}
      >
        <ExternalLink size={20} className="text-muted-foreground" />
      </motion.div>

      {/* Bottom Border Glow */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          background: `linear-gradient(90deg, transparent, hsl(var(--${cert.color === 'cyan' ? 'primary' : cert.color === 'purple' ? 'secondary' : 'accent'})), transparent)`,
        }}
      />
    </motion.div>
  );
};

const CertificationsPage = () => {
  return (
    <div className="min-h-[calc(100vh-6rem)] px-4 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            <AnimatedText text="Certifications" />
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional certifications and achievements
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <CertificationCard key={cert.title} cert={cert} index={index} />
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <GlassCard className="p-8 text-center" glowColor="cyan">
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block mb-4"
            >
              <Award size={48} className="text-primary" />
            </motion.div>
            <h3 className="font-display text-2xl font-bold gradient-text mb-4">
              Committed to Continuous Learning
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I believe in staying updated with the latest technologies and best practices. 
              These certifications represent my dedication to professional growth and 
              expertise in modern web development.
            </p>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};

export default CertificationsPage;

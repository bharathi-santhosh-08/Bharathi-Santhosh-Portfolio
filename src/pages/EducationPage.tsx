import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import AnimatedText from '@/components/AnimatedText';
import GlassCard from '@/components/GlassCard';

const EducationPage = () => {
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
            <AnimatedText text="Education" />
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My academic journey and qualifications
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: '100%' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute left-8 top-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary"
          />

          {/* Education Item */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative flex justify-center"
          >
            {/* Timeline Dot */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="absolute left-6 w-8 h-8 rounded-full bg-primary flex items-center justify-center neon-border z-10"
              style={{
                transform: 'translateX(-50%)',
                boxShadow: '0 0 20px hsla(185, 100%, 50%, 0.5)'
              }}
            >
              <GraduationCap size={16} className="text-primary-foreground" />
            </motion.div>

            {/* Content Card */}
            <div className="w-full max-w-2xl ml-16 mt-12">
              <GlassCard className="p-8" hover3D glowColor="cyan">
              {/* Degree Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary mb-6"
              >
                <GraduationCap size={18} />
                <span className="font-medium">Bachelor's Degree</span>
              </motion.div>

              {/* Degree Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="font-display text-2xl sm:text-3xl font-bold gradient-text mb-4"
              >
                Bachelor of Science (B.Sc) – Computer Science
              </motion.h2>

              {/* Institution */}
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="text-xl text-secondary font-semibold mb-2"
              >
                Best Arts and Science College, Sirkali
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-muted-foreground mb-6"
              >
                Affiliated to Annamalai University
              </motion.p>

              {/* Meta Info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
                className="flex flex-wrap gap-4 mb-6"
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar size={16} className="text-primary" />
                  <span>2021 – 2024</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin size={16} className="text-primary" />
                  <span>Sirkali, Tamil Nadu</span>
                </div>
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="p-4 rounded-xl bg-muted/50 border border-border"
              >
                <p className="text-muted-foreground leading-relaxed">
                  Completed a three-year undergraduate program focused on computer science fundamentals, programming, database management, web technologies, and hands-on project development.
                </p>
              </motion.div>

              {/* Subjects/Skills Learned */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
                className="mt-6"
              >
                <p className="text-sm text-muted-foreground mb-3">Key Areas of Study:</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Programming Fundamentals',
                    'Data Structures',
                    'Database Management',
                    'Web Technologies',
                    'Software Engineering',
                    'Computer Networks',
                  ].map((subject, index) => (
                    <motion.span
                      key={subject}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.4 + index * 0.1, type: 'spring' }}
                      className="px-3 py-1 text-xs rounded-full bg-secondary/20 text-secondary border border-secondary/30"
                    >
                      {subject}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </GlassCard>
            </div>
          </motion.div>
        </div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground">
            Continuously learning and evolving with new technologies
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default EducationPage;

import { motion } from 'framer-motion';
import GlassCard from '@/components/GlassCard';
import AnimatedText from '@/components/AnimatedText';
import Scene3D from '@/components/Scene3D';
import profilePhoto from '@/assets/profile-photo.png';

const AboutPage = () => {
  const highlights = [
    { label: 'Experience', value: '1.5+ Years' },
    { label: 'Role', value: 'Software Trainer' },
    { label: 'Location', value: 'Tamil Nadu, India' },
    { label: 'Focus', value: 'Full-Stack Development' },
  ];

  return (
    <div className="relative min-h-[calc(100vh-6rem)] px-4 py-12">
      <Scene3D variant="about" />
      
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            <AnimatedText text="About Me" />
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get to know the person behind the code
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Profile Image Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <GlassCard className="p-6 text-center" hover3D glowColor="cyan">
              <motion.div
                className="w-48 h-48 mx-auto mb-6 rounded-2xl overflow-hidden neon-border"
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={profilePhoto}
                  alt="Bharathi A"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>
              
              <h2 className="font-display text-2xl font-bold gradient-text mb-2">
                Bharathi A
              </h2>
              <p className="text-secondary text-lg mb-4">
                Python Full-Stack Developer
              </p>
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="text-center"
                  >
                    <p className="text-2xl font-display font-bold text-primary">
                      {item.value}
                    </p>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-3 space-y-6"
          >
            <GlassCard className="p-8" glowColor="purple">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="space-y-6 text-lg leading-relaxed text-muted-foreground"
              >
                <p>
                  I am <span className="text-foreground font-semibold">Bharathi A</span>, a dedicated Python Full-Stack Developer and Software Trainer with a strong foundation in computer science and hands-on teaching experience. I have successfully completed a Python Full-Stack Development course and am currently working as a Software Trainer at <span className="text-primary">G-Tec Computer Education</span>, Puthur, Mayiladuthurai District, Tamil Nadu, with 1.5 years of experience in training and mentoring students.
                </p>
                
                <p>
                  I am passionate about building efficient, user-friendly web applications and helping students understand programming concepts through practical, real-world examples. I continuously upgrade my skills to stay aligned with modern web technologies.
                </p>
                
                <p>
                  I have a strong interest in <span className="text-secondary">clean code</span>, <span className="text-secondary">scalable application design</span>, and <span className="text-secondary">modern development practices</span>, and I enjoy turning ideas into fully functional web applications.
                </p>
                
                <p>
                  As a trainer, I focus on a hands-on, project-based learning approach, helping students gain confidence in coding and preparing them for real-world development and industry requirements.
                </p>
              </motion.div>
            </GlassCard>

            {/* Current Role Card */}
            <GlassCard className="p-6" glowColor="cyan">
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-4 h-4 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"
                />
                <div>
                  <p className="font-display text-lg font-semibold text-foreground">
                    Currently Working At
                  </p>
                  <p className="text-muted-foreground">
                    G-Tec Computer Education, Puthur, Mayiladuthurai District
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

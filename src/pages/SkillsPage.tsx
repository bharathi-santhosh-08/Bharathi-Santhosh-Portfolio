import { motion } from 'framer-motion';
import AnimatedText from '@/components/AnimatedText';
import GlassCard from '@/components/GlassCard';
import Scene3D from '@/components/Scene3D';

interface Skill {
  name: string;
  level: number;
  color: 'cyan' | 'purple' | 'pink';
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', level: 100, color: 'cyan' },
      { name: 'CSS', level: 95, color: 'cyan' },
      { name: 'Bootstrap', level: 97, color: 'cyan' },
      { name: 'JavaScript', level: 90, color: 'purple' },
      { name: 'React JS', level: 85, color: 'purple' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Python', level: 95, color: 'cyan' },
      { name: 'Django', level: 90, color: 'purple' },
      { name: 'MySQL', level: 97, color: 'cyan' },
      { name: 'AWS / Cloud', level: 80, color: 'pink' },
    ],
  },
];

const tools = [
  'VS Code',
  'PyCharm',
  'IDLE',
  'MySQL Workbench',
];

const SkillBar = ({ skill, index }: { skill: Skill; index: number }) => {
  const colors = {
    cyan: {
      bg: 'from-primary to-primary/50',
      glow: '0 0 20px hsla(185, 100%, 50%, 0.5)',
    },
    purple: {
      bg: 'from-secondary to-secondary/50',
      glow: '0 0 20px hsla(270, 70%, 60%, 0.5)',
    },
    pink: {
      bg: 'from-accent to-accent/50',
      glow: '0 0 20px hsla(320, 80%, 60%, 0.5)',
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="mb-6"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-foreground">{skill.name}</span>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + index * 0.1 }}
          className="text-sm text-muted-foreground"
        >
          {skill.level}%
        </motion.span>
      </div>
      <div className="h-3 rounded-full bg-muted overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ 
            delay: 0.3 + index * 0.1, 
            duration: 1, 
            ease: [0.25, 0.46, 0.45, 0.94] 
          }}
          className={`h-full rounded-full bg-gradient-to-r ${colors[skill.color].bg}`}
          style={{ boxShadow: colors[skill.color].glow }}
        />
      </div>
    </motion.div>
  );
};

const SkillsPage = () => {
  return (
    <div className="relative min-h-[calc(100vh-6rem)] px-4 py-12">
      <Scene3D variant="skills" />
      
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            <AnimatedText text="Skills & Expertise" />
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies and tools I work with daily
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, catIndex) => (
            <GlassCard 
              key={category.title} 
              className="p-8" 
              delay={catIndex * 0.2}
              glowColor={catIndex === 0 ? 'cyan' : 'purple'}
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-display text-2xl font-bold mb-8 gradient-text"
              >
                {category.title}
              </motion.h2>
              {category.skills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} index={index} />
              ))}
            </GlassCard>
          ))}
        </div>

        {/* Tools Section */}
        <GlassCard className="p-8" glowColor="pink">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-2xl font-bold mb-8 text-center gradient-text"
          >
            Development Tools
          </motion.h2>
          
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: 'spring' }}
                whileHover={{ 
                  scale: 1.1, 
                  boxShadow: '0 0 25px hsla(185, 100%, 50%, 0.4)' 
                }}
                className="px-6 py-3 glass-card rounded-full font-medium text-foreground"
              >
                {tool}
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
        >
          {[
            { label: 'Years Experience', value: '1.5+' },
            { label: 'Projects Completed', value: '10+' },
            { label: 'Students Trained', value: '100+' },
            { label: 'Technologies', value: '12+' },
          ].map((stat, index) => (
            <GlassCard 
              key={stat.label} 
              className="p-6 text-center" 
              delay={index * 0.1}
              glowColor={index % 2 === 0 ? 'cyan' : 'purple'}
            >
              <motion.p
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
                className="font-display text-3xl font-bold text-primary mb-2"
              >
                {stat.value}
              </motion.p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </GlassCard>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default SkillsPage;

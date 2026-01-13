import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Facebook, Twitter, Heart } from 'lucide-react';

const socialLinks = [
  { 
    icon: Github, 
    href: 'https://github.com/bharathi-santhosh-08', 
    label: 'GitHub',
  },
  { 
    icon: Linkedin, 
    href: 'https://linkedin.com/in/bharathisanthosh08', 
    label: 'LinkedIn',
  },
  { 
    icon: Instagram, 
    href: 'https://instagram.com/santhosh_bharathi_08', 
    label: 'Instagram',
  },
  { 
    icon: Facebook, 
    href: 'https://facebook.com', 
    label: 'Facebook',
  },
  { 
    icon: Twitter, 
    href: 'https://twitter.com/Bharathi8102004', 
    label: 'Twitter',
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      className="relative z-10 mt-20 border-t border-white/10 bg-background/50 backdrop-blur-xl"
    >
      <div className="container mx-auto px-4 py-12">
        {/* Social Links */}
        <motion.div 
          variants={itemVariants}
          className="flex justify-center gap-4 mb-8"
        >
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ 
                delay: 0.3 + index * 0.1, 
                type: 'spring',
                stiffness: 200,
                damping: 15,
              }}
              whileHover={{ 
                scale: 1.3, 
                rotate: 10,
                boxShadow: '0 0 25px hsla(var(--neon-cyan), 0.6)',
              }}
              whileTap={{ scale: 0.9 }}
              className="group relative p-4 rounded-full bg-white/5 border border-white/10 text-muted-foreground transition-all duration-300 hover:text-neon-cyan hover:border-neon-cyan/50 hover:bg-neon-cyan/10"
            >
              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-neon-cyan/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <link.icon size={22} className="relative z-10" />
            </motion.a>
          ))}
        </motion.div>

        {/* Divider */}
        <motion.div
          variants={itemVariants}
          className="w-24 h-px mx-auto bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent mb-8"
        />

        {/* Copyright */}
        <motion.div
          variants={itemVariants}
          className="text-center"
        >
          <motion.p 
            className="text-muted-foreground text-sm flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            © {currentYear} Bharathi A. Made with 
            <motion.span
              animate={{ 
                scale: [1, 1.2, 1],
              }}
              transition={{ 
                duration: 1,
                repeat: Infinity,
                repeatType: 'loop',
              }}
            >
              <Heart size={16} className="text-neon-pink fill-neon-pink" />
            </motion.span>
            All rights reserved.
          </motion.p>
          <motion.p 
            className="text-muted-foreground/60 text-xs mt-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Python Full-Stack Developer & Software Trainer
          </motion.p>
        </motion.div>
      </div>

      {/* Animated bottom border */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, hsl(var(--neon-cyan)), hsl(var(--neon-purple)), hsl(var(--neon-cyan)), transparent)',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </motion.footer>
  );
};

export default Footer;

import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Facebook, X } from 'lucide-react';

interface SocialLinksProps {
  variant?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg';
}

const SocialLinks = ({ variant = 'horizontal', size = 'md' }: SocialLinksProps) => {
  const iconSizes = {
    sm: 18,
    md: 22,
    lg: 26,
  };

  const containerClasses = variant === 'vertical'
    ? 'flex flex-col gap-4 fixed left-4 top-1/2 -translate-y-1/2 z-40'
    : 'flex gap-4 items-center';

  return (
    <motion.div
      className={containerClasses}
      initial={{ opacity: 0, x: variant === 'vertical' ? -50 : 0 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
    >
      <motion.a
        href="https://github.com/bharathi-santhosh-08"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, type: 'spring' }}
        whileHover={{ scale: 1.2, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="p-3 glass-card rounded-full text-muted-foreground transition-all duration-300 hover:text-[#00f0ff] hover:shadow-[0_0_20px_hsla(185,100%,50%,0.5)]"
      >
        <Github size={iconSizes[size]} strokeWidth={2} />
      </motion.a>

      <motion.a
        href="https://linkedin.com/in/bharathisanthosh08"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.0, type: 'spring' }}
        whileHover={{ scale: 1.2, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="p-3 glass-card rounded-full text-muted-foreground transition-all duration-300 hover:text-[#a855f7] hover:shadow-[0_0_20px_hsla(270,70%,60%,0.5)]"
      >
        <Linkedin size={iconSizes[size]} strokeWidth={2} />
      </motion.a>

      <motion.a
        href="https://instagram.com/santhosh_bharathi_08"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, type: 'spring' }}
        whileHover={{ scale: 1.2, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="p-3 glass-card rounded-full text-muted-foreground transition-all duration-300 hover:text-[#ec4899] hover:shadow-[0_0_20px_hsla(320,80%,60%,0.5)]"
      >
        <Instagram size={iconSizes[size]} strokeWidth={2} />
      </motion.a>

      <motion.a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, type: 'spring' }}
        whileHover={{ scale: 1.2, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="p-3 glass-card rounded-full text-muted-foreground transition-all duration-300 hover:text-[#00f0ff] hover:shadow-[0_0_20px_hsla(185,100%,50%,0.5)]"
      >
        <Facebook size={iconSizes[size]} strokeWidth={2} />
      </motion.a>

      <motion.a
        href="https://twitter.com/Bharathi8102004"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Twitter"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.3, type: 'spring' }}
        whileHover={{ scale: 1.2, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="p-3 glass-card rounded-full text-muted-foreground transition-all duration-300 hover:text-[#a855f7] hover:shadow-[0_0_20px_hsla(270,70%,60%,0.5)]"
      >
        <X size={iconSizes[size]} strokeWidth={2} />
      </motion.a>
    </motion.div>
  );
};

export default SocialLinks;

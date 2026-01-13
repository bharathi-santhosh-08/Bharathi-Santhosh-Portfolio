import { motion } from 'framer-motion';
import SocialLinks from '../components/SocialLinks';

const Footer = () => {
  return (
    <motion.footer
      className="bg-background/80 backdrop-blur-md border-t border-border/50 py-8 px-6"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Social Links */}
          <div className="flex justify-center md:justify-start">
            <SocialLinks variant="horizontal" size="md" />
          </div>

          {/* Copyright */}
          <motion.div
            className="text-center md:text-right"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Bharathi Santhosh. All rights reserved.
            </p>
            <p className="text-muted-foreground text-xs mt-1">
              Built with React, TypeScript & Tailwind CSS
            </p>
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
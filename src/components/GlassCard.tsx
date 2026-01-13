import { motion } from 'framer-motion';
import { ReactNode, useRef, useState } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover3D?: boolean;
  glowColor?: 'cyan' | 'purple' | 'pink';
  delay?: number;
}

const GlassCard = ({ 
  children, 
  className = '', 
  hover3D = false,
  glowColor = 'cyan',
  delay = 0
}: GlassCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hover3D || !cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateXValue = ((y - centerY) / centerY) * -10;
    const rotateYValue = ((x - centerX) / centerX) * 10;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const glowColors = {
    cyan: 'hover:shadow-[0_0_30px_hsla(185,100%,50%,0.3)]',
    purple: 'hover:shadow-[0_0_30px_hsla(270,70%,60%,0.3)]',
    pink: 'hover:shadow-[0_0_30px_hsla(320,80%,60%,0.3)]',
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: hover3D
          ? `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
          : undefined,
        transformStyle: 'preserve-3d',
      }}
      className={`glass-card rounded-2xl transition-all duration-300 ${glowColors[glowColor]} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;

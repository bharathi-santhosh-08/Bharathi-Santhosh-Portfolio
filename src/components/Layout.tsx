import { ReactNode } from 'react';
import Navigation from './Navigation';
import ParticleBackground from './ParticleBackground';
import Footer from '../pages/Footer';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="relative min-h-screen animated-gradient-bg overflow-x-hidden scrollbar-custom">
      <ParticleBackground />
      <Navigation />
      <main className="relative z-10 pt-24">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;

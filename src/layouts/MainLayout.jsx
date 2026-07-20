import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnimatedBackground from '../components/AnimatedBackground';
import ScrollProgress from '../components/ScrollProgress';
import BackToTop from '../components/BackToTop';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import ScrollReveal from '../components/ScrollReveal';
import PageTransition from './PageTransition';

export default function MainLayout() {
  return (
    <div className="main-layout">
      <AnimatedBackground />
      <ScrollProgress />
      <ScrollReveal />
      <Navbar />
      <main className="main-content">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
      <style>{`
        .main-layout {
          position: relative;
          min-height: 100vh;
          z-index: 1;
        }
        .main-content {
          position: relative;
          z-index: 1;
          min-height: 100vh;
        }
      `}</style>
    </div>
  );
}

import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import { PageType } from './types';

// Code-split route components to eliminate non-critical JavaScript from the critical render path
const Home = lazy(() => import('./components/Home'));
const Services = lazy(() => import('./components/Services'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs'));
const ResearchSupport = lazy(() => import('./components/ResearchSupport'));
const Contact = lazy(() => import('./components/Contact'));
const Membership = lazy(() => import('./components/Membership'));
const Portal = lazy(() => import('./components/Portal'));
const NotFound = lazy(() => import('./components/NotFound'));

const getInitialPage = (): PageType => {
  const path = window.location.pathname.replace(/\/$/, ''); // strip trailing slash
  if (path === '' || path === '/' || path === '/home') return 'home';
  if (path === '/membership') return 'membership';
  if (path === '/portal') return 'portal';
  if (path === '/services') return 'services';
  if (path === '/why-choose-us') return 'why-choose-us';
  if (path === '/research-support') return 'research-support';
  if (path === '/contact') return 'contact';
  return '404';
};

const PAGE_TITLES: Record<PageType, string> = {
  home: 'MedX Research Center | Medical Research & Scientific Publication Guidance',
  services: 'Our Research & Publication Services | MedX Research Center',
  'why-choose-us': 'Why Choose MedX | UK Registered Medical Research Support',
  'research-support': 'Clinical Research Support Framework | MedX Research Center',
  contact: 'Contact & Research Feasibility Intake | MedX Research Center',
  membership: 'MedX Membership Community | Join MedX Research Center',
  portal: 'Research Project Portal | MedX Research Center',
  '404': 'Page Not Found (404) | MedX Research Center'
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>(getInitialPage());
  const [serviceContext, setServiceContext] = useState<string>('');

  // Synchronize browser title, canonical meta, and robots directives on navigation
  useEffect(() => {
    document.title = PAGE_TITLES[currentPage] || PAGE_TITLES.home;

    let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (currentPage === '404') {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.name = 'robots';
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.content = 'noindex, follow';
    } else if (robotsMeta) {
      robotsMeta.content = 'index, follow';
    }
  }, [currentPage]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSetCurrentPage = (page: PageType) => {
    setCurrentPage(page);
    if (page === '404') {
      return;
    }
    const path = page === 'home' ? '/' : `/${page}`;
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
  };

  const setSelectedServiceContext = (serviceName: string) => {
    setServiceContext(serviceName);
  };

  const clearServiceContext = () => {
    setServiceContext('');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={handleSetCurrentPage} />;
      case 'services':
        return (
          <Services 
            setCurrentPage={handleSetCurrentPage} 
            setSelectedServiceContext={setSelectedServiceContext} 
          />
        );
      case 'why-choose-us':
        return <WhyChooseUs setCurrentPage={handleSetCurrentPage} />;
      case 'research-support':
        return <ResearchSupport setCurrentPage={handleSetCurrentPage} />;
      case 'contact':
        return (
          <Contact 
            serviceContext={serviceContext} 
            clearServiceContext={clearServiceContext} 
          />
        );
      case 'membership':
        return <Membership setCurrentPage={handleSetCurrentPage} />;
      case 'portal':
        return <Portal />;
      case '404':
        return <NotFound setCurrentPage={handleSetCurrentPage} />;
      default:
        return <NotFound setCurrentPage={handleSetCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFC] text-[#2D3436] font-sans selection:bg-[#4FA3D1] selection:text-white antialiased flex flex-col justify-between">
      <div>
        {/* Sticky Premium Navigation Header */}
        <Navbar currentPage={currentPage} setCurrentPage={handleSetCurrentPage} />

        {/* Dynamic Transition Canvas with Suspense Fallback */}
        <main className="animate-fade-in duration-500">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3" aria-label="Loading page content">
                <div className="w-8 h-8 border-3 border-[#3D9A9E] border-t-transparent rounded-full animate-spin"></div>
                <span className="text-xs uppercase tracking-widest text-[#7A8A99] font-bold">Loading MedX Resource...</span>
              </div>
            }
          >
            {renderCurrentPage()}
          </Suspense>
        </main>
      </div>

      {/* Corporate footer & Legal Modals */}
      <Footer setCurrentPage={handleSetCurrentPage} />

      {/* Persistent floating triggers */}
      <FloatingWhatsApp />
    </div>
  );
}

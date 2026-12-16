import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import ResearchSupport from './components/ResearchSupport';
import Contact from './components/Contact';
import Membership from './components/Membership';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import { PageType } from './types';
import { usePageMeta } from './hooks/usePageMeta';

const getInitialPage = (): PageType => {
  const path = window.location.pathname.replace(/\/$/, ''); // strip trailing slash
  if (path === '/membership') return 'membership';
  if (path === '/services') return 'services';
  if (path === '/why-choose-us') return 'why-choose-us';
  if (path === '/research-support') return 'research-support';
  if (path === '/contact') return 'contact';
  return 'home';
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>(getInitialPage());
  const [serviceContext, setServiceContext] = useState<string>('');

  usePageMeta(currentPage);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSetCurrentPage = (page: PageType) => {
    setCurrentPage(page);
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
      default:
        return <Home setCurrentPage={handleSetCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFC] text-[#2D3436] font-sans selection:bg-[#4FA3D1] selection:text-white antialiased flex flex-col justify-between">
      <div>
        {/* Sticky Premium Navigation Header */}
        <Navbar currentPage={currentPage} setCurrentPage={handleSetCurrentPage} />

        {/* Dynamic Transition Canvas */}
        <main className="animate-fade-in duration-500">
          {renderCurrentPage()}
        </main>
      </div>

      {/* Corporate footer & Legal Modals */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* Persistent floating triggers */}
      <FloatingWhatsApp />
    </div>
  );
}

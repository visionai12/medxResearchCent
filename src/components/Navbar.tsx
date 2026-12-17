import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, MessageCircle } from 'lucide-react';
import { PageType } from '../types';

interface NavbarProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' as const },
    { name: 'Services', id: 'services' as const },
    { name: 'Why Choose Us', id: 'why-choose-us' as const },
    { name: 'Research Support', id: 'research-support' as const },
    { name: 'Membership', id: 'membership' as const },
    { name: 'Portal', id: 'portal' as const },
    { name: 'Contact', id: 'contact' as const },
  ];

  const handleLinkClick = (id: PageType) => {
    setCurrentPage(id);
    setIsOpen(false);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAFBFC] shadow-sm border-b border-[#E5E8EB]'
          : 'bg-[#FAFBFC]/95 backdrop-blur-md border-b border-[#E5E8EB]/60'
      }`}
    >
      {/* Top Banner */}
      <div className="bg-[#1E3A5F] text-[#FAFBFC] py-2 px-6 sm:px-12 flex flex-col sm:flex-row justify-between items-center text-[10px] font-semibold tracking-wider uppercase border-b border-[#1E3A5F]/20 gap-1.5 sm:gap-4">
        <span className="flex items-center gap-1.5 font-sans">
          <span className="w-2 h-2 rounded-full bg-[#4FA3D1]"></span>
          Registered in the United Kingdom • Huddersfield, UK
        </span>
        <div className="flex items-center gap-4 font-sans">
          <a 
            href="https://wa.me/447956950181?text=Hello!%20I%20am%20reaching%20out%20from%20your%20website%20medx%20research%20center%20to%20discuss%20my%20medical%20research." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-[#4FA3D1] transition-colors flex items-center gap-1"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#4FA3D1]" />
            WhatsApp Support
          </a>
          <span className="hidden sm:inline text-[#7A8A99]">|</span>
          <a href="mailto:info@medxrc.com" className="hover:text-[#4FA3D1] transition-colors">
            Email: info@medxrc.com
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Name */}
          <button
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
            id="nav-brand-logo"
          >
            <div className="relative h-11 w-11 rounded-lg overflow-hidden bg-white shadow-sm border border-[#E5E8EB] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 p-1">
              <picture className="h-full w-full flex items-center justify-center">
                <source type="image/avif" srcSet="/images/logo.avif" />
                <source type="image/webp" srcSet="/images/logo.webp" />
                <source type="image/png" srcSet="/images/logo.png" />
                <img
                  src="/images/logo.png"
                  alt="MedX Research Center Logo"
                  width="44"
                  height="44"
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-contain"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = 'https://i.imgur.com/Gm3EMvW.png';
                  }}
                />
              </picture>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-serif font-bold text-base leading-tight text-[#1E3A5F] tracking-tight uppercase">
                MedX Research
              </span>
              <span className="text-[9px] uppercase tracking-widest text-[#4FA3D1] font-bold">
                Center
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`px-4 py-2 rounded-md text-xs font-bold tracking-widest uppercase transition-all duration-200 cursor-pointer ${
                  currentPage === link.id
                    ? 'text-[#4FA3D1] bg-[#4FA3D1]/5 font-extrabold border-b-2 border-[#4FA3D1]'
                    : 'text-[#2D3436] hover:text-[#4FA3D1] hover:bg-[#F0F2F5]/50'
                }`}
                id={`nav-link-${link.id}`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* CTA Buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/447956950181?text=Hello!%20I%20am%20reaching%20out%20from%20your%20website%20medx%20research%20center%20to%20discuss%20my%20medical%20research."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 border-[#4FA3D1] text-[#4FA3D1] hover:bg-[#4FA3D1]/5 text-xs font-bold uppercase tracking-wider transition-all"
              id="nav-cta-whatsapp"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Support</span>
            </a>
            <button
              onClick={() => handleLinkClick('contact')}
              className="flex items-center gap-1.5 px-5 py-3 rounded-lg bg-[#3D9A9E] text-white hover:bg-[#2F7D80] shadow-md shadow-teal-900/10 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer group"
              id="nav-cta-consultation"
            >
              <span>Consultation</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href="https://wa.me/447956950181?text=Hello!%20I%20am%20reaching%20out%20from%20your%20website%20medx%20research%20center%20to%20discuss%20my%20medical%20research."
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#4FA3D1]/10 text-[#4FA3D1] hover:bg-[#4FA3D1]/20 transition-colors"
              title="Chat with us"
              id="mobile-nav-whatsapp-icon"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-lg border border-[#E5E8EB] text-[#2D3436] hover:text-[#4FA3D1] transition-all duration-200 bg-white cursor-pointer"
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[116px] sm:top-[84px] bg-[#FAFBFC] border-b border-[#E5E8EB] shadow-xl z-40 max-h-[calc(100vh-120px)] overflow-y-auto">
          <div className="px-4 pt-4 pb-6 space-y-1.5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  currentPage === link.id
                    ? 'text-[#4FA3D1] bg-[#4FA3D1]/5 font-extrabold border-l-4 border-[#4FA3D1]'
                    : 'text-[#2D3436] hover:text-[#4FA3D1] hover:bg-[#F0F2F5]'
                }`}
                id={`mobile-nav-link-${link.id}`}
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4 border-t border-[#E5E8EB] space-y-3 px-2">
              <a
                href="https://wa.me/447956950181?text=Hello!%20I%20am%20reaching%20out%20from%20your%20website%20medx%20research%20center%20to%20discuss%20my%20medical%20research."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg border-2 border-[#4FA3D1] text-[#4FA3D1] font-bold text-center uppercase tracking-wider text-xs transition-all"
                id="mobile-nav-cta-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>
              <button
                onClick={() => handleLinkClick('contact')}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-[#3D9A9E] text-white hover:bg-[#2F7D80] font-bold text-center uppercase tracking-wider text-xs shadow-md transition-all cursor-pointer"
                id="mobile-nav-cta-consultation"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

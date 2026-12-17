import React from 'react';
import { ArrowRight, Phone, Award, Shield, Users, CheckCircle } from 'lucide-react';
import { PageType } from '../types';

interface HeroProps {
  setCurrentPage?: (page: PageType) => void;
}

export default function Hero({ setCurrentPage }: HeroProps) {
  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (setCurrentPage) {
      setCurrentPage('contact');
    } else {
      const element = document.querySelector('#contact');
      if (element) {
        const offsetTop = (element as HTMLElement).offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-16 overflow-hidden bg-[#0F4C81] text-white">
      {/* Decorative Grid and Background Blobs */}
      <div className="absolute inset-0 z-0 opacity-15">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#00A6A6]/20 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-[#0F4C81]/40 rounded-full filter blur-3xl"></div>
        {/* Abstract micro grid pattern representing DNA or molecule lattices */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-[#00A6A6] px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider mb-6 w-fit animate-fade-in shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#00A6A6] animate-pulse"></span>
              MedX Research Center
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight mb-6">
              Supporting Medical Professionals in{' '}
              <span className="text-[#00A6A6] relative inline-block">
                Research Excellence
                <span className="absolute left-0 bottom-1 w-full h-2 bg-[#00A6A6]/10 -z-10"></span>
              </span>
            </h1>

            <p className="text-lg text-slate-200 max-w-2xl mb-8 leading-relaxed">
              Helping doctors, clinicians, researchers, healthcare professionals, and students with high-quality research services, publication support, consultation, and scientific guidance.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <button
                onClick={handleScrollToContact}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#00A6A6] text-white hover:bg-[#008f8f] shadow-lg shadow-teal-900/30 font-bold uppercase tracking-wide text-sm transition-all group cursor-pointer"
                id="hero-cta-book"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              
              <a
                href="https://wa.me/447956950181?text=Hello!%20I%20am%20reaching%20out%20from%20your%20website%20medx%20research%20center%20to%20discuss%20my%20medical%20research."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-transparent text-white hover:bg-white/10 border-2 border-white shadow-md font-bold uppercase tracking-wide text-sm transition-all"
                id="hero-cta-whatsapp"
              >
                <Phone className="h-5 w-5 text-[#00A6A6]" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
              <div className="flex items-center gap-2.5">
                <CheckCircle className="h-5 w-5 text-[#00A6A6] shrink-0" />
                <span className="text-sm font-semibold text-slate-100">UK Registered Company</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="h-5 w-5 text-[#00A6A6] shrink-0" />
                <span className="text-sm font-semibold text-slate-100">Medical Professionals</span>
              </div>
              <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <CheckCircle className="h-5 w-5 text-[#00A6A6] shrink-0" />
                <span className="text-sm font-semibold text-slate-100">Confidential Services</span>
              </div>
            </div>
          </div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Visual Medical Card Composition */}
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              {/* Spinning/pulsing background circles */}
              <div className="absolute inset-0 border border-white/10 rounded-full animate-[spin_60s_linear_infinite] opacity-50"></div>
              <div className="absolute inset-4 border border-dashed border-[#00A6A6]/20 rounded-full animate-[spin_40s_linear_infinite_reverse] opacity-70"></div>
              <div className="absolute inset-12 border border-white/10 rounded-full opacity-30"></div>

              {/* Central Core Circle Graphic with Logo & High-tech visualization */}
              <div className="absolute w-56 h-56 rounded-full bg-white shadow-2xl border-4 border-slate-200 flex items-center justify-center overflow-hidden z-20 group p-4">
                <picture className="w-40 h-40 flex items-center justify-center">
                  <source type="image/avif" srcSet="/images/logo.avif" />
                  <source type="image/webp" srcSet="/images/logo.webp" />
                  <source type="image/png" srcSet="/images/logo.png" />
                  <img
                    src="/images/logo.png"
                    alt="MedX Research Logo Graphic"
                    width="160"
                    height="160"
                    loading="eager"
                    decoding="async"
                    className="w-40 h-40 object-contain transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = 'https://i.imgur.com/Gm3EMvW.png';
                    }}
                  />
                </picture>
              </div>

              {/* Floating Widget 1: Country Location */}
              <div className="absolute top-4 left-0 bg-white shadow-xl border border-slate-200 rounded-lg p-4 flex items-center gap-3 animate-bounce-slow z-30 max-w-xs">
                <div className="h-10 w-10 rounded-lg bg-[#0F4C81]/10 flex items-center justify-center text-[#0F4C81]">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 text-xs uppercase tracking-wider">Huddersfield</h4>
                  <p className="text-slate-500 text-xs">United Kingdom</p>
                </div>
              </div>

              {/* Floating Widget 2: Publication Success Indicator */}
              <div className="absolute bottom-6 right-0 bg-white shadow-xl border border-slate-200 rounded-lg p-4 flex items-center gap-3 animate-float z-30 max-w-xs">
                <div className="h-10 w-10 rounded-lg bg-[#00A6A6]/10 flex items-center justify-center text-[#00A6A6]">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 text-xs uppercase tracking-wider">Publication</h4>
                  <p className="text-slate-500 text-xs">Standardized guidance</p>
                </div>
              </div>

              {/* Floating Widget 3: Live consultation */}
              <div className="absolute bottom-1/3 left-0 bg-white shadow-xl border border-slate-200 rounded-lg p-3.5 flex items-center gap-3 animate-float-delayed z-30">
                <div className="h-9 w-9 rounded-lg bg-teal-50 flex items-center justify-center text-[#00A6A6]">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Expert Team</p>
                  <p className="text-xs font-semibold text-slate-800">1-on-1 Guidance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded styles for subtle responsive floating animations if needed */}
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 4.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

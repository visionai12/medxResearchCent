import React from 'react';
import { Home, ArrowLeft, Search, BookOpen, MessageCircle, FileText, Users } from 'lucide-react';
import { PageType } from '../types';

interface NotFoundProps {
  setCurrentPage: (page: PageType) => void;
}

export default function NotFound({ setCurrentPage }: NotFoundProps) {
  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="bg-[#FAFBFC] min-h-[75vh] flex items-center justify-center pt-32 pb-24 px-6 relative overflow-hidden" id="not-found-page">
      {/* Ambient background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#3D9A9E]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#4FA3D1]/10 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-[radial-gradient(#4FA3D1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]"></div>
      </div>

      <div className="max-w-2xl mx-auto w-full text-center relative z-10 space-y-8">
        
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 bg-[#1E3A5F]/5 border border-[#1E3A5F]/15 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#1E3A5F]">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
          Error 404 &bull; Resource Not Found
        </div>

        {/* Hero Number & Headline */}
        <div className="space-y-3">
          <div className="font-display font-serif font-extrabold text-7xl sm:text-8xl text-[#1E3A5F] tracking-tight">
            404
          </div>
          <h1 className="font-display font-serif font-bold text-2xl sm:text-4xl text-[#2D3436]">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#7A8A99] max-w-lg mx-auto leading-relaxed">
            The medical research page, publication resource, or URL you requested could not be found or may have been relocated.
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <button
            onClick={() => handleNavigate('home')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md shadow-teal-900/10 transition-all duration-200 cursor-pointer"
            id="notfound-home-cta"
          >
            <Home className="h-4 w-4" />
            <span>Return to Homepage</span>
          </button>

          <button
            onClick={() => handleNavigate('services')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg border-2 border-[#1E3A5F] text-[#1E3A5F] hover:bg-[#1E3A5F]/5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer"
            id="notfound-services-cta"
          >
            <BookOpen className="h-4 w-4" />
            <span>Explore Services</span>
          </button>
        </div>

        {/* Helpful Navigation Cards */}
        <div className="pt-8 border-t border-[#E5E8EB] space-y-4">
          <span className="text-[11px] uppercase tracking-wider font-bold text-[#7A8A99] block">
            Popular Research Navigation Destinations
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            <button
              onClick={() => handleNavigate('research-support')}
              className="p-4 rounded-lg bg-white border border-[#E5E8EB] hover:border-[#3D9A9E] hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2 text-[#3D9A9E] mb-1.5">
                <FileText className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F] group-hover:text-[#3D9A9E] transition-colors">
                  Research Support
                </span>
              </div>
              <p className="text-[11px] text-[#7A8A99]">Protocol planning, clinical trials, and biostatistics.</p>
            </button>

            <button
              onClick={() => handleNavigate('membership')}
              className="p-4 rounded-lg bg-white border border-[#E5E8EB] hover:border-[#3D9A9E] hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2 text-[#3D9A9E] mb-1.5">
                <Users className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F] group-hover:text-[#3D9A9E] transition-colors">
                  Membership
                </span>
              </div>
              <p className="text-[11px] text-[#7A8A99]">Join our medical research community and network.</p>
            </button>

            <a
              href="https://wa.me/447956950181?text=Hello!%20I%20hit%20a%20404%20page%20on%20medxrc.com%20and%20need%20assistance."
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-lg bg-white border border-[#E5E8EB] hover:border-[#3D9A9E] hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2 text-[#3D9A9E] mb-1.5">
                <MessageCircle className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F] group-hover:text-[#3D9A9E] transition-colors">
                  Live Support
                </span>
              </div>
              <p className="text-[11px] text-[#7A8A99]">Chat directly with our team on WhatsApp for immediate help.</p>
            </a>
          </div>
        </div>

        {/* Footer note */}
        <div className="text-[11px] text-[#7A8A99]">
          Need immediate consultation? Email our advisory panel directly at{' '}
          <a href="mailto:info@medxrc.com" className="text-[#3D9A9E] hover:underline font-semibold">
            info@medxrc.com
          </a>
        </div>

      </div>
    </div>
  );
}

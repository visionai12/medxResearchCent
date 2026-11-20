import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface MembershipProps {
  setCurrentPage: (page: 'home' | 'services' | 'why-choose-us' | 'research-support' | 'contact' | 'membership') => void;
}

export default function Membership({ setCurrentPage }: MembershipProps) {
  return (
    <div className="bg-[#FAFBFC] min-h-[70vh] flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
      {/* Dynamic ambient soft background glow for focal point */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-tr from-[#4FA3D1]/10 to-[#3D9A9E]/10 rounded-full blur-3xl pointer-events-none z-0"></div>
      
      <div className="relative z-10 w-full max-w-md mx-auto text-center">
        {/* Pulsing ring visual emphasis container */}
        <div className="inline-block p-1 bg-gradient-to-tr from-[#4FA3D1]/30 via-[#3D9A9E]/30 to-amber-500/30 rounded-full animate-pulse mb-8">
          <div className="w-4 h-4 rounded-full bg-gradient-to-r from-[#4FA3D1] to-[#3D9A9E]"></div>
        </div>

        {/* The prominent visually distinctive call-to-action button */}
        <div className="flex justify-center">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdO00ovAiE1YlQDZDKbE9HPpR1lZCpRang6vObt-g6weFFgFQ/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 px-10 py-5 sm:px-14 sm:py-6 text-sm sm:text-base font-extrabold uppercase tracking-widest rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 text-white shadow-[0_12px_40px_rgba(245,158,11,0.4)] hover:shadow-[0_16px_48px_rgba(245,158,11,0.6)] hover:scale-105 active:scale-98 transition-all duration-300 ease-out focus:outline-none focus:ring-4 focus:ring-orange-300"
            id="membership-external-cta"
          >
            {/* Ambient button background glow */}
            <span className="absolute inset-0 w-full h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 filter blur-sm opacity-50 group-hover:opacity-100 transition-opacity z-0"></span>
            
            <span className="relative z-10 flex items-center gap-3">
              Join MedX Membership
              <ArrowUpRight className="h-5 w-5 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </a>
        </div>

        {/* Minimal indicator to show the form opens securely in a new window */}
        <div className="mt-8 flex items-center justify-center gap-1.5 text-[10px] text-[#7A8A99] font-bold uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          Secure Google Form Application Portal
        </div>
      </div>
    </div>
  );
}

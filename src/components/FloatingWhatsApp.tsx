import { useState } from 'react';
import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      id="floating-whatsapp-container"
    >
      {/* Tooltip */}
      <div 
        className={`bg-[#1E3A5F] text-white text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg shadow-xl border-2 border-white/10 transition-all duration-300 whitespace-nowrap translate-y-[-2px] ${
          showTooltip 
            ? 'opacity-100 translate-x-0 pointer-events-auto' 
            : 'opacity-0 translate-x-4 pointer-events-none'
        }`}
        role="tooltip"
        id="whatsapp-floating-tooltip"
      >
        <span className="text-[#3D9A9E] font-extrabold">● Active</span> — Chat with a Research Expert
      </div>

      {/* Floating Action Pulsing Circle */}
      <a
        href="https://wa.me/447956950181?text=Hello!%20I%20am%20reaching%20out%20from%20your%20website%20medx%20research%20center%20to%20discuss%20my%20medical%20research."
        target="_blank"
        rel="noopener noreferrer"
        className="relative h-14 w-14 rounded-lg bg-[#3D9A9E] text-white hover:bg-[#2F7D80] shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none border border-white/20"
        aria-label="Chat with a Medical Research Expert on WhatsApp"
        id="whatsapp-floating-trigger"
      >
        {/* Pulsing visual halo */}
        <span className="absolute inset-0 rounded-lg bg-[#3D9A9E]/30 animate-ping group-hover:animate-none -z-10"></span>
        
        <MessageCircle className="h-7 w-7 transition-transform duration-300 group-hover:rotate-12" />
      </a>
    </div>
  );
}

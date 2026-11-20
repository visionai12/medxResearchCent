import { useState } from 'react';
import { FAQS } from '../data';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section id="faq" className="py-20 bg-slate-50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#0F4C81]/10 text-[#0F4C81] px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border border-[#0F4C81]/20">
            Clear Answers
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-base">
            Have questions about our research services, ethics commitment, or advisory team? Find details below.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-white rounded-lg border-2 transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? 'border-[#0F4C81]/30 shadow-md' 
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'
                }`}
                id={`faq-item-${index}`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left font-display font-bold text-slate-900 hover:text-[#0F4C81] transition-colors focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex gap-3.5 items-start pr-4">
                    <HelpCircle className={`h-5 w-5 shrink-0 mt-0.5 transition-colors ${isOpen ? 'text-[#00A6A6]' : 'text-slate-400'}`} />
                    <span className="text-sm sm:text-base">{faq.question}</span>
                  </div>
                  <div className={`p-1.5 rounded-lg bg-slate-100 text-slate-600 transition-transform duration-300 border border-slate-200 ${isOpen ? 'rotate-180 bg-[#0F4C81]/10 text-[#0F4C81] border-[#0F4C81]/20' : ''}`}>
                    <ChevronDown className="h-4.5 w-4.5" />
                  </div>
                </button>

                {/* Dropdown Content */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-[300px] border-t-2 border-slate-100 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <div className="p-5 sm:p-6 bg-slate-50/50 text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Banner */}
        <div className="mt-12 text-center p-6 border-2 border-slate-200 rounded-lg bg-white max-w-2xl mx-auto shadow-sm">
          <p className="text-slate-500 text-sm font-semibold">
            Still have questions or have a specific research inquiry?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#contact');
              if (element) {
                const offsetTop = (element as HTMLElement).offsetTop - 80;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
              }
            }}
            className="inline-block mt-3 text-xs font-bold text-[#00A6A6] hover:text-[#0F4C81] uppercase tracking-wider transition-colors underline"
            id="faq-banner-cta"
          >
            Ask our medical research experts directly
          </a>
        </div>

      </div>
    </section>
  );
}

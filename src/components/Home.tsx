import React from 'react';
import { 
  ArrowRight, 
  MessageCircle, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Lock, 
  BookOpen, 
  FileText, 
  BarChart2,
  FileSpreadsheet,
  Users
} from 'lucide-react';
import { PageType } from '../types';

interface HomeProps {
  setCurrentPage: (page: PageType) => void;
}

export default function Home({ setCurrentPage }: HomeProps) {
  return (
    <div className="bg-[#FAFBFC] text-[#2D3436]">
      {/* SECTION 1: HERO */}
      <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-[#F0F2F5]/40 to-transparent">
        {/* Subtle geometric line graphics */}
        <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
          <div className="absolute top-12 right-12 w-80 h-80 rounded-full border border-[#4FA3D1]/30"></div>
          <div className="absolute bottom-6 left-6 w-96 h-96 rounded-full border border-[#1E3A5F]/20"></div>
          <div className="absolute inset-0 bg-[radial-gradient(#4FA3D1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-center space-y-8">
          <div className="inline-flex items-center gap-2 bg-[#4FA3D1]/10 border border-[#4FA3D1]/20 text-[#4FA3D1] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#4FA3D1] animate-pulse"></span>
            UK Registered Company Status
          </div>

          <h1 className="font-display font-serif font-bold text-4xl sm:text-5xl lg:text-[3.5rem] text-[#2D3436] tracking-tight leading-[1.15] max-w-4xl mx-auto">
            Elevating Medical Research <br />
            <span className="bg-gradient-to-r from-[#3D9A9E] to-[#4FA3D1] bg-clip-text text-transparent font-extrabold">Through Expert Guidance</span>
          </h1>

          <p className="text-base sm:text-lg text-[#7A8A99] max-w-2xl mx-auto leading-relaxed font-sans">
            Supporting doctors, clinicians, and researchers with precision consultation, rigorous publication support, and scientific excellence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setCurrentPage('contact')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#3D9A9E] text-white hover:bg-[#2F7D80] shadow-md shadow-teal-900/10 font-bold uppercase tracking-wider text-xs sm:text-sm transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => setCurrentPage('membership')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#3D9A9E] text-white hover:bg-[#2F7D80] shadow-md shadow-teal-900/10 font-bold uppercase tracking-wider text-xs sm:text-sm transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Join Our Community</span>
              <Users className="h-4 w-4" />
            </button>
            <a
              href="https://wa.me/447956950181?text=Hello!%20I%20am%20reaching%20out%20from%20your%20website%20medx%20research%20center%20to%20discuss%20my%20medical%20research."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-[#3D9A9E] text-[#3D9A9E] hover:bg-[#F0F2F5] font-bold uppercase tracking-wider text-xs sm:text-sm transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Support</span>
            </a>
          </div>

          <div className="text-[11px] sm:text-xs text-[#7A8A99] uppercase tracking-widest font-semibold pt-4">
            UK Registered &bull; Absolute Confidentiality Guaranteed &bull; International Quality
          </div>
        </div>
      </section>

      {/* SECTION 2: TRUST METRICS */}
      <section className="py-12 bg-[#F0F2F5] border-y border-[#E5E8EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '500+', text: 'Research Projects Guided' },
              { num: '10+ Years', text: 'Scientific Expertise' },
              { num: '98%', text: 'Client Satisfaction Rate' },
              { num: '24h', text: 'Typical Response Time' }
            ].map((metric, i) => (
              <div key={i} className="relative pt-6 border-t-2 border-[#4FA3D1] text-center sm:text-left space-y-1">
                <span className="block text-3xl font-display font-serif font-extrabold text-[#1E3A5F]">
                  {metric.num}
                </span>
                <span className="block text-xs uppercase tracking-wider font-bold text-[#7A8A99]">
                  {metric.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: THREE-COLUMN SERVICE OVERVIEW */}
      <section className="py-24 bg-[#FAFBFC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="font-display font-serif text-3xl sm:text-4xl text-[#2D3436] font-bold">
              Our Primary Core Competencies
            </h2>
            <p className="text-sm sm:text-base text-[#7A8A99] max-w-2xl mx-auto">
              Precision solutions designed by experienced scientific consultants to steer your medical manuscripts to successful peer-reviewed publications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Research Consultation',
                desc: '1-on-1 strategic advisory on study design, clinical feasibility analysis, and literature formulation tailored specifically for your target medical field.',
                icon: BookOpen
              },
              {
                title: 'Publication Support',
                desc: 'End-to-end support optimizing manuscripts, preparing journal submission packages, response-to-reviewer letters, and selecting indexed journals.',
                icon: FileText
              },
              {
                title: 'Statistical Guidance',
                desc: 'Rigorous medical data processing, methodology planning, hypothesis validation, and generation of publication-ready biostatistics visuals.',
                icon: BarChart2
              }
            ].map((svc, i) => (
              <div 
                key={i} 
                className="bg-white rounded-lg p-8 border border-[#E5E8EB] shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="h-12 w-12 rounded-lg bg-[#4FA3D1]/10 flex items-center justify-center text-[#4FA3D1]">
                    <svc.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display font-serif text-xl font-bold text-[#2D3436] group-hover:text-[#4FA3D1] transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-[#7A8A99] leading-relaxed">
                    {svc.desc}
                  </p>
                </div>
                <button
                  onClick={() => handleLinkToServices(svc.title)}
                  className="mt-8 inline-flex items-center gap-1 text-xs uppercase tracking-wider font-extrabold text-[#4FA3D1] hover:underline cursor-pointer"
                >
                  Learn More &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE MEDX */}
      <section className="py-24 bg-[#FAFBFC] border-t border-[#E5E8EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4FA3D1]">
              Why Choose MedX
            </span>
            <h2 className="font-display font-serif text-3xl sm:text-4xl text-[#2D3436] font-bold">
              Our Commitments to Biomedical Integrity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Strict Academic Ethics',
                desc: 'We operate in absolute alignment with the Committee on Publication Ethics (COPE) guidelines, enforcing zero tolerance for plagiarism, data duplication, or text fabrication.',
                icon: ShieldCheck
              },
              {
                title: 'Absolute Confidentiality',
                desc: 'All raw clinical datasets, manuscript drafts, and identities of primary researchers are strictly protected under comprehensive NDAs on fully encrypted corporate servers.',
                icon: Lock
              },
              {
                title: 'Evidence-Based Guidance',
                desc: 'Our protocols and advisory metrics are modeled purely on published, high-impact clinical research methodologies and robust scientific frameworks.',
                icon: CheckCircle2
              },
              {
                title: 'International Standard Quality',
                desc: 'We pair you with elite scientific writing advisors and bio-statisticians to ensure your work satisfies global standards of leading medical databases.',
                icon: Award
              }
            ].map((cmt, i) => (
              <div 
                key={i} 
                className="bg-[#F0F2F5]/50 border border-[#E5E8EB] p-8 rounded-lg flex gap-4 hover:bg-[#F0F2F5] transition-colors duration-300"
              >
                <div className="h-10 w-10 rounded-lg bg-[#4FA3D1]/10 text-[#4FA3D1] flex items-center justify-center shrink-0">
                  <cmt.icon className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-serif font-bold text-base text-[#1E3A5F]">
                    {cmt.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#7A8A99] leading-relaxed">
                    {cmt.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="py-20 bg-[#1E3A5F] text-[#FAFBFC] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full border-4 border-dashed border-[#4FA3D1]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center space-y-6">
          <h2 className="font-display font-serif text-3xl sm:text-4xl font-bold text-white">
            Ready to Advance Your Medical Research?
          </h2>
          <p className="text-sm sm:text-base text-[#FAFBFC]/80 max-w-2xl mx-auto leading-relaxed">
            Discuss your research proposal, raw datasets, or manuscript formatting requests with our clinical publication experts. Receive a personalized consultation strategy.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setCurrentPage('contact')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] text-white font-bold uppercase tracking-wider text-xs transition-colors cursor-pointer"
            >
              Start Consultation Today
            </button>
            <button
              onClick={() => setCurrentPage('membership')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] text-white font-bold uppercase tracking-wider text-xs transition-colors cursor-pointer"
            >
              Join Our Community
            </button>
            <button
              onClick={() => setCurrentPage('services')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg border-2 border-[#FAFBFC]/30 hover:border-white text-white font-bold uppercase tracking-wider text-xs transition-colors cursor-pointer"
            >
              Explore Our Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  function handleLinkToServices(category: string) {
    // Navigate to services page and let services component highlight that category or scroll
    setCurrentPage('services');
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}

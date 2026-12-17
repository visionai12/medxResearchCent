import React, { useState } from 'react';
import { MapPin, Landmark, Shield, Scale, X, MessageCircle } from 'lucide-react';
import { PageType } from '../types';

interface FooterProps {
  setCurrentPage: (page: PageType) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  const quickLinks = [
    { name: 'Home', id: 'home' as const },
    { name: 'Our Services', id: 'services' as const },
    { name: 'Why Choose Us', id: 'why-choose-us' as const },
    { name: 'Research Support', id: 'research-support' as const },
    { name: 'Contact Form', id: 'contact' as const },
    { name: 'Membership Portal', id: 'membership' as const },
    { name: 'Research Portal', id: 'portal' as const },
  ];

  const servicesList = [
    { name: 'Research Consultation', id: 'services' as const },
    { name: 'Proposal Development', id: 'services' as const },
    { name: 'Clinical Guidance', id: 'services' as const },
    { name: 'Literature Review', id: 'services' as const },
    { name: 'Statistical Guidance', id: 'services' as const },
    { name: 'Medical Writing', id: 'services' as const },
  ];

  const handleLinkClick = (id: PageType) => {
    setCurrentPage(id);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#1E3A5F] text-[#FAFBFC]/85 pt-16 pb-12 border-t border-[#FAFBFC]/10 relative z-10" id="main-footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg overflow-hidden bg-white p-1 border-2 border-[#E5E8EB] flex items-center justify-center">
                <picture className="h-full w-full flex items-center justify-center">
                  <source type="image/avif" srcSet="/images/logo.avif" />
                  <source type="image/webp" srcSet="/images/logo.webp" />
                  <source type="image/png" srcSet="/images/logo.png" />
                  <img
                    src="/images/logo.png"
                    alt="MedX Research Center Logo"
                    width="40"
                    height="40"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = 'https://i.imgur.com/Gm3EMvW.png';
                    }}
                  />
                </picture>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-serif font-bold text-lg leading-none text-white uppercase tracking-wide">
                  MedX Research Center
                </span>
                <span className="text-[9px] uppercase tracking-widest text-[#3D9A9E] font-bold mt-1">
                  Scientific Excellence
                </span>
              </div>
            </div>

            <p className="text-[#FAFBFC]/75 text-xs sm:text-sm leading-relaxed max-w-sm">
              Your Trusted Partner in Medical Research & Scientific Publication. Supporting doctors, clinicians, researchers, and students globally with evidence-based consultation and technical writing guidance.
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-center gap-2.5 text-xs text-[#FAFBFC]/70">
                <MapPin className="h-4 w-4 text-[#3D9A9E] shrink-0" />
                <span>Huddersfield, United Kingdom</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#FAFBFC]/70">
                <Landmark className="h-4 w-4 text-[#3D9A9E] shrink-0" />
                <span>UK Registered Company Status</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#FAFBFC]/70">
                <MessageCircle className="h-4 w-4 text-[#3D9A9E] shrink-0" />
                <a href="https://wa.me/447956950181?text=Hello!%20I%20am%20reaching%20out%20from%20your%20website%20medx%20research%20center%20to%20discuss%20my%20medical%20research." target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline">
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2.5 space-y-5">
            <h4 className="font-display font-serif font-bold text-xs uppercase tracking-widest text-white border-b-2 border-[#FAFBFC]/10 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className="text-xs hover:text-white transition-colors flex items-center gap-1 group font-semibold text-left cursor-pointer"
                  >
                    <span className="h-1.5 w-1.5 rounded-sm bg-[#3D9A9E] group-hover:scale-125 transition-transform shrink-0"></span>
                    <span>{link.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services List */}
          <div className="lg:col-span-2.5 space-y-5">
            <h4 className="font-display font-serif font-bold text-xs uppercase tracking-widest text-white border-b-2 border-[#FAFBFC]/10 pb-2">
              Our Capabilities
            </h4>
            <ul className="space-y-2.5">
              {servicesList.map((service) => (
                <li key={service.name}>
                  <button
                    onClick={() => handleLinkClick(service.id)}
                    className="text-xs hover:text-white transition-colors flex items-center gap-1 group font-semibold text-left cursor-pointer"
                  >
                    <span className="h-1.5 w-1.5 rounded-sm bg-[#3D9A9E] group-hover:scale-125 transition-transform shrink-0"></span>
                    <span>{service.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Ethics & Standards */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-display font-serif font-bold text-xs uppercase tracking-widest text-white border-b-2 border-[#FAFBFC]/10 pb-2">
              Ethics & Standards
            </h4>
            <p className="text-[#FAFBFC]/75 text-xs leading-relaxed">
              We operate in full compliance with international standards for biomedical authorship. We promote strict scientific integrity, original study planning, and peer review ethics.
            </p>
            <div className="p-3.5 bg-[#FAFBFC]/5 border-2 border-[#FAFBFC]/10 rounded-lg space-y-2.5">
              <span className="text-[10px] uppercase font-bold text-[#3D9A9E] block">COPE Compliance Pledge</span>
              <p className="text-[#FAFBFC]/60 text-[11px] leading-relaxed">
                We strictly reject any plagiarism, fictitious data structures, or dishonest writing protocols.
              </p>
            </div>
          </div>

        </div>

        {/* Footer Bottom bar */}
        <div className="border-t border-[#FAFBFC]/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAFBFC]/50">
          <p>
            Copyright © 2026 MedX Research Center. All Rights Reserved.
          </p>
          
          <div className="flex gap-5">
            <button
              onClick={() => setActiveModal('privacy')}
              className="hover:text-white transition-colors hover:underline focus:outline-none cursor-pointer animate-pulse"
              id="footer-privacy-btn"
            >
              Privacy Policy
            </button>
            <span>|</span>
            <button
              onClick={() => setActiveModal('terms')}
              className="hover:text-white transition-colors hover:underline focus:outline-none cursor-pointer"
              id="footer-terms-btn"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Embedded Modals for Privacy Policy and Terms & Conditions */}
      {activeModal && (
        <div className="fixed inset-0 bg-[#1E3A5F]/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div 
            className="bg-[#FAFBFC] text-[#2D3436] rounded-lg max-w-2xl w-full overflow-hidden shadow-2xl border-2 border-[#E5E8EB] flex flex-col max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
            id={`legal-modal-${activeModal}`}
          >
            {/* Modal Header */}
            <div className="p-6 border-b-2 border-[#E5E8EB] flex items-center justify-between bg-[#F0F2F5]">
              <div className="flex items-center gap-2.5 text-[#1E3A5F]">
                {activeModal === 'privacy' ? <Shield className="h-5 w-5 animate-pulse text-[#3D9A9E]" /> : <Scale className="h-5 w-5 text-[#3D9A9E]" />}
                <h3 className="font-display font-serif font-bold text-base uppercase tracking-wider text-[#2D3436]">
                  {activeModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                id="close-legal-modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content - Scrollable Legal Information */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm leading-relaxed text-[#7A8A99]">
              {activeModal === 'privacy' ? (
                <>
                  <p className="font-semibold text-[#2D3436] text-sm uppercase tracking-wider">Effective Date: July 1, 2026</p>
                  <p>
                    At <strong>MedX Research Center</strong>, we place absolute importance on the security, confidentiality, and integrity of your medical research drafts, manuscripts, protocols, and raw datasets. This Privacy Policy details how we handle information submitted to us.
                  </p>
                  <h4 className="font-display font-serif font-bold text-[#2D3436] text-xs uppercase tracking-wider mt-3 text-[#1E3A5F]">1. Information We Collect</h4>
                  <p>
                    When you submit an inquiry through our Contact Form or engage with us on WhatsApp, we gather details such as your Full Name, Email Address, Country of residency, Professional background, specific Research Topic, and any custom notes or files you share.
                  </p>
                  <h4 className="font-display font-serif font-bold text-[#2D3436] text-xs uppercase tracking-wider mt-3 text-[#1E3A5F]">2. How We Use Your Data</h4>
                  <p>
                    We strictly utilize this data to evaluate the clinical feasibility of your proposed research project, recommend relevant journals, and customize our writing or methodology advisory services. We do not use your information for generic advertising, nor do we disclose datasets to third-party marketing companies.
                  </p>
                  <h4 className="font-display font-serif font-bold text-[#2D3436] text-xs uppercase tracking-wider mt-3 text-[#1E3A5F]">3. Strict Data Confidentiality Safeguards</h4>
                  <p>
                    All raw medical statistics or manuscript drafts are stored on encrypted cloud folders with multi-factor authentication. We execute comprehensive Non-Disclosure Agreements (NDAs) before discussing details of proprietary research.
                  </p>
                  <h4 className="font-display font-serif font-bold text-[#2D3436] text-xs uppercase tracking-wider mt-3 text-[#1E3A5F]">4. Cookies and Web Analytics</h4>
                  <p>
                    Our website may run basic cookies to facilitate user-friendly navigation and track aggregate traffic analytics to optimize speed and responsive displays.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-semibold text-[#2D3436] text-sm uppercase tracking-wider">Effective Date: July 1, 2026</p>
                  <p>
                    By accessing this website and utilizing the research support or scientific consulting services provided by <strong>MedX Research Center</strong>, you agree to comply with the following Terms and Conditions.
                  </p>
                  <h4 className="font-display font-serif font-bold text-[#2D3436] text-xs uppercase tracking-wider mt-3 text-[#1E3A5F]">1. Scope of Scientific Consultation Services</h4>
                  <p>
                    MedX Research Center is exclusively a scientific consultation, medical writing support, literature review synthesis, and educational advisory company. We assist researchers and students in enhancing the structural and academic clarity of their work.
                  </p>
                  <p className="font-semibold text-[#3D9A9E]">
                    IMPORTANT RECONGITION: We DO NOT provide regulated medical treatment, patient diagnostic advice, clinical trial interventions, or credentialing of medical licenses.
                  </p>
                  <h4 className="font-display font-serif font-bold text-[#2D3436] text-xs uppercase tracking-wider mt-3 text-[#1E3A5F]">2. Scientific Integrity & No Plagiarism Pledge</h4>
                  <p>
                    In accordance with the Committee on Publication Ethics (COPE) standards, we operate strictly to enhance scientific presentation. The final accountability for scientific accuracy, validation of research variables, clinical data safety, and institutional approvals remains with the corresponding author of the manuscript. We strictly forbid and decline any requests to fabricate medical results or engage in academic piracy.
                  </p>
                  <h4 className="font-display font-serif font-bold text-[#2D3436] text-xs uppercase tracking-wider mt-3 text-[#1E3A5F]">3. Intellectual Property Rights</h4>
                  <p>
                    All clinical findings, ideas, methodologies, and drafts submitted by the user remain the absolute intellectual property of the author. MedX Research Center retains zero rights or co-authorship demands unless specifically requested and structured by the primary academic team.
                  </p>
                  <h4 className="font-display font-serif font-bold text-[#2D3436] text-xs uppercase tracking-wider mt-3 text-[#1E3A5F]">4. Limitation of Liability</h4>
                  <p>
                    While we utilize rigorous, evidence-based methods to review articles and suggest indexed journals, we do not guarantee publication in specific high-impact journals, as peer-review outcomes depend on individual journal editorial boards.
                  </p>
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t-2 border-[#E5E8EB] bg-[#F0F2F5] flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Activity, 
  Award, 
  CheckCircle, 
  ChevronRight, 
  MessageSquare, 
  FileText, 
  Gauge, 
  FolderLock
} from 'lucide-react';
import { PageType } from '../types';

interface WhyChooseUsProps {
  setCurrentPage: (page: PageType) => void;
}

export default function WhyChooseUs({ setCurrentPage }: WhyChooseUsProps) {
  const [activeStep, setActiveStep] = useState<number>(0);

  const processSteps = [
    {
      title: 'Initial Scientific Intake',
      desc: 'Submit your manuscript draft, research topic, or clinical dataset through our encrypted consultation form.',
      details: 'We execute a standard Non-Disclosure Agreement (NDA) instantly. Our senior scientific advisors review your draft for clinical feasibility, endpoint viability, and structure without cost.'
    },
    {
      title: 'Expert Allocation & Protocol',
      desc: 'We match your project with a specialized PhD bio-statistician or medical writing consultant from your clinical field.',
      details: 'Your dedicated consultant maps out a rigorous protocol including biostatistical requirements, target journal matches, and structural milestones.'
    },
    {
      title: 'Iterative Methodology Refinement',
      desc: 'Collaborative analysis, statistical modeling, and structural content drafts are prepared and shared.',
      details: 'We run statistical tests (SPSS/R) and restructure text to satisfy high-tier journals. You receive intermediate updates for collaborative feedback.'
    },
    {
      title: 'Double-Blind Academic Audit',
      desc: 'Our independent internal review panel performs a final audit against peer-review standards before package delivery.',
      details: 'We check for absolute PRISMA/CONSORT compliance, run comprehensive plagiarism/originality assessments, and finalize the journal submission pack.'
    }
  ];

  const commitments = [
    {
      title: 'Academic Transparency & Honor Code',
      desc: 'We strictly operate as a scientific consulting firm. We promote honest, original data presentations and completely reject dissertation ghostwriting, essay mills, or medical results fabrication.',
      icon: ShieldCheck
    },
    {
      title: 'Guaranteed Data Security & NDAs',
      desc: 'Your research files and ideas are proprietary assets. We encrypt all documents and enforce a strict NDA workflow, ensuring zero data sharing with third parties.',
      icon: Lock
    },
    {
      title: 'Evidence-Based Methodologies',
      desc: 'Every statistical model, data interpretation, and manuscript outline we suggest is backed by active, contemporary biomedical and peer-reviewed literature.',
      icon: Activity
    },
    {
      title: 'Elite Academic Consultants',
      desc: 'Our support network is formed by experienced peer-reviewers, clinical researchers, and university-affiliated bio-statisticians who understand high-tier publishing rules.',
      icon: Award
    }
  ];

  const testimonials = [
    {
      quote: "The statistical guidance on my observational clinical trial study was incredibly precise. The team helped structure our multivariate logistic regression analysis, which was specifically praised by the reviewers of our target cardiology journal.",
      author: "Dr. Alistair R., Consultant Cardiologist",
      institution: "NHS Foundation Trust, London"
    },
    {
      quote: "As a PhD candidate struggling to align my empirical results with Vancouver-style referencing and COPE standards, MedX offered invaluable structural support. Their systematic review auditing saved me months of revision.",
      author: "Sarah M., Clinical Research Fellow",
      institution: "University Department of Medicine, Manchester"
    },
    {
      quote: "Exemplary professionalism and absolute confidentiality. They helped select Scopus-indexed journals that fit our scope perfectly and coached us through responding to challenging peer review notes successfully.",
      author: "Prof. David K., Director of Public Health Research",
      institution: "Medical Science Institute, Edinburgh"
    }
  ];

  return (
    <div className="bg-[#FAFBFC] text-[#2D3436] pt-28 min-h-screen">
      
      {/* PAGE HEADER */}
      <section className="bg-[#F0F2F5] py-16 border-b border-[#E5E8EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3D9A9E]">
            Our Credentials
          </span>
          <h1 className="font-display font-serif font-bold text-3xl sm:text-5xl text-[#2D3436]">
            Why Researchers Trust MedX
          </h1>
          <p className="text-sm sm:text-base text-[#7A8A99] max-w-2xl mx-auto leading-relaxed">
            Founded on rigorous ethics and clinical precision, we support healthcare professionals in navigating the road to high-impact scientific publications.
          </p>
        </div>
      </section>

      {/* CORE COMMITMENTS */}
      <section className="py-24 bg-white border-b border-[#E5E8EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="font-display font-serif text-3xl font-bold text-[#2D3436]">
              Our Uncompromising Scientific Commitments
            </h2>
            <p className="text-xs sm:text-sm text-[#7A8A99] max-w-xl mx-auto">
              We hold our advisory services to the same pristine scientific standards that major medical journals demand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {commitments.map((cmt, i) => (
              <div 
                key={i} 
                className="p-8 rounded-lg bg-[#FAFBFC] border border-[#E5E8EB] hover:border-[#3D9A9E]/30 transition-all duration-300 flex gap-4"
              >
                <div className="h-10 w-10 rounded-lg bg-[#3D9A9E]/10 text-[#3D9A9E] flex items-center justify-center shrink-0">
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

      {/* TIMELINE / JOURNEY PROCESS */}
      <section className="py-24 bg-[#F0F2F5] border-b border-[#E5E8EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3D9A9E]">
              Process Transparency
            </span>
            <h2 className="font-display font-serif text-3xl font-bold text-[#2D3436]">
              Your Collaborative Journey With MedX
            </h2>
            <p className="text-xs sm:text-sm text-[#7A8A99] max-w-xl mx-auto">
              Click through our standard research support stages to explore how we guide your manuscript.
            </p>
          </div>

          {/* Interactive Steps Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Step Selection Buttons (Left) */}
            <div className="lg:col-span-5 space-y-4">
              {processSteps.map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-6 rounded-lg border-2 transition-all cursor-pointer flex items-center justify-between group ${
                    activeStep === idx 
                      ? 'bg-white border-[#3D9A9E] shadow-md' 
                      : 'bg-white/50 border-[#E5E8EB] hover:bg-white'
                  }`}
                >
                  <div className="space-y-1">
                    <span className={`text-[10px] uppercase font-extrabold tracking-wider ${
                      activeStep === idx ? 'text-[#3D9A9E]' : 'text-[#7A8A99]'
                    }`}>
                      Phase 0{idx + 1}
                    </span>
                    <h3 className="font-display font-serif font-bold text-sm sm:text-base text-[#1E3A5F]">
                      {step.title}
                    </h3>
                  </div>
                  <ChevronRight className={`h-4 w-4 transition-transform ${
                    activeStep === idx ? 'text-[#3D9A9E] translate-x-1' : 'text-[#7A8A99] group-hover:translate-x-0.5'
                  }`} />
                </button>
              ))}
            </div>

            {/* Step Content Box (Right) */}
            <div className="lg:col-span-7 bg-white rounded-lg p-8 border border-[#E5E8EB] shadow-sm space-y-6 min-h-[300px] flex flex-col justify-between">
              <div className="space-y-4">
                <span className="inline-block text-[10px] uppercase font-extrabold tracking-widest bg-[#3D9A9E]/15 text-[#3D9A9E] px-3 py-1 rounded">
                  Current Stage Overview
                </span>
                <h3 className="font-display font-serif font-bold text-xl sm:text-2xl text-[#1E3A5F]">
                  {processSteps[activeStep].title}
                </h3>
                <p className="text-xs sm:text-sm text-[#2D3436] font-medium leading-relaxed">
                  {processSteps[activeStep].desc}
                </p>
                <p className="text-xs sm:text-sm text-[#7A8A99] leading-relaxed border-t border-[#F0F2F5] pt-4">
                  {processSteps[activeStep].details}
                </p>
              </div>

              <div className="pt-4 flex items-center justify-between text-xs text-[#7A8A99]">
                <span>Ethics Compliant &bull; COPE Verified</span>
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="text-xs font-bold uppercase tracking-wider text-[#3D9A9E] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Inquire About This Stage</span>
                  <ChevronRight className="h-3 w-3" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIALS (NO PHOTOS) */}
      <section className="py-24 bg-white border-b border-[#E5E8EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3D9A9E]">
              Client Feedback
            </span>
            <h2 className="font-display font-serif text-3xl font-bold text-[#2D3436]">
              Endorsements from the Scientific Community
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div 
                key={i} 
                className="bg-[#FAFBFC] border border-[#E5E8EB] p-8 rounded-lg flex flex-col justify-between relative shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Left decorative color bar representing premium layout design */}
                <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-[#3D9A9E] rounded-l-lg"></div>
                
                <div className="space-y-6">
                  <div className="text-[#3D9A9E]">
                    <MessageSquare className="h-6 w-6" />
                  </div>
                  <blockquote className="font-display font-serif italic text-sm sm:text-base text-[#2D3436] leading-relaxed">
                    "{t.quote}"
                  </blockquote>
                </div>
                
                <div className="mt-8 pt-6 border-t border-[#E5E8EB] space-y-1">
                  <cite className="not-italic font-sans font-bold text-xs sm:text-sm text-[#1E3A5F] block">
                    {t.author}
                  </cite>
                  <span className="text-[11px] text-[#7A8A99] block font-medium">
                    {t.institution}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECURITY & COMPLIANCE (DARK NAVY) */}
      <section className="py-20 bg-[#1E3A5F] text-[#FAFBFC]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-[#FAFBFC]/5 border-2 border-[#FAFBFC]/15 rounded-xl p-8 sm:p-12 space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#FAFBFC]/10 pb-6">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-extrabold tracking-wider text-[#3D9A9E]">
                  Legal Framework
                </span>
                <h3 className="font-display font-serif font-bold text-xl sm:text-2xl text-white">
                  Regulatory Compliance & Study Integrity
                </h3>
              </div>
              <FolderLock className="h-10 w-10 text-[#3D9A9E] shrink-0" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs sm:text-sm text-[#FAFBFC]/80 leading-relaxed">
              <div className="space-y-2">
                <span className="font-bold text-[#FAFBFC] block">GDPR & NHS Privacy</span>
                <p>
                  We store files on encrypted UK-based servers, compliant with general data protection standards. Identifiable patient details are scrubbed completely before processing.
                </p>
              </div>
              <div className="space-y-2">
                <span className="font-bold text-[#FAFBFC] block">COPE Authorship Rules</span>
                <p>
                  We never claim authorship credits. We only offer consultative advisory. All final manuscripts remain the absolute intellectual property of the corresponding author.
                </p>
              </div>
              <div className="space-y-2">
                <span className="font-bold text-[#FAFBFC] block">Strict Plagiarism Bar</span>
                <p>
                  Our internal editors verify all literature reviews against Turnitin repositories, securing a pristine similarity index beneath target thresholds before release.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#FAFBFC]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#FAFBFC]/60">Need a signed customized NDA prior to sharing clinical files?</span>
              <button
                onClick={() => setCurrentPage('contact')}
                className="px-6 py-2.5 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer"
              >
                Request Custom NDA &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  X, 
  Search, 
  Stethoscope, 
  FileText, 
  BarChart3, 
  Award, 
  Layers, 
  SearchCode, 
  FileSignature, 
  Lightbulb, 
  HelpCircle,
  Plus,
  Minus
} from 'lucide-react';
import { PageType } from '../types';

interface ServicesProps {
  setCurrentPage: (page: PageType) => void;
  setSelectedServiceContext?: (serviceName: string) => void;
}

interface ServiceDetail {
  id: string;
  title: string;
  category: 'writing' | 'stats' | 'submission' | 'all';
  shortDesc: string;
  fullDesc: string;
  idealFor: string;
  includes: string[];
  timeline: string;
  icon: React.ComponentType<any>;
}

export default function Services({ setCurrentPage, setSelectedServiceContext }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'writing' | 'stats' | 'submission'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const servicesData: ServiceDetail[] = [
    {
      id: 'clinical-design',
      title: 'Clinical Study Design & Protocol',
      category: 'stats',
      shortDesc: 'Structural roadmap formulation, endpoint mapping, sample size calculation, and scientific hypotheses validation.',
      fullDesc: 'A flawless research project hinges on its initial protocol. Our specialists build rigorous study plans that outline study groups, direct inclusion/exclusion variables, minimize clinical biases, and survive rigorous ethical scrutiny by institutional review boards (IRBs).',
      idealFor: 'Principal investigators, medical faculty, and pharmaceutical research partners initiating observational trials.',
      includes: [
        'Endpoint criteria definition and sampling framework',
        'Ethical compliance and IRB pre-submission review',
        'Blinding, randomization, and clinical group alignment protocols',
        'Formal investigator booklet structural review'
      ],
      timeline: '2–3 Weeks',
      icon: Stethoscope
    },
    {
      id: 'thesis-assistance',
      title: 'Medical Thesis Advisory Support',
      category: 'writing',
      shortDesc: 'Comprehensive assistance formatting, structuring, and streamlining PhD and postgraduate medical dissertations.',
      fullDesc: 'We assist registrars, specialty trainees, and doctoral students in converting complex medical theories into structured, logical, and publication-ready thesis chapters. This includes aligning hypotheses with statistical results, refining introductions, and formatting bibliographies.',
      idealFor: 'MD, MS, PhD candidates, and clinical fellows preparing complex dissertations for major UK and international universities.',
      includes: [
        'Structural alignment and chapter flow auditing',
        'Evidence-based literature integration support',
        'Comprehensive clinical discussion formatting',
        'Full bibliography citation styling (Harvard, Vancouver, APA)'
      ],
      timeline: '3–6 Weeks',
      icon: Award
    },
    {
      id: 'biostat-interpretation',
      title: 'Biostatistical Analysis & Interpretation',
      category: 'stats',
      shortDesc: 'Data processing via SPSS, R, and SAS. Generation of confidence intervals, regression graphs, and ROC curves.',
      fullDesc: 'Turn raw data into airtight scientific proof. We run advanced biostatistical tools to perform multivariate regression, survival curve plotting (Kaplan-Meier), odds ratio calculators, and diagnostic accuracy tests that high-impact journals demand.',
      idealFor: 'Researchers needing validated, audit-ready data visualizers and statistical tables for high-tier journal publication.',
      includes: [
        'Data cleaning, structural organization, and software preparation',
        'Hypothesis verification (p-values, Chi-square, ANOVA, t-tests)',
        'Complex regression models and survival statistics',
        'Publication-ready high-resolution statistical charts'
      ],
      timeline: '1–2 Weeks',
      icon: BarChart3
    },
    {
      id: 'journal-selection',
      title: 'Target Journal Scope Assessment',
      category: 'submission',
      shortDesc: 'Evaluating impact factors, peer-review cycles, and publication scope to identify optimal indexed journals.',
      fullDesc: 'Submit with confidence. We match your manuscript with top indexed journals (Scopus, PubMed/MEDLINE, Web of Science). We evaluate acceptance percentages, publishing fees (APC transparency), and indexing scopes to bypass immediate desk rejections.',
      idealFor: 'Authors seeking to optimize their publication timeline and maximize citation impact with high-tier medical journals.',
      includes: [
        'Curation of 3–5 recommended peer-reviewed journals',
        'Detailed comparison of impact factors and peer-review turnaround times',
        'Pre-submission query drafting for editor engagement',
        'Open-access pricing models versus traditional subscription auditing'
      ],
      timeline: '3–5 Days',
      icon: Layers
    },
    {
      id: 'manuscript-writing',
      title: 'Manuscript Technical Drafting Support',
      category: 'writing',
      shortDesc: 'Translating research data, clinical trial findings, or systematic records into highly structured journal articles.',
      fullDesc: 'We guide authors through drafting clear, logical, and persuasive scientific narratives. Following the standard IMRAD structure (Introduction, Methods, Results, and Discussion), we ensure every paragraph adheres to target journal guidelines and global academic styles.',
      idealFor: 'Clinicians with extensive raw files or clinical findings who require structural and academic drafting guidance.',
      includes: [
        'Comprehensive structural drafting aligning with the IMRAD model',
        'Abstract optimization (Structured and Unstructured formats)',
        'Medical terminology correction and jargon refinement',
        'Scientific discussion expansion aligning with contemporary literature'
      ],
      timeline: '4–6 Weeks',
      icon: FileText
    },
    {
      id: 'peer-simulation',
      title: 'Peer Review Simulation & Response',
      category: 'submission',
      shortDesc: 'Mock peer-review feedback from expert scientists, and structural guidance for formal response letters.',
      fullDesc: 'Do not let reviewers stall your publication. Our experts simulate the editorial peer review process, finding critical logical gaps, citation omissions, or visual flaws, and help you craft polite, precise, and scientifically sound responses to real editor critiques.',
      idealFor: 'Authors seeking to salvage a "major revision" verdict or proactively secure success prior to initial submission.',
      includes: [
        'Critical, independent clinical review simulating real board queries',
        'Step-by-step drafting of itemized Author Response tables',
        'Additional data placement suggestions to satisfy reviewer queries',
        'Re-drafting of modified manuscript sections for publication safety'
      ],
      timeline: '1–2 Weeks',
      icon: SearchCode
    },
    {
      id: 'systematic-review',
      title: 'Systematic Review & Meta-Analysis',
      category: 'stats',
      shortDesc: 'PRISMA compliance guidance, clinical database query synthesis, forest plots, and heterogeneity mapping.',
      fullDesc: 'The highest tier of medical evidence. We assist in formulating strict database query strings (MEDLINE, Embase, Cochrane), screening trial records, validating risk of bias (Cochrane RoB 2, Newcastle-Ottawa), and synthesizing Forest and Funnel charts.',
      idealFor: 'Academic clinicians and postgraduate scholars building high-impact reviews summarizing global medical evidence.',
      includes: [
        'Strict PRISMA flow chart creation and record extraction logs',
        'Comprehensive search query formulation across major indexes',
        'Risk of bias analysis and heterogeneity grading (I² statistic)',
        'Forest plots, sensitivity tests, and publication bias mapping'
      ],
      timeline: '4–8 Weeks',
      icon: Layers
    },
    {
      id: 'grant-proposal',
      title: 'Grant Proposal Development',
      category: 'writing',
      shortDesc: 'Structured research pitches designed to satisfy funding requirements, impact definitions, and public timelines.',
      fullDesc: 'Secure vital funding for your clinical projects. We help format proposals that clearly outline clinical benefits, social impact, statistical robustness, risk management schemes, and institutional timeline feasibility for grant boards.',
      idealFor: 'Medical research labs, public health researchers, and universities aiming to secure institutional or private funding.',
      includes: [
        'Structured formulation of Abstract and Research Significance statements',
        'Budget rationale, equipment requirements, and resource justifications',
        'Public health impact scoring and target group mapping',
        'Full compatibility checks against UKRI, NIHR, or equivalent guidelines'
      ],
      timeline: '3–5 Weeks',
      icon: FileSignature
    },
    {
      id: 'case-report',
      title: 'Case Report Compilation Assistance',
      category: 'writing',
      shortDesc: 'Formatting rare clinical anomalies, symptoms, and treatment paths into highly readable peer-reviewed articles.',
      fullDesc: 'We assist clinicians in compiling unique patient case files into structured reports (CARE guidelines compliant). We focus on formatting patient demographics, diagnostic timelines, therapeutic interventions, and clinical take-away messages.',
      idealFor: 'Junior doctors, registrars, and clinical students documenting rare anomalies, unique drug interactions, or surgical breakthroughs.',
      includes: [
        'Alignment with strict CARE guideline criteria and formatting standards',
        'Drafting background sections and literature comparisons',
        'Therapeutic timelines and timeline layout mapping',
        'Patient consent form checks and ethical compliance advice'
      ],
      timeline: '2 Weeks',
      icon: Stethoscope
    },
    {
      id: 'poster-presentation',
      title: 'Poster & Slide Presentation Support',
      category: 'submission',
      shortDesc: 'Synthesizing dense text into high-impact, professional layouts for global scientific symposiums.',
      fullDesc: 'Stand out at international medical conferences. We assist in summarizing massive clinical papers into structured visual narratives, designing professional layouts, and organizing speaker notes for scientific presentations.',
      idealFor: 'Presenters attending key annual medical congresses (e.g., ESC, ASCO, RSNA, Royal College events).',
      includes: [
        'Aesthetic poster layout planning (typically 36"x48" or digital equivalent)',
        'Visual hierarchy organization and chart integration',
        'Concise bullet points for methods and key takeaways',
        'Speaker slide deck formatting with professional layouts'
      ],
      timeline: '1 Week',
      icon: Lightbulb
    },
    {
      id: 'proofreading-editing',
      title: 'Scientific Proofreading & Language Polish',
      category: 'writing',
      shortDesc: 'Grammatical refinement, professional formatting, and styling by native English scientific editors.',
      fullDesc: 'Eliminate linguistic barriers. We correct grammatical nuances, sentence structures, clinical jargon, and styling details, ensuring your manuscript reads as if it were written by a native English medical expert.',
      idealFor: 'International medical researchers and clinicians seeking to publish in leading English-language journals.',
      includes: [
        'Complete spelling, grammatical, and punctuation audit',
        'Sentence flow, readability, and structural phrasing adjustments',
        'Absolute compliance with AMA, APA, or specific journal style manuals',
        'Scientific vocabulary and clinical nomenclature checks'
      ],
      timeline: '5–7 Days',
      icon: FileText
    },
    {
      id: 'plagiarism-reduction',
      title: 'Similarity Assessment & Paraphrasing',
      category: 'writing',
      shortDesc: 'In-depth Turnitin checks followed by context-preserving rewriting to secure excellent original scores.',
      fullDesc: 'Proactively resolve similarity concerns. We perform comprehensive plagiarism assessments, highlighting overlapping paragraphs, and provide professional human-led rewriting to ensure full originality while keeping scientific concepts intact.',
      idealFor: 'Scholars needing to lower similarity scores below target index limits prior to official submission.',
      includes: [
        'Complete similarity scan report indicating matching literature',
        'Context-sensitive manual restructuring of high-risk text blocks',
        'Proper citation updates to attribute intellectual properties',
        'Secondary validation scanning to verify originality'
      ],
      timeline: '3–5 Days',
      icon: Award
    }
  ];

  const faqs = [
    {
      q: 'Does MedX Research Center guarantee that my research paper will be accepted for publication?',
      a: 'In accordance with peer-review ethics, no consulting firm can guarantee acceptance, as editorial decisions depend entirely on independent journal peer reviewers. However, we guarantee that our structural and statistical advisory will drastically improve your papers standards, eliminating common reasons for desk rejection.'
    },
    {
      q: 'Is my research data safe with MedX? Do you sign Non-Disclosure Agreements (NDAs)?',
      a: 'Absolutely. We treat clinical data as highly sensitive intellectual property. We sign formal, legally binding NDAs with every researcher prior to discussing any clinical drafts, and store all documents on encrypted servers.'
    },
    {
      q: 'Do you help write essays or take online exams for students?',
      a: 'No. MedX Research Center strictly rejects academic piracy or cheating. We do not write student essays, assignments, or complete examinations. We provide ethical, professional coaching, structural guidance, statistical support, and publication advisory for medical research manuscripts.'
    },
    {
      q: 'What is the standard turnaround time for statistical data analysis?',
      a: 'Basic statistical analysis (data cleaning, p-values, regression, charts) is typically completed within 1 to 2 weeks. Complex systematic review meta-analyses or full protocol builds may require 4 to 8 weeks depending on variables.'
    }
  ];

  const filteredServices = servicesData.filter(svc => {
    const matchesTab = activeTab === 'all' || svc.category === activeTab;
    const matchesSearch = svc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          svc.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          svc.fullDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleGetQuote = (serviceName: string) => {
    if (setSelectedServiceContext) {
      setSelectedServiceContext(serviceName);
    }
    setSelectedService(null);
    setCurrentPage('contact');
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="bg-[#FAFBFC] text-[#2D3436] pt-28 min-h-screen">
      
      {/* PAGE HEADER */}
      <section className="bg-[#F0F2F5] py-16 border-b border-[#E5E8EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3D9A9E]">
            Our Capabilities
          </span>
          <h1 className="font-display font-serif font-bold text-3xl sm:text-5xl text-[#2D3436]">
            Comprehensive Research Support Services
          </h1>
          <p className="text-sm sm:text-base text-[#7A8A99] max-w-2xl mx-auto leading-relaxed">
            Discover tailored guidance spanning clinical trial drafting, precise statistical modeling, manuscript edits, and target journal submissions.
          </p>
        </div>
      </section>

      {/* FILTER & SEARCH ROW */}
      <section className="sticky top-20 z-30 bg-white border-b border-[#E5E8EB] py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'writing', label: 'Writing & Editing' },
              { id: 'stats', label: 'Stats & Methodology' },
              { id: 'submission', label: 'Submission & Review' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-[#3D9A9E] text-white' 
                    : 'bg-[#F0F2F5] text-[#7A8A99] hover:bg-[#E5E8EB]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-3 flex items-center text-[#7A8A99]">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs border-2 border-[#E5E8EB] rounded-lg focus:outline-none focus:border-[#3D9A9E] bg-[#FAFBFC]"
            />
          </div>

        </div>
      </section>

      {/* SERVICE GRID */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12">
          {filteredServices.length === 0 ? (
            <div className="text-center py-16 space-y-2">
              <p className="text-lg font-serif font-bold text-[#2D3436]">No services matched your query.</p>
              <p className="text-xs text-[#7A8A99]">Try adjusting your search terms or filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((svc) => {
                const IconComponent = svc.icon;
                return (
                  <div 
                    key={svc.id}
                    className="bg-white rounded-lg p-8 border border-[#E5E8EB] hover:border-[#3D9A9E]/30 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="space-y-5">
                      <div className="h-11 w-11 rounded-lg bg-[#3D9A9E]/10 flex items-center justify-center text-[#3D9A9E]">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <h3 className="font-display font-serif text-lg font-bold text-[#1E3A5F]">
                        {svc.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#7A8A99] leading-relaxed">
                        {svc.shortDesc}
                      </p>
                    </div>
                    <div className="pt-6 mt-6 border-t border-[#F0F2F5] flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-widest font-extrabold text-[#7A8A99]">
                        Timeline: {svc.timeline}
                      </span>
                      <button
                        onClick={() => setSelectedService(svc)}
                        className="text-xs font-bold uppercase tracking-wider text-[#3D9A9E] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <span>Explore Service</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* DEEP DIVE MODAL / DRAWER */}
      {selectedService && (
        <div className="fixed inset-0 bg-[#1E3A5F]/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div 
            className="bg-[#FAFBFC] rounded-lg max-w-2xl w-full overflow-hidden shadow-2xl border-2 border-[#E5E8EB] flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
            id="service-detail-modal"
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-[#E5E8EB] flex items-center justify-between bg-[#F0F2F5]">
              <div className="flex items-center gap-3 text-[#1E3A5F]">
                <div className="h-9 w-9 rounded-lg bg-[#3D9A9E]/10 flex items-center justify-center text-[#3D9A9E]">
                  {React.createElement(selectedService.icon, { className: "h-5 w-5" })}
                </div>
                <h3 className="font-display font-serif font-bold text-lg text-[#2D3436]">
                  {selectedService.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                id="close-service-modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content - Scrollable */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm leading-relaxed text-[#7A8A99]">
              
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#3D9A9E] block">
                  Service Description
                </span>
                <p className="text-[#2D3436]">
                  {selectedService.fullDesc}
                </p>
              </div>

              <div className="p-4 bg-[#F0F2F5]/50 border border-[#E5E8EB] rounded-lg space-y-1">
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#1E3A5F] block">
                  Ideal For
                </span>
                <p className="text-xs text-[#2D3436] font-semibold">
                  {selectedService.idealFor}
                </p>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#3D9A9E] block">
                  What is Included
                </span>
                <ul className="space-y-2">
                  {selectedService.includes.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-[#2D3436]">
                      <CheckCircle2 className="h-4 w-4 text-[#3D9A9E] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#E5E8EB]">
                <div>
                  <span className="text-[10px] uppercase font-extrabold text-[#7A8A99] block">
                    Estimated Timeline
                  </span>
                  <span className="text-sm font-bold text-[#1E3A5F]">
                    {selectedService.timeline}
                  </span>
                </div>
                <button
                  onClick={() => handleGetQuote(selectedService.title)}
                  className="px-6 py-2.5 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer"
                >
                  Request Consultation &rarr;
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* SPECIALIZATION SECTION */}
      <section className="py-24 bg-[#F0F2F5] border-y border-[#E5E8EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3D9A9E]">
              Dedicated Divisions
            </span>
            <h2 className="font-display font-serif text-3xl font-bold text-[#2D3436]">
              Areas of Professional Specialization
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Clinical Trials Research', scope: 'Assisting investigators, registry protocols, data variables mapping, and final statistical analyses.', desc: 'High-Impact Focused' },
              { title: 'Dissertation Advisory', scope: 'Guiding MD and PhD candidates through literature synthesis, hypotheses alignment, and discussion edits.', desc: 'Academic Excellence' },
              { title: 'Grant Proposal Writing', scope: 'Structuring compelling fund applications for government, corporate, or institutional research boards.', desc: 'Securing Capital' },
              { title: 'Journal Package Submission', scope: 'Formatting papers, cover letters, and responding to challenging peer review feedback reports.', desc: 'Editorial Readiness' }
            ].map((spec, i) => (
              <div key={i} className="bg-white p-6 rounded-lg border border-[#E5E8EB] space-y-4">
                <span className="inline-block text-[10px] uppercase font-extrabold tracking-wider text-[#3D9A9E] bg-[#3D9A9E]/10 px-2 py-0.5 rounded">
                  {spec.desc}
                </span>
                <h3 className="font-display font-serif font-bold text-base text-[#1E3A5F]">
                  {spec.title}
                </h3>
                <p className="text-xs text-[#7A8A99] leading-relaxed">
                  {spec.scope}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-[#FAFBFC]">
        <div className="max-w-3xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="font-display font-serif text-3xl font-bold text-[#2D3436]">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-[#7A8A99]">
              Find answers to core operational guidelines and academic compliance topics.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-white border border-[#E5E8EB] rounded-lg overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left font-display font-serif font-bold text-[#1E3A5F] hover:text-[#3D9A9E] transition-colors cursor-pointer text-sm sm:text-base"
                  >
                    <span>{faq.q}</span>
                    <span className="text-[#3D9A9E] shrink-0 ml-4">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  
                  {isOpen && (
                    <div className="px-6 pb-5 text-xs sm:text-sm text-[#7A8A99] border-t border-[#F0F2F5] pt-4 leading-relaxed animate-in slide-in-from-top-1 duration-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}

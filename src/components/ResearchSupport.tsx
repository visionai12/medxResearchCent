import React from 'react';
import { 
  CheckCircle, 
  HelpCircle, 
  ArrowRight, 
  Layers, 
  Workflow, 
  LineChart, 
  FileText, 
  ShieldCheck, 
  RotateCw, 
  CheckCircle2
} from 'lucide-react';
import { PageType } from '../types';

interface ResearchSupportProps {
  setCurrentPage: (page: PageType) => void;
}

export default function ResearchSupport({ setCurrentPage }: ResearchSupportProps) {
  
  const phases = [
    {
      phase: 'Phase 1',
      title: 'Study Formulation & Protocol Design',
      desc: 'Defining clear clinical research questions, mapping study endpoints, calculating sample size statistics, and drafting the clinical protocol booklet.',
      bullets: [
        'Defining specific hypotheses and study questions',
        'Calculating statistical power (G*Power calculations)',
        'Drafting formal Cochrane/PRISMA-compliant protocols',
        'Pre-reviewing ethics compliance for IRB success'
      ]
    },
    {
      phase: 'Phase 2',
      title: 'Clinical Data Collection & Management',
      desc: 'Formulating structured Case Report Forms (CRFs), setting up secure databases, and scrubbing patient files for clinical privacy.',
      bullets: [
        'Designing secure Excel, REDCap, or SQL databases',
        'Anonymizing participant records to HIPAA/GDPR standards',
        'Validating missing values and statistical bias markers',
        'Organizing variables for statistical modeling tools'
      ]
    },
    {
      phase: 'Phase 3',
      title: 'Biostatistics Modeling & Data Plotting',
      desc: 'Executing rigorous data analytics (SPSS, R, SAS), testing hypotheses, and creating publication-ready Forest plots or ROC curves.',
      bullets: [
        'Performing t-tests, ANOVA, Chi-Square, and non-parametrics',
        'Constructing Cox regression and Kaplan-Meier survival curves',
        'Plotting high-resolution Forest and Funnel charts',
        'Writing comprehensive Statistical Methodology sections'
      ]
    },
    {
      phase: 'Phase 4',
      title: 'Manuscript Drafting, Audit & Journal Submit',
      desc: 'Compiling structured results, writing scholarly discussions, and formatting submission folders for indexed medical journals.',
      bullets: [
        'Formatting manuscripts to AMA, Vancouver, or Harvard styles',
        'Conducting independent double-blind editorial audits',
        'Drafting formal cover letters for chief editors',
        'Formulating itemized Response to Reviewer matrices'
      ]
    }
  ];

  const specialtyCards = [
    {
      title: 'Systematic Literature Review',
      desc: 'Comprehensive, PRISMA-guided searches across Embase, MEDLINE, and Cochrane to synthesize all contemporary literature on rare anomalies or treatments.',
      badge: 'Evidence-Based Medicine'
    },
    {
      title: 'Meta-Analysis Statistics',
      desc: 'Advanced pooling of global study statistics, testing heterogeneity, running sensitivity reviews, and producing high-resolution Forest charts.',
      badge: 'High-Impact Focused'
    },
    {
      title: 'Doctoral Dissertation Advisory',
      desc: 'Structural counseling helping registrars and clinical PhD candidates compile cohesive thesis chapters, literature matrices, and discussions.',
      badge: 'Postgraduate Support'
    }
  ];

  const methodologyRows = [
    {
      type: 'Clinical Trials (RCTs)',
      design: 'Prospective, randomized, controlled interventions',
      strength: 'Highest causative proof in experimental clinical research',
      support: 'Randomization protocols, Sample Size power, CONSORT checklist alignment'
    },
    {
      type: 'Observational Cohorts',
      design: 'Prospective or retrospective patient population logs',
      strength: 'Identifies clinical risk factors, trends, and real-world outcomes',
      support: 'Multivariate logistic regression modeling, STROBE checklist formatting'
    },
    {
      type: 'Systematic Reviews',
      design: 'Structured synthesis of existing global publications',
      strength: 'Comprehensive, unbiased analysis of clinical subtopics',
      support: 'Database search syntax formulation, Risk of Bias auditing (RoB 2)'
    },
    {
      type: 'Meta-Analyses',
      design: 'Statistical pooling of clinical variables from selected trials',
      strength: 'Calculates definitive clinical effect size across studies',
      support: 'I² heterogeneity tests, Forest plots design, Funnel plots publication bias'
    }
  ];

  return (
    <div className="bg-[#FAFBFC] text-[#2D3436] pt-28 min-h-screen">
      
      {/* PAGE HEADER */}
      <section className="bg-[#F0F2F5] py-16 border-b border-[#E5E8EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3D9A9E]">
            Our Methodology
          </span>
          <h1 className="font-display font-serif font-bold text-3xl sm:text-5xl text-[#2D3436]">
            Our Research Support Framework
          </h1>
          <p className="text-sm sm:text-base text-[#7A8A99] max-w-2xl mx-auto leading-relaxed">
            A meticulous, phase-driven advisory model built on global biomedical publication guidelines and absolute scientific integrity.
          </p>
        </div>
      </section>

      {/* THE RESEARCH LIFECYCLE (VERTICAL TIMELINE) */}
      <section className="py-24 bg-white border-b border-[#E5E8EB]">
        <div className="max-w-4xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="font-display font-serif text-3xl font-bold text-[#2D3436]">
              The Lifecycle of a Clinical Manuscript
            </h2>
            <p className="text-xs sm:text-sm text-[#7A8A99]">
              Explore our comprehensive support across every critical phase of the medical publication journey.
            </p>
          </div>

          {/* Vertical Timeline */}
          <div className="relative border-l-2 border-[#3D9A9E]/30 pl-8 ml-4 sm:ml-8 space-y-16">
            {phases.map((ph, idx) => (
              <div key={idx} className="relative">
                {/* Timeline Dot */}
                <div className="absolute -left-[41px] top-1 h-6 w-6 rounded-full bg-[#3D9A9E] border-4 border-white flex items-center justify-center text-white text-[10px] font-bold"></div>
                
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#3D9A9E]">
                      {ph.phase}
                    </span>
                    <span className="text-[10px] text-[#7A8A99] font-semibold uppercase tracking-widest">
                      Guidance Phase
                    </span>
                  </div>
                  
                  <h3 className="font-display font-serif font-bold text-lg sm:text-xl text-[#1E3A5F]">
                    {ph.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-[#7A8A99] leading-relaxed">
                    {ph.desc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {ph.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2 text-xs text-[#2D3436]">
                        <CheckCircle className="h-4 w-4 text-[#3D9A9E] shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALIZED SERVICES (HOVER CARDS) */}
      <section className="py-24 bg-[#F0F2F5] border-b border-[#E5E8EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3D9A9E]">
              Core Specializations
            </span>
            <h2 className="font-display font-serif text-3xl font-bold text-[#2D3436]">
              Specialized Manuscript Formats
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specialtyCards.map((card, i) => (
              <div 
                key={i} 
                className="bg-white rounded-lg p-8 border border-[#E5E8EB] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <span className="inline-block text-[9px] uppercase tracking-widest font-extrabold text-[#3D9A9E] bg-[#3D9A9E]/10 px-2.5 py-0.5 rounded">
                    {card.badge}
                  </span>
                  <h3 className="font-display font-serif font-bold text-lg text-[#1E3A5F]">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#7A8A99] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3D9A9E] hover:underline cursor-pointer"
                >
                  <span>Inquire Now</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METHODOLOGY COMPARISON TABLE */}
      <section className="py-24 bg-white border-b border-[#E5E8EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="font-display font-serif text-3xl font-bold text-[#2D3436]">
              Research Methodology Classification
            </h2>
            <p className="text-xs sm:text-sm text-[#7A8A99] max-w-xl mx-auto">
              A quick reference guide outlining the scientific hierarchy and standard advisory metrics for major research styles.
            </p>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto border border-[#E5E8EB] rounded-lg shadow-sm">
            <table className="w-full text-left border-collapse bg-white">
              <thead>
                <tr className="bg-[#F0F2F5] border-b border-[#E5E8EB]">
                  <th className="p-4 sm:p-5 text-xs font-extrabold uppercase tracking-wider text-[#1E3A5F]">Research Type</th>
                  <th className="p-4 sm:p-5 text-xs font-extrabold uppercase tracking-wider text-[#1E3A5F]">Design Protocol</th>
                  <th className="p-4 sm:p-5 text-xs font-extrabold uppercase tracking-wider text-[#1E3A5F]">Scientific Value</th>
                  <th className="p-4 sm:p-5 text-xs font-extrabold uppercase tracking-wider text-[#1E3A5F]">MedX Support Metrics</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E8EB] text-xs sm:text-sm text-[#7A8A99]">
                {methodologyRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#FAFBFC] transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-[#1E3A5F]">{row.type}</td>
                    <td className="p-4 sm:p-5">{row.design}</td>
                    <td className="p-4 sm:p-5 font-medium text-[#2D3436]">{row.strength}</td>
                    <td className="p-4 sm:p-5 text-xs text-[#3D9A9E] font-semibold">{row.support}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* QUALITY ASSURANCE & COMPLIANCE CHECKLIST */}
      <section className="py-24 bg-[#F0F2F5]">
        <div className="max-w-4xl mx-auto px-6 bg-white border border-[#E5E8EB] rounded-xl p-8 sm:p-12 space-y-10 shadow-sm">
          <div className="text-center space-y-3">
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#3D9A9E] bg-[#3D9A9E]/10 px-3 py-1 rounded-full inline-block">
              Absolute Quality Control
            </span>
            <h2 className="font-display font-serif text-2xl sm:text-3xl font-bold text-[#2D3436]">
              Our Double-Blind Academic Audit Cycle
            </h2>
            <p className="text-xs sm:text-sm text-[#7A8A99]">
              Every analysis and draft undergoes a rigid 3-level quality validation check before final secure delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-4">
            {[
              {
                title: 'Level 1 Check',
                subtitle: 'Consultant Audit',
                desc: 'Your designated scientific editor verifies calculations and structural flow against the primary target journal author guidelines.'
              },
              {
                title: 'Level 2 Check',
                subtitle: 'Independent Review',
                desc: 'A secondary, senior PhD methodologist reviews p-values, endpoints, and bias logs to prevent logic or design errors.'
              },
              {
                title: 'Level 3 Check',
                subtitle: 'Integrity Validation',
                desc: 'We perform Turnitin originality checks and Vancouver/Harvard citation indexing to secure perfect academic compliance.'
              }
            ].map((lvl, idx) => (
              <div key={idx} className="space-y-3 p-5 bg-[#FAFBFC] border border-[#E5E8EB] rounded-lg">
                <span className="text-[10px] uppercase font-extrabold tracking-wider text-[#3D9A9E] block">
                  {lvl.title}
                </span>
                <h4 className="font-display font-serif font-bold text-[#1E3A5F]">
                  {lvl.subtitle}
                </h4>
                <p className="text-xs text-[#7A8A99] leading-relaxed">
                  {lvl.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#F0F2F5] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#3D9A9E]" />
              <span className="text-xs font-semibold text-[#1E3A5F]">COPE Publication Guidelines Pledge</span>
            </div>
            <button
              onClick={() => setCurrentPage('contact')}
              className="px-6 py-2.5 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Consult an Expert
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

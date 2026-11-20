/**
 * Static content and structured data for MedX Research Center
 */

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: 'Stethoscope' | 'FileText' | 'Lightbulb' | 'Search' | 'Layers' | 'GitMerge' | 'BarChart3' | 'Award' | 'PenTool' | 'Compass' | 'MessageSquare';
  details: string[];
}

export interface ChoiceItem {
  id: string;
  title: string;
  description: string;
  iconName: 'ShieldCheck' | 'Users' | 'KeyRound' | 'Scale' | 'Sparkles' | 'Zap' | 'BookOpen' | 'Globe';
}

export interface StepItem {
  number: number;
  title: string;
  description: string;
}

export interface ExpertCategory {
  title: string;
  description: string;
  responsibilities: string[];
  iconName: 'UserCheck' | 'Briefcase' | 'GraduationCap';
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'consultation',
    title: 'Research Consultation',
    description: 'Professional guidance and strategic direction from highly experienced medical professionals and senior researchers.',
    iconName: 'Stethoscope',
    details: [
      'Initial feasibility assessment of your clinical research idea',
      'Clinical trial and observational study planning advice',
      'Refining research objectives and formulating clinical hypotheses',
      'Feedback on ethics, resources, and timelines'
    ]
  },
  {
    id: 'proposal',
    title: 'Research Proposal Development',
    description: 'Comprehensive support in preparing high-quality, scientifically sound, and persuasive research proposals for approvals or grants.',
    iconName: 'FileText',
    details: [
      'Structuring the background, rationale, and scientific gap',
      'Defining clear, primary and secondary research outcomes',
      'Detailed outline of proposed study populations and materials',
      'Assistance in alignment with academic and institutional guidelines'
    ]
  },
  {
    id: 'guidance',
    title: 'Medical Research Guidance',
    description: 'Expert, continuous assistance and advisory through all standard phases of the medical and healthcare research process.',
    iconName: 'Lightbulb',
    details: [
      'Day-to-day assistance with research execution issues',
      'Guidance on regulatory filings and ethical clearance procedures',
      'Data monitoring and quality management standards compliance',
      'Troubleshooting enrollment or technical research hurdles'
    ]
  },
  {
    id: 'literature',
    title: 'Literature Review',
    description: 'Rigorous, comprehensive, evidence-based searches of literature databases with structured narrative synthesis.',
    iconName: 'Search',
    details: [
      'Designing robust search strings for PubMed, Embase, and Cochrane',
      'Screening articles based on strict inclusion/exclusion criteria',
      'Extracting and mapping key evidence and findings',
      'Synthesizing gaps in current biomedical or clinical knowledge'
    ]
  },
  {
    id: 'reviews',
    title: 'Review Articles',
    description: 'Preparation of highly structured narrative reviews, scoping reviews, and expert systematic reviews following international criteria.',
    iconName: 'Layers',
    details: [
      'Adhering to PRISMA guidelines for systematic and scoping reviews',
      'Risk of bias assessments and quality appraisals of clinical trials',
      'Structuring comprehensive qualitative and quantitative summaries',
      'Drafting compelling, publication-ready discussion and analysis'
    ]
  },
  {
    id: 'methodology',
    title: 'Research Methodology Support',
    description: 'In-depth guidance on study designs, cohort selections, control definitions, and structural research methodology.',
    iconName: 'GitMerge',
    details: [
      'Selecting the optimal study design (RCT, Cohort, Case-Control, Cross-sectional)',
      'Designing randomisation protocols and matching algorithms',
      'Formulating rigorous patient eligibility and selection parameters',
      'Mitigating confounding variables and selection biases'
    ]
  },
  {
    id: 'statistical',
    title: 'Statistical Guidance',
    description: 'Support in choosing appropriate statistical tests, sample size estimation, and interpreting complex statistical outputs.',
    iconName: 'BarChart3',
    details: [
      'Sample size and power calculation estimates for clinical trials',
      'Guidance on parametric and non-parametric tests, regressions, and survival analysis',
      'Interpreting SPSS, R, or Stata outputs accurately',
      'Presenting complex statistical data in high-quality tables and graphs'
    ]
  },
  {
    id: 'publication',
    title: 'Publication Support',
    description: 'End-to-end guidance through the manuscript submission process, answering reviewer comments, and journal formatting.',
    iconName: 'Award',
    details: [
      'Formatting manuscripts strictly to the target journal’s instructions',
      'Drafting impactful cover letters to journal editors-in-chief',
      'Formulating constructive, scientific responses to peer reviewers',
      'Navigating open-access policies, ORCID requirements, and copyrights'
    ]
  },
  {
    id: 'writing',
    title: 'Medical Writing',
    description: 'Professional scientific and medical writing support designed to present clinical findings clearly, objectively, and accurately.',
    iconName: 'PenTool',
    details: [
      'Drafting scientific manuscripts from raw data, reports, or protocols',
      'Enhancing medical terminology, logical flow, and academic tone',
      'Comprehensive referencing (EndNote, Mendeley, Vancouver, AMA style)',
      'Ensuring strict compliance with ICMJE writing recommendations'
    ]
  },
  {
    id: 'journals',
    title: 'Journal Selection Guidance',
    description: 'Strategic assistance in identifying reputable, peer-reviewed, and high-impact journals aligned to your specific study.',
    iconName: 'Compass',
    details: [
      'Recommending relevant SCI, SCIE, PubMed-indexed, and Scopus journals',
      'Analyzing journal impact factors, rejection rates, and average review times',
      'Avoiding predatory or unindexed journals with absolute safety',
      'Ensuring alignment with institutional and funder open-access mandates'
    ]
  },
  {
    id: 'one-on-one',
    title: 'Personalized 1-to-1 Consultation',
    description: 'Dedicated private sessions with experienced medical professionals for tailored, interactive research advisory.',
    iconName: 'MessageSquare',
    details: [
      'Personalized review of your individual research draft or slides',
      'Real-time feedback on scientific logic and academic cohesion',
      'Answering specific questions on methodology and peer-review hurdles',
      'Custom roadmap development to accelerate your scientific output'
    ]
  }
];

export const CHOICES: ChoiceItem[] = [
  {
    id: 'uk-registered',
    title: 'UK Registered Company',
    description: 'Fully compliant UK registered organization operating under rigorous international corporate and academic standards.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'medical-pros',
    title: 'Experienced Medical Professionals',
    description: 'All guidance is curated and delivered by clinicians and researchers with established clinical and publication records.',
    iconName: 'Users'
  },
  {
    id: 'confidential',
    title: 'Confidential Services',
    description: 'Strict privacy measures and NDA protocols protect your proprietary datasets, intellectual property, and drafts.',
    iconName: 'KeyRound'
  },
  {
    id: 'ethical',
    title: 'Ethical Research Practices',
    description: 'Committed to upholding medical ethics, avoiding plagiarism, and fully aligning with COPE (Committee on Publication Ethics).',
    iconName: 'Scale'
  },
  {
    id: 'personalized',
    title: 'Personalized Consultation',
    description: 'We do not believe in templates. Every research project receives custom analytical frameworks tailored to your clinical area.',
    iconName: 'Sparkles'
  },
  {
    id: 'fast-response',
    title: 'Fast & Reliable Response',
    description: 'Our team ensures prompt, highly professional feedback, ensuring you never miss submission or academic deadlines.',
    iconName: 'Zap'
  },
  {
    id: 'evidence-based',
    title: 'Evidence-Based Guidance',
    description: 'Every recommendation is backed by up-to-date literature reviews, rigorous databases, and proven medical research methods.',
    iconName: 'BookOpen'
  },
  {
    id: 'international',
    title: 'International Client Support',
    description: 'Helping researchers, clinicians, and postgraduate students from hospitals and universities globally publish in leading journals.',
    iconName: 'Globe'
  }
];

export const PROCESS_STEPS: StepItem[] = [
  {
    number: 1,
    title: 'Submit Your Inquiry',
    description: 'Fill out our secure request form or message us directly on WhatsApp. Detail your research topic, current progress, or academic obstacles.'
  },
  {
    number: 2,
    title: 'Discuss with Our Medical Professional',
    description: 'We match you with a clinical or scientific expert in your exact specialty. You participate in a professional scoping discussion.'
  },
  {
    number: 3,
    title: 'Receive Personalized Guidance',
    description: 'Get a clear, tailored action plan, search query strategy, or methodological design customized entirely to your specific research project.'
  },
  {
    number: 4,
    title: 'Active Research Support',
    description: 'Our consultants provide active writing assistance, literature review synthesis, statistical guidance, or journal selection to elevate your work.'
  },
  {
    number: 5,
    title: 'Ongoing Assistance',
    description: 'Receive continuous support through peer reviews, formatting edits, and rebuttal drafts until your scientific work reaches final excellence.'
  }
];

export const EXPERT_CATEGORIES: ExpertCategory[] = [
  {
    title: 'Medical Professionals',
    description: 'Practicing clinicians and medical doctors across specialties who understand clinical nuances and patient outcomes.',
    responsibilities: [
      'Clinical hypothesis refinement',
      'Clinical trial design validation',
      'Medical translation and clinical terminology safety',
      'Translational research applicability'
    ],
    iconName: 'UserCheck'
  },
  {
    title: 'Research Consultants',
    description: 'Senior academics and methodological specialists with strong records of clinical study design and execution.',
    responsibilities: [
      'Epidemiological study protocols',
      'Robust methodology blueprints',
      'Statistical calculations and sample sizing',
      'Data mapping and bias minimization'
    ],
    iconName: 'Briefcase'
  },
  {
    title: 'Scientific Advisors',
    description: 'Experienced journal editors and prolific authors who guide the presentation and strategic publication of clinical data.',
    responsibilities: [
      'Peer review response formulations',
      'Strategic journal selection and alignment',
      'Scientific writing structure and flow',
      'COPE and ethical compliance standards'
    ],
    iconName: 'GraduationCap'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Who can use your medical research support services?',
    answer: 'Our research support services are designed for medical professionals, clinicians, doctors, nurses, hospital staff, academic researchers, and postgraduate students (Master’s/PhD candidates) looking to plan, structure, and publish clinical and biomedical research.'
  },
  {
    question: 'Do you help with review articles (systematic, scoping, and narrative reviews)?',
    answer: 'Yes, we provide extensive support in review preparation. This includes designing robust database search strings (e.g., PubMed, Embase, Cochrane Library), establishing screening criteria, extracting data, evaluating risk of bias (using tools like RoB 2 or ROBINS-I), and drafting high-quality, publication-ready review manuscripts following PRISMA or scoping review standards.'
  },
  {
    question: 'Can experienced medical professionals guide my clinical research?',
    answer: 'Absolutely. We pair your project with qualified clinicians and PhD-level medical research experts in your specific therapeutic area (e.g., Cardiology, Oncology, Pediatrics). They ensure your study has the correct clinical relevance, logical structure, and robust methodologies.'
  },
  {
    question: 'Is my research data and personal information kept confidential?',
    answer: 'Yes, confidentiality is our highest priority. All data, ideas, protocols, and draft manuscripts are kept strictly confidential under secure IT infrastructure. We are fully prepared to sign non-disclosure agreements (NDAs) to protect your intellectual property before any project discussion.'
  },
  {
    question: 'How do I contact you and get started with my research support?',
    answer: 'You can easily get started by filling out the Contact Form on this page or clicking the WhatsApp button. This instantly connects you with one of our medical research coordinators. We offer a free initial consultation to discuss your study objectives, timeline, and support needs.'
  },
  {
    question: 'Do you provide regulated medical treatment or patient clinical care?',
    answer: 'No. MedX Research Center is strictly a scientific and medical research support company. We do not provide regulated medical treatment, patient clinical care, diagnostic advice, or medical credentials. Our scope is purely academic consultation, scientific advisory, and research writing assistance.'
  }
];

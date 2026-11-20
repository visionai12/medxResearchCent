import React, { useState, useEffect } from 'react';
import { 
  Mail,
  MapPin, 
  MessageCircle, 
  CheckCircle2, 
  ShieldCheck, 
  HelpCircle, 
  AlertTriangle,
  Clock,
  Send,
  Loader2
} from 'lucide-react';

interface ContactProps {
  serviceContext?: string;
  clearServiceContext?: () => void;
}

export default function Contact({ serviceContext, clearServiceContext }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Doctor',
    topic: '',
    service: 'Research Consultation',
    message: '',
    integrityConsent: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Auto-fill service from context if provided
  useEffect(() => {
    if (serviceContext) {
      setFormData(prev => ({ ...prev, service: serviceContext }));
    }
  }, [serviceContext]);

  const serviceOptions = [
    'Research Consultation',
    'Clinical Study Design & Protocol',
    'Medical Thesis Advisory Support',
    'Biostatistical Analysis & Interpretation',
    'Target Journal Scope Assessment',
    'Manuscript Technical Drafting Support',
    'Peer Review Simulation & Response',
    'Systematic Review & Meta-Analysis',
    'Grant Proposal Development',
    'Case Report Compilation Assistance',
    'Poster & Slide Presentation Support',
    'Scientific Proofreading & Language Polish',
    'Similarity Assessment & Paraphrasing'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.integrityConsent) {
      alert('You must acknowledge our Scientific Integrity and COPE Compliance guidelines to proceed.');
      return;
    }

    setIsSubmitting(true);
    
    // Process submission and direct to WhatsApp
    setTimeout(() => {
      setIsSubmitting(false);
      
      const messageText = `Hello MedX Research Center!

I filled your form on your website medx research center, and here are my details:
• Name: ${formData.name}
• Email: ${formData.email}
• Professional Status: ${formData.role}
• Service Module: ${formData.service}
• Target Topic: ${formData.topic}
• Project Summary: ${formData.message}`;

      const encodedMessage = encodeURIComponent(messageText);
      const whatsappUrl = `https://wa.me/447956950181?text=${encodedMessage}`;
      
      // Direct user to WhatsApp
      window.open(whatsappUrl, '_blank');

      setSubmitSuccess(true);
      if (clearServiceContext) {
        clearServiceContext();
      }
      setFormData({
        name: '',
        email: '',
        role: 'Doctor',
        topic: '',
        service: 'Research Consultation',
        message: '',
        integrityConsent: false
      });
    }, 1500);
  };

  const bookingFaqs = [
    {
      q: 'Will my manuscript drafts and data files be secure before a formal contract is signed?',
      a: 'Yes, absolutely. Under our pre-consultation guidelines, all documents shared with MedX Research Center are treated as strictly confidential and are protected by automatic mutual non-disclosure rules. We do not distribute, sell, or disclose draft elements.'
    },
    {
      q: 'How are consulting costs calculated?',
      a: 'Since research projects vary in clinical complexity, database dimensions, and manuscript size, we provide customized, transparent pricing. Following your intake form submission, our coordinators review the parameters and email an itemized estimate.'
    },
    {
      q: 'What happens if my target journal rejects the revised paper?',
      a: 'While final acceptance is up to the journal editorial board, our service packages include robust revision rounds. If a reviewer asks for statistical modifications or further references within our original scope, we assist you in drafting responses at no extra cost.'
    }
  ];

  return (
    <div className="bg-[#FAFBFC] text-[#2D3436] pt-28 min-h-screen">
      
      {/* PAGE HEADER */}
      <section className="bg-[#F0F2F5] py-16 border-b border-[#E5E8EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#4FA3D1]">
            Get In Touch
          </span>
          <h1 className="font-display font-serif font-bold text-3xl sm:text-5xl text-[#2D3436]">
            Start Your Research Journey
          </h1>
          <p className="text-sm sm:text-base text-[#7A8A99] max-w-2xl mx-auto leading-relaxed">
            Submit your research coordinates, draft manuscripts, or dataset queries. Our publication consultants will review your parameters within 24 hours.
          </p>
        </div>
      </section>

      {/* TWO COLUMN FORM & INFO CONTAINER */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* COLUMN 1: CONSULTATION FORM (LEFT) */}
            <div className="lg:col-span-7 bg-white rounded-xl p-8 border border-[#E5E8EB] shadow-sm space-y-6">
              
              {submitSuccess ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in duration-300">
                  <div className="h-14 w-14 rounded-full bg-[#4FA3D1]/10 text-[#4FA3D1] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display font-serif text-2xl font-bold text-[#1E3A5F]">
                    Intake Completed Successfully
                  </h3>
                  <p className="text-xs sm:text-sm text-[#7A8A99] max-w-md mx-auto leading-relaxed">
                    Thank you for submitting your research parameters. Our clinical coordination panel is reviewing your draft specifications. A dedicated scientific advisor will contact you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-4 px-6 py-2 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" id="intake-form">
                  <div className="border-b border-[#F0F2F5] pb-4">
                    <h3 className="font-display font-serif text-lg font-bold text-[#1E3A5F]">
                      Research Intake & Feasibility Feeder
                    </h3>
                    <p className="text-[11px] text-[#7A8A99]">
                      Fill out all fields below to trigger your expert study feasibility assessment.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8A99]">
                        Full Name & Titles
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Dr. Jane Smith, MD"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-3 text-xs border-2 border-[#E5E8EB] rounded-lg focus:outline-none focus:border-[#4FA3D1] bg-[#FAFBFC]"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8A99]">
                        Professional Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. j.smith@hospital.nhs.uk"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 text-xs border-2 border-[#E5E8EB] rounded-lg focus:outline-none focus:border-[#4FA3D1] bg-[#FAFBFC]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Professional Role */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8A99]">
                        Your Professional Status
                      </label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                        className="w-full px-4 py-3 text-xs border-2 border-[#E5E8EB] rounded-lg focus:outline-none focus:border-[#4FA3D1] bg-[#FAFBFC] cursor-pointer"
                      >
                        <option value="Doctor">Doctor / Clinician</option>
                        <option value="Researcher">Academic Researcher</option>
                        <option value="PhD Candidate">PhD / Doctoral Candidate</option>
                        <option value="Postgraduate Student">Postgraduate Trainee</option>
                        <option value="Other">Other Medical Expert</option>
                      </select>
                    </div>

                    {/* Target Service */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8A99]">
                        Required Service Module
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({...formData, service: e.target.value})}
                        className="w-full px-4 py-3 text-xs border-2 border-[#E5E8EB] rounded-lg focus:outline-none focus:border-[#4FA3D1] bg-[#FAFBFC] cursor-pointer"
                      >
                        {serviceOptions.map((opt, i) => (
                          <option key={i} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Research Topic */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8A99]">
                      Target Research Topic / Medicine Branch
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Cardiopulmonary markers in COVID-19 survivors, Oncology trials..."
                      value={formData.topic}
                      onChange={(e) => setFormData({...formData, topic: e.target.value})}
                      className="w-full px-4 py-3 text-xs border-2 border-[#E5E8EB] rounded-lg focus:outline-none focus:border-[#4FA3D1] bg-[#FAFBFC]"
                    />
                  </div>

                  {/* Custom Message */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#7A8A99]">
                      Detailed Project Summary & Guidelines
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Please details your sample size, target publication date, existing manuscript draft status, or statistical software preference..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full px-4 py-3 text-xs border-2 border-[#E5E8EB] rounded-lg focus:outline-none focus:border-[#4FA3D1] bg-[#FAFBFC] resize-none"
                    />
                  </div>

                  {/* Integrity Consent Checkbox */}
                  <div className="p-4 bg-[#F0F2F5] border border-[#E5E8EB] rounded-lg flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="integrityConsent"
                      checked={formData.integrityConsent}
                      onChange={(e) => setFormData({...formData, integrityConsent: e.target.checked})}
                      className="h-4 w-4 text-[#4FA3D1] border-[#E5E8EB] rounded focus:ring-[#4FA3D1] mt-0.5 cursor-pointer"
                    />
                    <label htmlFor="integrityConsent" className="text-[11px] text-[#7A8A99] leading-relaxed cursor-pointer select-none">
                      <strong className="text-[#2D3436]">Integrity Recognition Pledging:</strong> I acknowledge that MedX Research Center is a professional scientific consulting company that acts in full compliance with the <strong className="text-[#1E3A5F]">Committee on Publication Ethics (COPE)</strong> standards. I verify that this request is strictly for professional research support, clinical data plotting, copyediting, or formatting consultation, and does not represent a request to fabricate statistics, commit academic piracy, or complete coursework essays.
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] text-white font-bold uppercase tracking-widest text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer shadow-md"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Processing Intake Coordinates...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Submit Secure Feasibility Form</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>

            {/* COLUMN 2: DIRECT CONTACT INFORMATION (RIGHT) */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* WhatsApp Callout */}
              <div className="bg-[#1E3A5F] text-white rounded-xl p-8 space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <MessageCircle className="h-32 w-32" />
                </div>
                
                <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#4FA3D1] bg-[#4FA3D1]/15 px-2.5 py-1 rounded inline-block">
                  Live Messaging
                </span>

                <h3 className="font-display font-serif font-bold text-xl sm:text-2xl leading-tight">
                  Connect Directly via WhatsApp Support
                </h3>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  Need a secure consultation session immediately? Speak directly with our clinical coordinators on WhatsApp. We provide responsive support for urgent manuscript revisions and review queries.
                </p>

                <a
                  href="https://wa.me/447956950181?text=Hello!%20I%20am%20reaching%20out%20from%20your%20website%20medx%20research%20center%20to%20discuss%20my%20medical%20research."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#3D9A9E] hover:bg-[#2F7D80] text-white px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Start WhatsApp Chat</span>
                </a>
              </div>

              {/* Standard Office Info */}
              <div className="bg-white rounded-xl p-8 border border-[#E5E8EB] shadow-sm space-y-6">
                <h4 className="font-display font-serif font-bold text-base text-[#1E3A5F] border-b border-[#F0F2F5] pb-3">
                  Inquiry Coordinates
                </h4>

                <div className="space-y-5">
                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <div className="h-9 w-9 bg-[#4FA3D1]/10 text-[#4FA3D1] flex items-center justify-center rounded-lg shrink-0">
                      <Mail className="h-4.5 w-4.5" />
                    </div>
                    <div className="space-y-0.5">
                      <span className="block text-[10px] uppercase font-bold text-[#7A8A99] tracking-wider">
                        Professional Email
                      </span>
                      <a href="mailto:info@medxrc.com" className="text-xs sm:text-sm text-[#1E3A5F] font-semibold hover:underline block">
                        info@medxrc.com
                      </a>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="h-9 w-9 bg-[#4FA3D1]/10 text-[#4FA3D1] flex items-center justify-center rounded-lg shrink-0">
                      <MapPin className="h-4.5 w-4.5" />
                    </div>
                    <div className="space-y-0.5">
                      <span className="block text-[10px] uppercase font-bold text-[#7A8A99] tracking-wider">
                        Registered Location
                      </span>
                      <span className="text-xs sm:text-sm text-[#2D3436] font-semibold block">
                        Huddersfield, West Yorkshire, United Kingdom
                      </span>
                    </div>
                  </div>

                  {/* Typical Response Time */}
                  <div className="flex items-start gap-3.5">
                    <div className="h-9 w-9 bg-[#4FA3D1]/10 text-[#4FA3D1] flex items-center justify-center rounded-lg shrink-0">
                      <Clock className="h-4.5 w-4.5" />
                    </div>
                    <div className="space-y-0.5">
                      <span className="block text-[10px] uppercase font-bold text-[#7A8A99] tracking-wider">
                        Typical Response Speed
                      </span>
                      <span className="text-xs sm:text-sm text-[#2D3436] font-semibold block">
                        Under 24 Hours &bull; Mon - Sat
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ethics Notice */}
              <div className="bg-amber-50 border border-amber-200 p-6 rounded-lg flex gap-3 text-amber-800">
                <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <span className="font-bold uppercase tracking-wider block">Academic Ethics Warning</span>
                  <p className="leading-relaxed text-amber-700">
                    We strictly reject requests to engage in coursework assistance, custom writing of student essays, or exams. Our services are strictly editorial, technical, and biostatistical, designed to support real scientific authors and clinicians.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* BOOKING FAQ SECTION */}
      <section className="py-24 bg-[#F0F2F5] border-t border-[#E5E8EB]">
        <div className="max-w-3xl mx-auto px-6 space-y-12">
          <div className="text-center space-y-4">
            <h3 className="font-display font-serif text-2xl font-bold text-[#2D3436]">
              Consultation & Process FAQs
            </h3>
            <p className="text-xs text-[#7A8A99]">
              Everything you need to know about starting a project with MedX.
            </p>
          </div>

          <div className="space-y-4">
            {bookingFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-white border border-[#E5E8EB] rounded-lg overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left font-display font-serif font-bold text-[#1E3A5F] hover:text-[#4FA3D1] cursor-pointer text-xs sm:text-sm"
                  >
                    <span>{faq.q}</span>
                    <span className="text-[#4FA3D1] text-xs font-bold shrink-0 ml-4">
                      {isOpen ? 'Close' : 'Expand'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-4 pt-3 text-xs sm:text-sm text-[#7A8A99] border-t border-[#F0F2F5] leading-relaxed animate-in slide-in-from-top-1 duration-200">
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

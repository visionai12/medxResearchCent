import { Shield, EyeOff, Award, Globe, HelpCircle } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* About Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2">
              <span className="h-0.5 w-10 bg-[#00A6A6]"></span>
              <span className="text-sm font-bold uppercase tracking-wider text-[#00A6A6]">
                Who We Are
              </span>
            </div>
            
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Assisting Clinical & Scientific Professionals in Advancing Healthcare Knowledge
            </h2>
            
            <p className="text-slate-600 leading-relaxed text-base">
              <strong>MedX Research Center</strong> is a UK-registered medical research support company based in Huddersfield, United Kingdom. We are dedicated to partnering with medical professionals, clinicians, researchers, postgraduate students (Masters/PhD), hospitals, and academic institutions. Our mission is to ease the path from raw medical data to high-impact scientific publications.
            </p>
            
            <p className="text-slate-600 leading-relaxed text-base">
              We provide professional scientific guidance, rigorous literature reviews, robust statistical advisory, research planning, and journal selection services. By translating clinical discoveries into structured, academically coherent manuscripts, we empower healthcare leaders to influence global evidence-based practice.
            </p>

            {/* Disclaimer block */}
            <div className="p-4 rounded-lg bg-[#0F4C81]/5 border-2 border-[#0F4C81]/20 flex gap-3 text-slate-700 text-sm leading-relaxed shadow-sm">
              <HelpCircle className="h-5 w-5 text-[#0F4C81] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#0F4C81] uppercase tracking-wider text-xs block mb-1">Academic Scope & Regulatory Disclaimer</span>{' '}
                MedX Research Center operates strictly as a scientific consultation, medical writing, publication guidance, and research education support service. We do not provide regulated medical treatment, patient clinical care, diagnostic procedures, or hospital operations.
              </div>
            </div>
          </div>

          {/* About Visual Content/Pillars */}
          <div className="lg:col-span-5 bg-slate-50 border-2 border-slate-200 p-8 rounded-lg relative shadow-lg">
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-[#00A6A6]/10 border-2 border-[#00A6A6]/20 rounded-lg flex items-center justify-center text-[#00A6A6] shadow-sm">
              <Award className="h-6 w-6" />
            </div>
            
            <h3 className="font-display font-bold text-lg text-slate-900 mb-6 border-b-2 border-slate-200 pb-3 uppercase tracking-wide">
              Our Core Commitments
            </h3>

            <div className="space-y-6">
              {/* Pillar 1 */}
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-[#0F4C81]/10 flex items-center justify-center text-[#0F4C81] shrink-0 border border-[#0F4C81]/20">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 text-sm uppercase tracking-wide">Strict Academic Ethics</h4>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                    We follow COPE (Committee on Publication Ethics) guidelines. We advocate for authentic, original writing and reject any form of plagiarism or ghostwriting.
                  </p>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-[#00A6A6]/10 flex items-center justify-center text-[#00A6A6] shrink-0 border border-[#00A6A6]/20">
                  <EyeOff className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 text-sm uppercase tracking-wide">Absolute Confidentiality</h4>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                    Your drafts, raw datasets, protocols, and proprietary findings are protected by strict non-disclosure safeguards and advanced IT file encryptions.
                  </p>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-teal-500/10 flex items-center justify-center text-[#00A6A6] shrink-0 border border-[#00A6A6]/20">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 text-sm uppercase tracking-wide">International Standard Quality</h4>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                    All review articles, search query architectures, and statistical evaluations align strictly with EQUATOR Network recommendations (PRISMA, CONSORT, etc.).
                  </p>
                </div>
              </div>

              {/* Pillar 4 */}
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-[#0F4C81]/10 flex items-center justify-center text-[#0F4C81] shrink-0 border border-[#0F4C81]/20">
                  <Globe className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 text-sm uppercase tracking-wide">Global Publication Targets</h4>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                    We assist you in preparing submissions targeted for top-tier peer-reviewed databases including SCI, SCIE, PubMed, Medline, Scopus, and Embase.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

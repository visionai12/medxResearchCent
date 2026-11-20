import { EXPERT_CATEGORIES } from '../data';
import { 
  UserCheck, 
  Briefcase, 
  GraduationCap, 
  CheckCircle2,
  Users2
} from 'lucide-react';

const getExpertIcon = (iconName: string) => {
  switch (iconName) {
    case 'UserCheck': return <UserCheck className="h-6 w-6" />;
    case 'Briefcase': return <Briefcase className="h-6 w-6" />;
    case 'GraduationCap': return <GraduationCap className="h-6 w-6" />;
    default: return <UserCheck className="h-6 w-6" />;
  }
};

export default function MeetExperts() {
  return (
    <section id="meet-experts" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#00A6A6]/10 text-[#00A6A6] px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border border-[#00A6A6]/20">
            <Users2 className="h-3.5 w-3.5 text-[#00A6A6]" /> Our Specialist Team Structure
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Consult with Leading Scientific Advisors
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Our experienced healthcare professionals provide expert guidance tailored to your research needs. Meet our primary advisory bodies.
          </p>
        </div>

        {/* Expert Panels Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {EXPERT_CATEGORIES.map((category, index) => (
            <div
              key={index}
              className="bg-slate-50 border-2 border-slate-200 rounded-lg p-8 hover:bg-white hover:border-[#0F4C81]/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              id={`expert-panel-card-${index}`}
            >
              <div>
                {/* Panel Icon */}
                <div className="h-14 w-14 rounded-lg bg-[#0F4C81]/10 text-[#0F4C81] group-hover:bg-[#00A6A6]/10 group-hover:text-[#00A6A6] flex items-center justify-center mb-6 transition-colors duration-300 shadow-sm border border-[#0F4C81]/20 group-hover:border-[#00A6A6]/20">
                  {getExpertIcon(category.iconName)}
                </div>

                <h3 className="font-display font-extrabold text-slate-950 text-xl mb-3 uppercase tracking-wide">
                  {category.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed mb-6">
                  {category.description}
                </p>

                {/* Scope of expertise list */}
                <div className="space-y-3.5">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Scope of Advisory Support:
                  </h4>
                  <ul className="space-y-2.5">
                    {category.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex gap-2.5 items-start">
                        <CheckCircle2 className="h-4.5 w-4.5 text-[#00A6A6] shrink-0 mt-0.5" />
                        <span className="text-slate-700 text-xs sm:text-sm font-semibold leading-normal">
                          {resp}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="mt-8 pt-5 border-t-2 border-slate-200/60 flex items-center justify-between text-xs text-slate-400 font-bold uppercase tracking-wider">
                <span className="text-[10px] text-[#0F4C81]">Certified Pool</span>
                <span className="text-[10px]">Active Advisory</span>
              </div>
            </div>
          ))}
        </div>

        {/* Core Credentials & Trust Footnote */}
        <div className="mt-12 text-center text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
          *To ensure strict research confidentiality and comply with UK intellectual property safeguards, MedX advisory panels operate under generalized role structures. Individual consultant clinical qualifications are shared directly under NDAs upon custom project matches.
        </div>

      </div>
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import {
  Users,
  CheckCircle2,
  ShieldCheck,
  Loader2,
  Send,
  AlertCircle,
  Clock,
  Sparkles,
} from 'lucide-react';
import {
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { useFirebase } from '../context/FirebaseContext';
import { OperationType, db, handleFirestoreError } from '../firebase';
import { CommunityApplication, PageType } from '../types';

interface MembershipProps {
  setCurrentPage: (page: PageType) => void;
}

const PROFESSIONS = [
  'Doctor / Physician',
  'Clinical Researcher',
  'Medical Student',
  'Resident / Fellow',
  'Nurse / Allied Health',
  'Academic / Faculty',
  'Other',
];

export default function Membership({ setCurrentPage }: MembershipProps) {
  const { user, userProfile } = useFirebase();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [profession, setProfession] = useState(PROFESSIONS[0]);
  const [institution, setInstitution] = useState('');
  const [country, setCountry] = useState('');
  const [researchInterest, setResearchInterest] = useState('');
  const [motivation, setMotivation] = useState('');
  const [agreedToGuidelines, setAgreedToGuidelines] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [myApplications, setMyApplications] = useState<CommunityApplication[]>([]);

  // Pre-fill signed-in user info
  useEffect(() => {
    if (userProfile) {
      setFullName((prev) => prev || userProfile.displayName || '');
      setEmail((prev) => prev || userProfile.email || '');
      setInstitution((prev) => prev || userProfile.institution || '');
      setResearchInterest((prev) => prev || userProfile.specialty || '');
    } else if (user) {
      setFullName((prev) => prev || user.displayName || '');
      setEmail((prev) => prev || user.email || '');
    }
  }, [user, userProfile]);

  // Listen to the user's own community applications when signed in
  useEffect(() => {
    if (!user) {
      setMyApplications([]);
      return;
    }

    const q = query(
      collection(db, 'communityApplications'),
      where('applicantUid', '==', user.uid)
    );

    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: CommunityApplication[] = [];
        snap.forEach((d) =>
          list.push({
            id: d.id,
            ...(d.data() as Omit<CommunityApplication, 'id'>),
          })
        );
        list.sort((a, b) => {
          const ta = (a.createdAt as { seconds?: number })?.seconds || 0;
          const tb = (b.createdAt as { seconds?: number })?.seconds || 0;
          return tb - ta;
        });
        setMyApplications(list);
      },
      (err) =>
        handleFirestoreError(err, OperationType.LIST, 'communityApplications')
    );

    return () => unsub();
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();
    const cleanInstitution = institution.trim();
    const cleanCountry = country.trim();
    const cleanInterest = researchInterest.trim();
    const cleanMotivation = motivation.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (cleanInstitution.length < 2) {
      setErrorMsg('Please enter your hospital, university, or institution.');
      return;
    }
    if (cleanCountry.length < 2) {
      setErrorMsg('Please enter your country.');
      return;
    }
    if (cleanInterest.length < 2) {
      setErrorMsg('Please specify your primary research interest or specialty.');
      return;
    }
    if (!agreedToGuidelines) {
      setErrorMsg('Please agree to the MedX Scientific Ethics & Community Guidelines.');
      return;
    }

    setSubmitting(true);
    const appId = `comm_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    try {
      await setDoc(doc(db, 'communityApplications', appId), {
        fullName: cleanName.slice(0, 120),
        email: cleanEmail.slice(0, 254),
        phone: cleanPhone.slice(0, 40),
        profession: profession.slice(0, 80),
        institution: cleanInstitution.slice(0, 160),
        country: cleanCountry.slice(0, 100),
        researchInterest: cleanInterest.slice(0, 200),
        motivation: cleanMotivation.slice(0, 1500),
        agreedToGuidelines: true,
        applicantUid: user?.emailVerified ? user.uid : '',
        status: 'pending',
        adminUids: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setSubmittedId(appId);
      setPhone('');
      setCountry('');
      setMotivation('');
      setAgreedToGuidelines(false);
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.CREATE,
        `communityApplications/${appId}`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className="bg-[#FAFBFC] min-h-[80vh] pt-36 pb-24 px-4 sm:px-6 lg:px-12 relative overflow-hidden"
      id="community-membership-page"
    >
      {/* Subtle Ambient Background */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#4FA3D1]/10 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3D9A9E]/10 rounded-full blur-3xl pointer-events-none z-0"></div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1E3A5F]/5 border border-[#1E3A5F]/15 text-xs font-bold uppercase tracking-widest text-[#1E3A5F]">
            <Users className="h-3.5 w-3.5 text-[#3D9A9E]" />
            MedX Research Community
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-[#1E3A5F] tracking-tight">
            Join Our Medical Research Community
          </h1>
          <p className="text-sm sm:text-base text-[#7A8A99] max-w-2xl mx-auto leading-relaxed">
            Submit your membership application directly to the MedX Research Center team to collaborate with doctors, clinical investigators, and medical scholars worldwide.
          </p>
        </div>

        {/* Signed-in User's Submitted Applications */}
        {myApplications.length > 0 && (
          <div className="bg-white border border-[#E5E8EB] rounded-2xl p-5 shadow-xs space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F] flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#3D9A9E]" />
              Your Submitted Community Applications
            </div>
            <div className="divide-y divide-[#E5E8EB]">
              {myApplications.map((app) => (
                <div
                  key={app.id}
                  className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-bold text-[#1E3A5F]">{app.profession}</span>
                    <span className="text-[#7A8A99]">
                      {' '}
                      • {app.institution} ({app.researchInterest})
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                      app.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : app.status === 'declined'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Application Card */}
        <div className="bg-white border border-[#E5E8EB] rounded-2xl p-6 sm:p-10 shadow-sm">
          {submittedId ? (
            <div className="py-8 text-center space-y-5 max-w-lg mx-auto">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="font-serif font-bold text-2xl text-[#1E3A5F]">
                Community Application Received
              </h2>
              <p className="text-sm text-[#7A8A99] leading-relaxed">
                Thank you for applying to join the MedX Research Center community. Our administrators have received your application and will review it shortly.
              </p>
              <div className="p-3 rounded-lg bg-[#FAFBFC] border border-[#E5E8EB] text-xs text-[#7A8A99]">
                Reference ID: <span className="font-mono font-bold text-[#1E3A5F]">{submittedId}</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSubmittedId(null)}
                  className="px-5 py-2.5 rounded-lg border border-[#E5E8EB] text-xs font-bold uppercase tracking-wider text-[#2D3436] hover:bg-[#F0F2F5] cursor-pointer"
                >
                  Submit Another Application
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage('portal')}
                  className="px-5 py-2.5 rounded-lg bg-[#1E3A5F] hover:bg-[#162d4b] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Go to Research Portal
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMsg && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2.5">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Dr. Sarah Ahmed"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm text-[#2D3436] focus:outline-none focus:border-[#3D9A9E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@hospital.org"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm text-[#2D3436] focus:outline-none focus:border-[#3D9A9E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                    WhatsApp / Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+44 7000 000000"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm text-[#2D3436] focus:outline-none focus:border-[#3D9A9E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                    Professional Role *
                  </label>
                  <select
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm text-[#2D3436] focus:outline-none focus:border-[#3D9A9E]"
                  >
                    {PROFESSIONS.map((prof) => (
                      <option key={prof} value={prof}>
                        {prof}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                    Hospital / University / Institution *
                  </label>
                  <input
                    type="text"
                    required
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="e.g., NHS Trust / Imperial College"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm text-[#2D3436] focus:outline-none focus:border-[#3D9A9E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                    Country *
                  </label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="e.g., United Kingdom"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm text-[#2D3436] focus:outline-none focus:border-[#3D9A9E]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                    Primary Research Interest / Specialty *
                  </label>
                  <input
                    type="text"
                    required
                    value={researchInterest}
                    onChange={(e) => setResearchInterest(e.target.value)}
                    placeholder="e.g., Cardiology Outcomes, Systematic Reviews, Medical Education"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm text-[#2D3436] focus:outline-none focus:border-[#3D9A9E]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                    Research Goals or How You Would Like to Collaborate
                  </label>
                  <textarea
                    rows={4}
                    value={motivation}
                    onChange={(e) => setMotivation(e.target.value)}
                    placeholder="Share your current research focus, publications, or study ideas..."
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm text-[#2D3436] focus:outline-none focus:border-[#3D9A9E]"
                  />
                </div>
              </div>

              <label className="flex items-start gap-3 p-4 rounded-xl bg-[#FAFBFC] border border-[#E5E8EB] cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedToGuidelines}
                  onChange={(e) => setAgreedToGuidelines(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#3D9A9E]"
                />
                <span className="text-xs text-[#2D3436] leading-relaxed">
                  I confirm that the details provided are accurate and agree to uphold MedX Research Center’s{' '}
                  <strong className="text-[#1E3A5F]">Scientific Integrity & Confidentiality Guidelines</strong>.
                </span>
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-2 text-xs text-[#7A8A99]">
                  <ShieldCheck className="h-4 w-4 text-[#3D9A9E]" />
                  <span>Stored securely in MedX Research Center database</span>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] disabled:opacity-60 text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
                  id="community-submit-btn"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting Application...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Join Our Community
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-[#7A8A99]">
          <Clock className="h-3.5 w-3.5 text-[#3D9A9E]" />
          <span>Applications are reviewed by MedX Research Center administrators.</span>
        </div>
      </div>
    </section>
  );
}

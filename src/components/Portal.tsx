import React, { useEffect, useState } from 'react';
import {
  Shield,
  FlaskConical,
  UserCheck,
  LogOut,
  Mail,
  CheckCircle2,
  Loader2,
  Lock,
} from 'lucide-react';
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  where,
} from 'firebase/firestore';
import { useFirebase } from '../context/FirebaseContext';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  OperationType,
  db,
  handleFirestoreError,
} from '../firebase';
import { CommunityApplication, ResearchProject, UserProfile } from '../types';
import GoogleSignInButton from './GoogleSignInButton';
import AdminPanel from './portal/AdminPanel';
import ProjectWorkspace from './portal/ProjectWorkspace';

type PortalTab = 'projects' | 'admin' | 'profile';

export default function Portal() {
  const {
    user,
    userProfile,
    isAdmin,
    isManager,
    canViewData,
    authReady,
    profileReady,
    gmailConnected,
    authError,
    signInWithGoogle,
    connectGmail,
    getAccessToken,
    updateOwnProfile,
    signOutUser,
  } = useFirebase();

  const [activeTab, setActiveTab] = useState<PortalTab>('projects');
  const [signingIn, setSigningIn] = useState(false);

  // Admin directory state (populated when isAdmin)
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  // Community membership applications (populated when isAdmin)
  const [communityApplications, setCommunityApplications] = useState<CommunityApplication[]>([]);
  // Visible projects state (populated via rule-compliant queries)
  const [projects, setProjects] = useState<ResearchProject[]>([]);

  // Profile editor state
  const [displayName, setDisplayName] = useState('');
  const [institution, setInstitution] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    if (userProfile) {
      setDisplayName(userProfile.displayName || '');
      setInstitution(userProfile.institution || '');
      setSpecialty(userProfile.specialty || '');
    }
  }, [userProfile]);

  // Subscribe to users list (for Admins & Managers)
  useEffect(() => {
    if (!user || !isAdmin) {
      setAllUsers([]);
      return;
    }

    const isPrimary =
      (user.email || '').trim().toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL;
    const usersCol = collection(db, 'users');
    const q = isPrimary
      ? query(usersCol)
      : query(usersCol, where('managedByAdminIds', 'array-contains', user.uid));

    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: UserProfile[] = [];
        snap.forEach((d) => list.push(d.data() as UserProfile));
        list.sort((a, b) => a.displayName.localeCompare(b.displayName));
        setAllUsers(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'users')
    );

    return () => unsub();
  }, [user, isAdmin]);

  // Subscribe to community membership applications (for Admins)
  useEffect(() => {
    if (!user || !isAdmin) {
      setCommunityApplications([]);
      return;
    }

    const isPrimary =
      (user.email || '').trim().toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL;
    const appsCol = collection(db, 'communityApplications');
    const q = isPrimary
      ? query(appsCol, orderBy('createdAt', 'desc'))
      : query(appsCol, where('adminUids', 'array-contains', user.uid));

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
        setCommunityApplications(list);
      },
      (err) =>
        handleFirestoreError(err, OperationType.LIST, 'communityApplications')
    );

    return () => unsub();
  }, [user, isAdmin]);

  // Subscribe to visible research projects
  useEffect(() => {
    if (!user) {
      setProjects([]);
      return;
    }

    const normalizedEmail = (user.email || '').trim().toLowerCase();
    const isPrimary = normalizedEmail === BOOTSTRAPPED_ADMIN_EMAIL;
    const projCol = collection(db, 'projects');
    const merged = new Map<string, ResearchProject>();

    const syncList = () => {
      const list = Array.from(merged.values()).sort((a, b) => {
        const ta = (a.updatedAt as { seconds?: number })?.seconds || 0;
        const tb = (b.updatedAt as { seconds?: number })?.seconds || 0;
        return tb - ta;
      });
      setProjects(list);
    };

    const unsubs: (() => void)[] = [];

    if (isPrimary) {
      unsubs.push(
        onSnapshot(
          query(projCol, orderBy('createdAt', 'desc')),
          (snap) => {
            merged.clear();
            snap.forEach((d) =>
              merged.set(d.id, {
                id: d.id,
                ...(d.data() as Omit<ResearchProject, 'id'>),
              })
            );
            syncList();
          },
          (err) => handleFirestoreError(err, OperationType.LIST, 'projects')
        )
      );
    } else {
      const queries = [
        query(projCol, where('managerId', '==', user.uid)),
        query(projCol, where('createdBy', '==', user.uid)),
        query(projCol, where('adminUids', 'array-contains', user.uid)),
        query(projCol, where('participantUids', 'array-contains', user.uid)),
        query(projCol, where('dataViewerUids', 'array-contains', user.uid)),
        query(projCol, where('participantEmails', 'array-contains', normalizedEmail)),
      ];

      for (const q of queries) {
        unsubs.push(
          onSnapshot(
            q,
            (snap) => {
              snap.forEach((d) =>
                merged.set(d.id, {
                  id: d.id,
                  ...(d.data() as Omit<ResearchProject, 'id'>),
                })
              );
              syncList();
            },
            (err) => handleFirestoreError(err, OperationType.LIST, 'projects')
          )
        );
      }
    }

    return () => {
      unsubs.forEach((u) => u());
    };
  }, [user]);

  const handleGoogleLogin = async () => {
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } finally {
      setSigningIn(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) return;
    setSavingProfile(true);
    setProfileSaved(false);
    try {
      await updateOwnProfile({
        displayName,
        institution,
        specialty,
      });
      setProfileSaved(true);
    } finally {
      setSavingProfile(false);
    }
  };

  if (!authReady || (user && !profileReady)) {
    return (
      <div className="min-h-[70vh] pt-36 pb-20 flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm font-semibold text-[#1E3A5F]">
          <Loader2 className="h-5 w-5 animate-spin text-[#3D9A9E]" />
          Loading Research Portal...
        </div>
      </div>
    );
  }

  // Unauthenticated Sign-Up / Sign-In Screen
  if (!user) {
    return (
      <section className="pt-36 pb-24 px-6 bg-[#FAFBFC] min-h-[80vh] flex items-center">
        <div className="max-w-3xl mx-auto w-full bg-white border border-[#E5E8EB] rounded-2xl p-8 sm:p-12 shadow-sm text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E3A5F]/5 border border-[#1E3A5F]/15 text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">
            <Lock className="h-3.5 w-3.5 text-[#3D9A9E]" />
            MedX Research Portal
          </div>

          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[#1E3A5F]">
            Research Project & Collaboration Portal
          </h1>

          <p className="text-sm sm:text-base text-[#7A8A99] max-w-xl mx-auto leading-relaxed">
            Sign up or log in with your Google account to access assigned research projects, track study phases, manage team roles, and receive email project updates.
          </p>

          {authError && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 max-w-md mx-auto">
              {authError}
            </div>
          )}

          <div className="pt-2 flex justify-center">
            <GoogleSignInButton
              onClick={handleGoogleLogin}
              disabled={signingIn}
              label={signingIn ? 'Signing in...' : 'Sign in with Google'}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#E5E8EB] text-left text-xs">
            <div className="p-4 rounded-xl bg-[#FAFBFC] border border-[#E5E8EB] space-y-1">
              <div className="font-bold text-[#1E3A5F]">1. Researcher Sign-Up</div>
              <p className="text-[#7A8A99]">
                New accounts register securely and appear for administrator role or data-access assignment.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAFBFC] border border-[#E5E8EB] space-y-1">
              <div className="font-bold text-[#1E3A5F]">2. Managers & Phases</div>
              <p className="text-[#7A8A99]">
                Admins and Managers create research studies, author project phases, and enroll participants.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAFBFC] border border-[#E5E8EB] space-y-1">
              <div className="font-bold text-[#1E3A5F]">3. Email Updates</div>
              <p className="text-[#7A8A99]">
                Managers and Admins send verified Gmail notifications to project participants on milestone updates.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-36 pb-24 px-4 sm:px-6 lg:px-12 bg-[#FAFBFC] min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Portal Top Identity Bar */}
        <div className="bg-[#1E3A5F] text-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-serif font-bold text-xl">
                {userProfile?.displayName || user.displayName || user.email}
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-[#3D9A9E] text-white text-[10px] font-bold uppercase tracking-wider">
                {isAdmin ? 'Admin' : isManager ? 'Manager' : canViewData ? 'Data Viewer' : 'Member'}
              </span>
              {isManager && (
                <span
                  className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                    gmailConnected
                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                      : 'bg-white/10 text-slate-200 border border-white/20'
                  }`}
                >
                  {gmailConnected ? 'Gmail Ready' : 'Gmail Not Connected'}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-300">{user.email}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isManager && !gmailConnected && (
              <button
                type="button"
                onClick={() => connectGmail()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#4FA3D1] hover:bg-[#3e8fb9] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5" />
                Connect Gmail
              </button>
            )}
            <button
              type="button"
              onClick={signOutUser}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#E5E8EB] pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'projects'
                ? 'bg-[#1E3A5F] text-white'
                : 'bg-white border border-[#E5E8EB] text-[#2D3436] hover:bg-[#F0F2F5]'
            }`}
          >
            <FlaskConical className="h-4 w-4" />
            Research Projects ({projects.length})
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setActiveTab('admin')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'admin'
                  ? 'bg-[#1E3A5F] text-white'
                  : 'bg-white border border-[#E5E8EB] text-[#2D3436] hover:bg-[#F0F2F5]'
              }`}
            >
              <Shield className="h-4 w-4" />
              Admin & Roles ({allUsers.length})
            </button>
          )}

          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-[#1E3A5F] text-white'
                : 'bg-white border border-[#E5E8EB] text-[#2D3436] hover:bg-[#F0F2F5]'
            }`}
          >
            <UserCheck className="h-4 w-4" />
            My Account Profile
          </button>
        </div>

        {/* Tab Views */}
        {activeTab === 'projects' && (
          <ProjectWorkspace
            currentUserUid={user.uid}
            currentUserEmail={user.email || ''}
            currentUserName={userProfile?.displayName || user.displayName || 'MedX Lead'}
            isAdmin={isAdmin}
            isManager={isManager}
            canViewData={canViewData}
            users={allUsers}
            projects={projects}
            gmailConnected={gmailConnected}
            getAccessToken={getAccessToken}
            onConnectGmail={connectGmail}
          />
        )}

        {activeTab === 'admin' && isAdmin && (
          <AdminPanel
            currentUserUid={user.uid}
            currentUserEmail={user.email || ''}
            users={allUsers}
            projects={projects}
            applications={communityApplications}
          />
        )}

        {activeTab === 'profile' && (
          <div className="bg-white border border-[#E5E8EB] rounded-2xl p-6 sm:p-8 shadow-xs max-w-2xl space-y-5">
            <div>
              <h2 className="font-serif font-bold text-2xl text-[#1E3A5F]">
                Researcher Profile Settings
              </h2>
              <p className="text-xs text-[#7A8A99] mt-1">
                Update your name, institution, and medical specialty displayed to administrators and project leads.
              </p>
            </div>

            {profileSaved && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                Profile updated successfully.
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1">
                  Institution / Hospital
                </label>
                <input
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="e.g., NHS Trust / University Hospital"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1">
                  Medical Specialty / Role
                </label>
                <input
                  type="text"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  placeholder="e.g., Cardiology Registrar / Clinical Researcher"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] text-white text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-60"
              >
                {savingProfile && <Loader2 className="h-4 w-4 animate-spin" />}
                Save Profile
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import {
  Shield,
  Users,
  Eye,
  EyeOff,
  Search,
  CheckCircle2,
  FolderLock,
  Loader2,
  RefreshCw,
  UserPlus,
  XCircle,
  Trash2,
} from 'lucide-react';
import {
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  OperationType,
  db,
  handleFirestoreError,
} from '../../firebase';
import {
  CommunityApplication,
  CommunityApplicationStatus,
  ResearchProject,
  UserProfile,
  UserRole,
} from '../../types';

interface AdminPanelProps {
  currentUserUid: string;
  currentUserEmail: string;
  users: UserProfile[];
  projects: ResearchProject[];
  applications: CommunityApplication[];
}

export default function AdminPanel({
  currentUserUid,
  currentUserEmail,
  users,
  projects,
  applications,
}: AdminPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [busyUid, setBusyUid] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [expandedDataUid, setExpandedDataUid] = useState<string | null>(null);
  const [syncingAdmins, setSyncingAdmins] = useState(false);

  const isPrimaryAdmin =
    currentUserEmail.trim().toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL;

  const adminUidsList = Array.from(
    new Set(
      users
        .filter((u) => u.role === 'admin')
        .map((u) => u.uid)
    )
  ).slice(0, 10);

  const filteredUsers = users.filter((u) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      u.displayName.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q) ||
      (u.institution || '').toLowerCase().includes(q)
    );
  });

  const handleRoleChange = async (targetUser: UserProfile, newRole: UserRole) => {
    if (
      targetUser.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL &&
      newRole !== 'admin'
    ) {
      setStatusMessage('The primary administrator account cannot be demoted.');
      return;
    }

    setBusyUid(targetUser.uid);
    setStatusMessage(null);

    try {
      const nextAdminUids =
        newRole === 'admin'
          ? Array.from(new Set([...adminUidsList, targetUser.uid])).slice(0, 10)
          : adminUidsList.filter((id) => id !== targetUser.uid);

      // 1. Update /admins/{uid} authoritative record
      if (newRole === 'admin') {
        await setDoc(doc(db, 'admins', targetUser.uid), {
          uid: targetUser.uid,
          email: targetUser.email.toLowerCase(),
          grantedBy: currentUserUid,
          createdAt: serverTimestamp(),
        });
      } else if (targetUser.role === 'admin' && targetUser.uid !== currentUserUid) {
        await deleteDoc(doc(db, 'admins', targetUser.uid));
      }

      // 2. Update /users/{uid} role & data visibility
      const nextCanViewData = newRole === 'admin' || newRole === 'manager' ? true : targetUser.canViewData;
      await updateDoc(doc(db, 'users', targetUser.uid), {
        role: newRole,
        canViewData: nextCanViewData,
        managedByAdminIds: nextAdminUids,
        updatedAt: serverTimestamp(),
      });

      // 3. Sync admin visibility across existing users & projects
      for (const proj of projects) {
        await updateDoc(doc(db, 'projects', proj.id), {
          adminUids: nextAdminUids,
          updatedAt: serverTimestamp(),
        });
      }

      if (newRole === 'admin') {
        for (const u of users) {
          if (u.uid !== targetUser.uid) {
            const merged = Array.from(
              new Set([...(u.managedByAdminIds || []), targetUser.uid])
            ).slice(0, 10);
            await updateDoc(doc(db, 'users', u.uid), {
              managedByAdminIds: merged,
              updatedAt: serverTimestamp(),
            });
          }
        }
      }

      setStatusMessage(
        `Updated ${targetUser.displayName}'s role to ${newRole.toUpperCase()}.`
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${targetUser.uid}`);
    } finally {
      setBusyUid(null);
    }
  };

  const handleToggleDataAccess = async (targetUser: UserProfile) => {
    setBusyUid(targetUser.uid);
    setStatusMessage(null);
    const nextValue = !targetUser.canViewData;

    try {
      await updateDoc(doc(db, 'users', targetUser.uid), {
        canViewData: nextValue,
        updatedAt: serverTimestamp(),
      });

      // Sync dataViewerUids across projects when granting or revoking data access
      for (const proj of projects) {
        const currentlyIncluded = proj.dataViewerUids?.includes(targetUser.uid);
        if (nextValue && !currentlyIncluded) {
          await updateDoc(doc(db, 'projects', proj.id), {
            dataViewerUids: Array.from(
              new Set([...(proj.dataViewerUids || []), targetUser.uid])
            ).slice(0, 50),
            updatedAt: serverTimestamp(),
          });
        } else if (!nextValue && currentlyIncluded) {
          await updateDoc(doc(db, 'projects', proj.id), {
            dataViewerUids: proj.dataViewerUids.filter((id) => id !== targetUser.uid),
            updatedAt: serverTimestamp(),
          });
        }
      }

      setStatusMessage(
        `${nextValue ? 'Granted' : 'Revoked'} data-viewing permission for ${targetUser.displayName}.`
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${targetUser.uid}`);
    } finally {
      setBusyUid(null);
    }
  };

  const handleToggleProjectDataAccess = async (
    targetUser: UserProfile,
    project: ResearchProject
  ) => {
    setBusyUid(targetUser.uid);
    setStatusMessage(null);

    try {
      const hasAccess = project.dataViewerUids?.includes(targetUser.uid);
      const nextViewers = hasAccess
        ? project.dataViewerUids.filter((id) => id !== targetUser.uid)
        : Array.from(new Set([...(project.dataViewerUids || []), targetUser.uid])).slice(0, 50);

      await updateDoc(doc(db, 'projects', project.id), {
        dataViewerUids: nextViewers,
        updatedAt: serverTimestamp(),
      });

      if (!hasAccess && !targetUser.canViewData) {
        await updateDoc(doc(db, 'users', targetUser.uid), {
          canViewData: true,
          updatedAt: serverTimestamp(),
        });
      }

      setStatusMessage(
        `${hasAccess ? 'Removed' : 'Granted'} "${project.title}" data access for ${targetUser.displayName}.`
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `projects/${project.id}`);
    } finally {
      setBusyUid(null);
    }
  };

  const handleSyncMultiAdminRoster = async () => {
    setSyncingAdmins(true);
    setStatusMessage(null);
    try {
      for (const u of users) {
        await updateDoc(doc(db, 'users', u.uid), {
          managedByAdminIds: adminUidsList,
          updatedAt: serverTimestamp(),
        });
      }
      for (const proj of projects) {
        await updateDoc(doc(db, 'projects', proj.id), {
          adminUids: adminUidsList,
          updatedAt: serverTimestamp(),
        });
      }
      for (const app of applications) {
        await updateDoc(doc(db, 'communityApplications', app.id), {
          adminUids: adminUidsList,
          updatedAt: serverTimestamp(),
        });
      }
      setStatusMessage('Synchronized multi-admin access across all user accounts, projects, and community applications.');
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, 'users');
    } finally {
      setSyncingAdmins(false);
    }
  };

  const handleApplicationStatus = async (
    application: CommunityApplication,
    nextStatus: CommunityApplicationStatus
  ) => {
    setBusyUid(application.id);
    setStatusMessage(null);
    try {
      await updateDoc(doc(db, 'communityApplications', application.id), {
        status: nextStatus,
        adminUids: adminUidsList,
        updatedAt: serverTimestamp(),
      });
      setStatusMessage(
        `Marked ${application.fullName}'s community application as ${nextStatus.toUpperCase()}.`
      );
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.UPDATE,
        `communityApplications/${application.id}`
      );
    } finally {
      setBusyUid(null);
    }
  };

  const handleDeleteApplication = async (application: CommunityApplication) => {
    setBusyUid(application.id);
    setStatusMessage(null);
    try {
      await deleteDoc(doc(db, 'communityApplications', application.id));
      setStatusMessage(`Deleted community application from ${application.fullName}.`);
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.DELETE,
        `communityApplications/${application.id}`
      );
    } finally {
      setBusyUid(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-[#E5E8EB] rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3D9A9E]">
            <Shield className="h-4 w-4" />
            Administrator Control Panel
          </div>
          <h2 className="font-serif font-bold text-2xl text-[#1E3A5F]">
            User Roles, Managers & Data Access Rights
          </h2>
          <p className="text-sm text-[#7A8A99]">
            Assign Manager or Admin accounts and control which users have permission to view research project data.
          </p>
        </div>

        {isPrimaryAdmin && (
          <button
            type="button"
            onClick={handleSyncMultiAdminRoster}
            disabled={syncingAdmins}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#1E3A5F]/20 bg-[#FAFBFC] hover:bg-[#F0F2F5] text-xs font-bold uppercase tracking-wider text-[#1E3A5F] transition-colors cursor-pointer shrink-0"
          >
            {syncingAdmins ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            Sync Multi-Admin Roster
          </button>
        )}
      </div>

      {statusMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-2.5">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Search & Summary */}
      <div className="bg-white border border-[#E5E8EB] rounded-2xl p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1E3A5F]">
            <Users className="h-4 w-4 text-[#3D9A9E]" />
            <span>Registered Accounts ({users.length})</span>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-[#7A8A99] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, email, or role..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm text-[#2D3436] focus:outline-none focus:border-[#4FA3D1]"
            />
          </div>
        </div>

        {/* Users List */}
        {filteredUsers.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#7A8A99]">
            No registered user accounts match your search.
          </div>
        ) : (
          <div className="divide-y divide-[#E5E8EB] border border-[#E5E8EB] rounded-xl overflow-hidden">
            {filteredUsers.map((u) => {
              const isBusy = busyUid === u.uid;
              const isSelfPrimary =
                u.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL;
              const isDataExpanded = expandedDataUid === u.uid;

              return (
                <div key={u.uid} className="p-4 bg-white hover:bg-[#FAFBFC] transition-colors space-y-3">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-[#1E3A5F]">
                          {u.displayName}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                            u.role === 'admin'
                              ? 'bg-[#1E3A5F] text-white'
                              : u.role === 'manager'
                              ? 'bg-[#3D9A9E] text-white'
                              : 'bg-[#F0F2F5] text-[#2D3436]'
                          }`}
                        >
                          {u.role}
                        </span>
                        {u.canViewData && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800">
                            Data Access Enabled
                          </span>
                        )}
                        {isSelfPrimary && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800">
                            Primary Admin
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[#7A8A99]">
                        {u.email}
                        {u.institution ? ` • ${u.institution}` : ''}
                        {u.specialty ? ` • ${u.specialty}` : ''}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {/* Role Selector */}
                      <label className="flex items-center gap-1.5 text-xs font-semibold text-[#2D3436]">
                        <span className="text-[#7A8A99]">Role:</span>
                        <select
                          value={u.role}
                          disabled={isBusy || isSelfPrimary}
                          onChange={(e) =>
                            handleRoleChange(u, e.target.value as UserRole)
                          }
                          className="px-2.5 py-1.5 rounded-lg border border-[#E5E8EB] bg-white text-xs font-bold text-[#1E3A5F] focus:outline-none focus:border-[#4FA3D1] disabled:opacity-60"
                        >
                          <option value="member">Member</option>
                          <option value="manager">Manager</option>
                          <option value="admin">Admin</option>
                        </select>
                      </label>

                      {/* Data Access Toggle */}
                      <button
                        type="button"
                        disabled={isBusy || u.role === 'admin'}
                        onClick={() => handleToggleDataAccess(u)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                          u.canViewData
                            ? 'bg-emerald-50 border border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                            : 'bg-[#FAFBFC] border border-[#E5E8EB] text-[#7A8A99] hover:text-[#1E3A5F]'
                        }`}
                      >
                        {u.canViewData ? (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            Can See Data
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            No Data Access
                          </>
                        )}
                      </button>

                      {/* Granular Project Data Access Button */}
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedDataUid(isDataExpanded ? null : u.uid)
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#4FA3D1]/40 text-[#1E3A5F] hover:bg-[#4FA3D1]/10 text-xs font-bold transition-colors cursor-pointer"
                      >
                        <FolderLock className="h-3.5 w-3.5 text-[#4FA3D1]" />
                        Project Data Rights
                      </button>

                      {isBusy && <Loader2 className="h-4 w-4 animate-spin text-[#3D9A9E]" />}
                    </div>
                  </div>

                  {/* Expanded Project-Level Data Access Matrix */}
                  {isDataExpanded && (
                    <div className="mt-3 pt-3 border-t border-[#E5E8EB] bg-[#FAFBFC] rounded-xl p-4 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">
                        Grant Project Data Visibility for {u.displayName}
                      </div>
                      {projects.length === 0 ? (
                        <p className="text-xs text-[#7A8A99]">
                          No research projects created yet. Create a project first to grant data access.
                        </p>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                          {projects.map((proj) => {
                            const granted = proj.dataViewerUids?.includes(u.uid);
                            return (
                              <label
                                key={proj.id}
                                className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#E5E8EB] cursor-pointer hover:border-[#4FA3D1]"
                              >
                                <span className="text-xs font-semibold text-[#2D3436] truncate">
                                  {proj.title}
                                </span>
                                <input
                                  type="checkbox"
                                  checked={Boolean(granted)}
                                  disabled={isBusy}
                                  onChange={() =>
                                    handleToggleProjectDataAccess(u, proj)
                                  }
                                  className="h-4 w-4 accent-[#3D9A9E]"
                                />
                              </label>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Community Membership Applications */}
      <div className="bg-white border border-[#E5E8EB] rounded-2xl p-6 shadow-xs space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1E3A5F]">
            <UserPlus className="h-4 w-4 text-[#3D9A9E]" />
            <span>Community Membership Applications ({applications.length})</span>
          </div>
        </div>

        {applications.length === 0 ? (
          <div className="py-8 text-center text-sm text-[#7A8A99]">
            No community membership applications have been submitted yet.
          </div>
        ) : (
          <div className="divide-y divide-[#E5E8EB] border border-[#E5E8EB] rounded-xl overflow-hidden">
            {applications.map((app) => {
              const isBusy = busyUid === app.id;
              return (
                <div
                  key={app.id}
                  className="p-4 bg-white hover:bg-[#FAFBFC] transition-colors space-y-2.5"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-[#1E3A5F]">
                          {app.fullName}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#4FA3D1]/10 text-[#1E3A5F]">
                          {app.profession}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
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
                      <div className="text-xs text-[#7A8A99]">
                        {app.email}
                        {app.phone ? ` • ${app.phone}` : ''}
                        {` • ${app.institution}, ${app.country}`}
                      </div>
                      <div className="text-xs text-[#2D3436]">
                        <strong className="text-[#1E3A5F]">Research Interest:</strong>{' '}
                        {app.researchInterest}
                      </div>
                      {app.motivation && (
                        <p className="text-xs text-[#7A8A99] italic">
                          “{app.motivation}”
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={isBusy || app.status === 'approved'}
                        onClick={() => handleApplicationStatus(app, 'approved')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Approve
                      </button>
                      <button
                        type="button"
                        disabled={isBusy || app.status === 'declined'}
                        onClick={() => handleApplicationStatus(app, 'declined')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 disabled:opacity-40 text-rose-700 text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Decline
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleDeleteApplication(app)}
                        className="p-1.5 rounded-lg text-[#7A8A99] hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Delete application"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

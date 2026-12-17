import React, { useEffect, useState } from 'react';
import {
  FolderPlus,
  FlaskConical,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  CircleDot,
  Users,
  Mail,
  Send,
  Edit3,
  ArrowLeft,
  Loader2,
  UserPlus,
  AlertCircle,
  Calendar,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  OperationType,
  db,
  handleFirestoreError,
} from '../../firebase';
import {
  ProjectParticipant,
  ProjectPhase,
  ProjectPhaseStatus,
  ProjectStatus,
  ProjectUpdate,
  ResearchProject,
  UpdateEmailStatus,
  UserProfile,
} from '../../types';
import { sendProjectUpdateEmail } from '../../utils/gmail';
import EmailConfirmModal from './EmailConfirmModal';

interface ProjectWorkspaceProps {
  currentUserUid: string;
  currentUserEmail: string;
  currentUserName: string;
  isAdmin: boolean;
  isManager: boolean;
  canViewData: boolean;
  users: UserProfile[];
  projects: ResearchProject[];
  gmailConnected: boolean;
  getAccessToken: () => string | null;
  onConnectGmail: () => Promise<string | null>;
}

const PROJECT_CATEGORIES = [
  'Clinical Trial',
  'Systematic Review & Meta-Analysis',
  'Observational Study',
  'Case Report / Case Series',
  'Medical Thesis / Dissertation',
  'Grant Proposal',
  'Manuscript Publication',
];

const PROJECT_ROLES = [
  'Principal Investigator',
  'Co-Investigator',
  'Clinical Researcher',
  'Biostatistician',
  'Medical Writer',
  'Reviewer',
  'Observer',
];

function createEmptyPhase(index: number): ProjectPhase {
  return {
    id: `phase_${Date.now()}_${index}`,
    title: '',
    description: '',
    status: 'pending',
    dueDate: '',
    notes: '',
  };
}

export default function ProjectWorkspace({
  currentUserUid,
  currentUserEmail,
  currentUserName,
  isAdmin,
  isManager,
  canViewData,
  users,
  projects,
  gmailConnected,
  getAccessToken,
  onConnectGmail,
}: ProjectWorkspaceProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ResearchProject | null>(null);

  // Project form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(PROJECT_CATEGORIES[0]);
  const [status, setStatus] = useState<ProjectStatus>('planning');
  const [summary, setSummary] = useState('');
  const [assignedManagerUid, setAssignedManagerUid] = useState(currentUserUid);
  const [phases, setPhases] = useState<ProjectPhase[]>([
    {
      id: 'phase_1',
      title: 'Phase 1: Literature Review & Study Protocol',
      description: 'Define clinical objectives, inclusion criteria, and ethical protocol.',
      status: 'in_progress',
      dueDate: '',
      notes: '',
    },
    {
      id: 'phase_2',
      title: 'Phase 2: Data Collection & Statistical Analysis',
      description: 'Gather patient/trial datasets and perform biostatistical modeling.',
      status: 'pending',
      dueDate: '',
      notes: '',
    },
    {
      id: 'phase_3',
      title: 'Phase 3: Manuscript Drafting & Journal Submission',
      description: 'Prepare manuscript, peer review simulation, and submit to target journal.',
      status: 'pending',
      dueDate: '',
      notes: '',
    },
  ]);

  const [savingProject, setSavingProject] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Selected project subcollections
  const [participants, setParticipants] = useState<ProjectParticipant[]>([]);
  const [updates, setUpdates] = useState<ProjectUpdate[]>([]);

  // Participant form
  const [participantName, setParticipantName] = useState('');
  const [participantEmail, setParticipantEmail] = useState('');
  const [participantRole, setParticipantRole] = useState(PROJECT_ROLES[2]);
  const [participantNotify, setParticipantNotify] = useState(true);
  const [addingParticipant, setAddingParticipant] = useState(false);

  // Update & email notification form
  const [updateSubject, setUpdateSubject] = useState('');
  const [updatePhaseTitle, setUpdatePhaseTitle] = useState('');
  const [updateMessage, setUpdateMessage] = useState('');
  const [selectedRecipientEmails, setSelectedRecipientEmails] = useState<string[]>([]);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);

  const selectedProject = projects.find((p) => p.id === selectedProjectId) || null;
  const normalizedCurrentEmail = currentUserEmail.trim().toLowerCase();
  const isPrimaryAdmin = normalizedCurrentEmail === BOOTSTRAPPED_ADMIN_EMAIL;

  const canEditSelectedProject = Boolean(
    selectedProject &&
      (isAdmin ||
        (isManager &&
          selectedProject.status !== 'completed' &&
          (selectedProject.managerId === currentUserUid ||
            selectedProject.createdBy === currentUserUid)))
  );

  // Subscribe to participants and updates when a project is selected
  useEffect(() => {
    if (!selectedProject) {
      setParticipants([]);
      setUpdates([]);
      return;
    }

    const partPath = `projects/${selectedProject.id}/participants`;
    const updPath = `projects/${selectedProject.id}/updates`;
    const partCol = collection(db, 'projects', selectedProject.id, 'participants');
    const updCol = collection(db, 'projects', selectedProject.id, 'updates');

    const mergedParticipants = new Map<string, ProjectParticipant>();
    const mergedUpdates = new Map<string, ProjectUpdate>();

    const syncParticipants = () => {
      const list = Array.from(mergedParticipants.values());
      setParticipants(list);
      setSelectedRecipientEmails(
        list.filter((p) => p.notifyByEmail).map((p) => p.email)
      );
    };

    const syncUpdates = () => {
      const list = Array.from(mergedUpdates.values()).sort((a, b) => {
        const ta = (a.createdAt as { seconds?: number })?.seconds || 0;
        const tb = (b.createdAt as { seconds?: number })?.seconds || 0;
        return tb - ta;
      });
      setUpdates(list);
    };

    const unsubscribers: (() => void)[] = [];

    if (isPrimaryAdmin) {
      unsubscribers.push(
        onSnapshot(
          partCol,
          (snap) => {
            mergedParticipants.clear();
            snap.forEach((d) =>
              mergedParticipants.set(d.id, { id: d.id, ...(d.data() as Omit<ProjectParticipant, 'id'>) })
            );
            syncParticipants();
          },
          (err) => handleFirestoreError(err, OperationType.LIST, partPath)
        ),
        onSnapshot(
          updCol,
          (snap) => {
            mergedUpdates.clear();
            snap.forEach((d) =>
              mergedUpdates.set(d.id, { id: d.id, ...(d.data() as Omit<ProjectUpdate, 'id'>) })
            );
            syncUpdates();
          },
          (err) => handleFirestoreError(err, OperationType.LIST, updPath)
        )
      );
    } else {
      const partUidQ = query(partCol, where('visibleToUids', 'array-contains', currentUserUid));
      const partEmailQ = query(partCol, where('email', '==', normalizedCurrentEmail));
      const updUidQ = query(updCol, where('visibleToUids', 'array-contains', currentUserUid));
      const updEmailQ = query(updCol, where('visibleToEmails', 'array-contains', normalizedCurrentEmail));

      unsubscribers.push(
        onSnapshot(
          partUidQ,
          (snap) => {
            snap.forEach((d) =>
              mergedParticipants.set(d.id, { id: d.id, ...(d.data() as Omit<ProjectParticipant, 'id'>) })
            );
            syncParticipants();
          },
          (err) => handleFirestoreError(err, OperationType.LIST, partPath)
        ),
        onSnapshot(
          partEmailQ,
          (snap) => {
            snap.forEach((d) =>
              mergedParticipants.set(d.id, { id: d.id, ...(d.data() as Omit<ProjectParticipant, 'id'>) })
            );
            syncParticipants();
          },
          (err) => handleFirestoreError(err, OperationType.LIST, partPath)
        ),
        onSnapshot(
          updUidQ,
          (snap) => {
            snap.forEach((d) =>
              mergedUpdates.set(d.id, { id: d.id, ...(d.data() as Omit<ProjectUpdate, 'id'>) })
            );
            syncUpdates();
          },
          (err) => handleFirestoreError(err, OperationType.LIST, updPath)
        ),
        onSnapshot(
          updEmailQ,
          (snap) => {
            snap.forEach((d) =>
              mergedUpdates.set(d.id, { id: d.id, ...(d.data() as Omit<ProjectUpdate, 'id'>) })
            );
            syncUpdates();
          },
          (err) => handleFirestoreError(err, OperationType.LIST, updPath)
        )
      );
    }

    return () => {
      unsubscribers.forEach((u) => u());
    };
  }, [selectedProject?.id, currentUserUid, normalizedCurrentEmail, isPrimaryAdmin]);

  const openCreateEditor = () => {
    setEditingProject(null);
    setTitle('');
    setCategory(PROJECT_CATEGORIES[0]);
    setStatus('planning');
    setSummary('');
    setAssignedManagerUid(currentUserUid);
    setPhases([
      {
        id: `phase_${Date.now()}_1`,
        title: 'Phase 1: Study Design & Protocol',
        description: 'Define research questions, eligibility criteria, and IRB/ethics preparation.',
        status: 'in_progress',
        dueDate: '',
        notes: '',
      },
      {
        id: `phase_${Date.now()}_2`,
        title: 'Phase 2: Data Collection & Analysis',
        description: 'Extract variables and conduct biostatistical tests.',
        status: 'pending',
        dueDate: '',
        notes: '',
      },
      {
        id: `phase_${Date.now()}_3`,
        title: 'Phase 3: Manuscript Writing & Submission',
        description: 'Draft manuscript, co-author review, and submit to target peer-reviewed journal.',
        status: 'pending',
        dueDate: '',
        notes: '',
      },
    ]);
    setIsEditorOpen(true);
    setFeedback(null);
  };

  const openEditEditor = (proj: ResearchProject) => {
    setEditingProject(proj);
    setTitle(proj.title);
    setCategory(proj.category);
    setStatus(proj.status);
    setSummary(proj.summary);
    setAssignedManagerUid(proj.managerId);
    setPhases(proj.phases.length > 0 ? proj.phases : [createEmptyPhase(1)]);
    setIsEditorOpen(true);
    setFeedback(null);
  };

  const handlePhaseChange = (
    idx: number,
    field: keyof ProjectPhase,
    value: string
  ) => {
    setPhases((prev) =>
      prev.map((ph, i) => (i === idx ? { ...ph, [field]: value } : ph))
    );
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || title.trim().length < 3) {
      setFeedback({ type: 'error', text: 'Project title must be at least 3 characters.' });
      return;
    }

    const cleanedPhases: ProjectPhase[] = phases
      .filter((p) => p.title.trim().length > 0)
      .slice(0, 20)
      .map((p, idx) => ({
        id: (p.id || `phase_${idx + 1}`).slice(0, 64),
        title: p.title.trim().slice(0, 150),
        description: (p.description || '').trim().slice(0, 1000),
        status: (p.status || 'pending') as ProjectPhaseStatus,
        dueDate: (p.dueDate || '').trim().slice(0, 40),
        notes: (p.notes || '').trim().slice(0, 1000),
      }));

    setSavingProject(true);
    setFeedback(null);

    try {
      const selectedManager = users.find((u) => u.uid === assignedManagerUid);
      const managerUid = selectedManager?.uid || currentUserUid;
      const managerEmail = (selectedManager?.email || normalizedCurrentEmail).toLowerCase();

      const adminUids = Array.from(
        new Set([
          ...users.filter((u) => u.role === 'admin').map((u) => u.uid),
          ...(isAdmin ? [currentUserUid] : []),
        ])
      ).slice(0, 10);

      if (editingProject) {
        const updatePayload: Record<string, unknown> = {
          title: title.trim().slice(0, 200),
          category: category.trim().slice(0, 100),
          status,
          summary: summary.trim().slice(0, 3000),
          phases: cleanedPhases,
          updatedAt: serverTimestamp(),
        };

        if (isAdmin) {
          updatePayload.managerId = managerUid;
          updatePayload.managerEmail = managerEmail;
          updatePayload.adminUids = adminUids;
        }

        await updateDoc(doc(db, 'projects', editingProject.id), updatePayload);
        setFeedback({ type: 'success', text: 'Research project updated successfully.' });
        setIsEditorOpen(false);
      } else {
        const newProjectId = `proj_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        await setDoc(doc(db, 'projects', newProjectId), {
          title: title.trim().slice(0, 200),
          summary: summary.trim().slice(0, 3000),
          category: category.trim().slice(0, 100),
          status,
          createdBy: currentUserUid,
          createdByEmail: normalizedCurrentEmail,
          managerId: managerUid,
          managerEmail,
          phases: cleanedPhases,
          adminUids,
          participantUids: [],
          participantEmails: [],
          dataViewerUids: [],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setFeedback({ type: 'success', text: 'Research project created successfully.' });
        setIsEditorOpen(false);
        setSelectedProjectId(newProjectId);
      }
    } catch (error) {
      handleFirestoreError(
        error,
        editingProject ? OperationType.UPDATE : OperationType.CREATE,
        editingProject ? `projects/${editingProject.id}` : 'projects'
      );
    } finally {
      setSavingProject(false);
    }
  };

  const handleQuickPhaseStatusToggle = async (
    proj: ResearchProject,
    phaseIndex: number,
    nextStatus: ProjectPhaseStatus
  ) => {
    try {
      const updatedPhases = proj.phases.map((p, idx) =>
        idx === phaseIndex ? { ...p, status: nextStatus } : p
      );
      await updateDoc(doc(db, 'projects', proj.id), {
        phases: updatedPhases,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `projects/${proj.id}`);
    }
  };

  const handleAddParticipant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject) return;

    const cleanEmail = participantEmail.trim().toLowerCase();
    const cleanName = participantName.trim();
    if (!cleanName || !cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFeedback({ type: 'error', text: 'Enter a valid participant name and email address.' });
      return;
    }

    if (selectedProject.participantEmails.length >= 50) {
      setFeedback({ type: 'error', text: 'Maximum 50 participants per project reached.' });
      return;
    }

    setAddingParticipant(true);
    setFeedback(null);

    try {
      const matchedUser = users.find(
        (u) => u.email.trim().toLowerCase() === cleanEmail
      );
      const participantUid = matchedUser?.uid || '';
      const participantDocId = `part_${cleanEmail.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 80)}`;

      const nextParticipantEmails = Array.from(
        new Set([...(selectedProject.participantEmails || []), cleanEmail])
      ).slice(0, 50);

      const nextParticipantUids = participantUid
        ? Array.from(new Set([...(selectedProject.participantUids || []), participantUid])).slice(0, 50)
        : selectedProject.participantUids || [];

      const visibleToUids = Array.from(
        new Set([
          ...(selectedProject.adminUids || []),
          selectedProject.managerId,
          selectedProject.createdBy,
          ...(selectedProject.dataViewerUids || []),
          ...nextParticipantUids,
        ])
      )
        .filter(Boolean)
        .slice(0, 60);

      await setDoc(
        doc(db, 'projects', selectedProject.id, 'participants', participantDocId),
        {
          projectId: selectedProject.id,
          uid: participantUid,
          email: cleanEmail,
          name: cleanName.slice(0, 120),
          projectRole: participantRole.slice(0, 80),
          notifyByEmail: participantNotify,
          addedBy: currentUserUid,
          projectManagerId: selectedProject.managerId,
          visibleToUids,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        }
      );

      await updateDoc(doc(db, 'projects', selectedProject.id), {
        participantEmails: nextParticipantEmails,
        participantUids: nextParticipantUids,
        updatedAt: serverTimestamp(),
      });

      setParticipantName('');
      setParticipantEmail('');
      setFeedback({ type: 'success', text: `Added ${cleanName} (${cleanEmail}) to the project.` });
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.WRITE,
        `projects/${selectedProject.id}/participants`
      );
    } finally {
      setAddingParticipant(false);
    }
  };

  const handleRemoveParticipant = async (part: ProjectParticipant) => {
    if (!selectedProject) return;
    try {
      await deleteDoc(
        doc(db, 'projects', selectedProject.id, 'participants', part.id)
      );

      const remainingEmails = (selectedProject.participantEmails || []).filter(
        (em) => em !== part.email
      );
      const remainingUids = part.uid
        ? (selectedProject.participantUids || []).filter((id) => id !== part.uid)
        : selectedProject.participantUids || [];

      await updateDoc(doc(db, 'projects', selectedProject.id), {
        participantEmails: remainingEmails,
        participantUids: remainingUids,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.DELETE,
        `projects/${selectedProject.id}/participants/${part.id}`
      );
    }
  };

  const handleToggleRecipient = (email: string) => {
    setSelectedRecipientEmails((prev) =>
      prev.includes(email) ? prev.filter((e) => e !== email) : [...prev, email]
    );
  };

  const saveUpdateRecord = async (
    recipientEmails: string[],
    emailStatus: UpdateEmailStatus,
    sentCount: number
  ) => {
    if (!selectedProject) return;

    const updateId = `upd_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const visibleToUids = Array.from(
      new Set([
        ...(selectedProject.adminUids || []),
        selectedProject.managerId,
        selectedProject.createdBy,
        ...(selectedProject.dataViewerUids || []),
        ...(selectedProject.participantUids || []),
      ])
    )
      .filter(Boolean)
      .slice(0, 60);

    await setDoc(
      doc(db, 'projects', selectedProject.id, 'updates', updateId),
      {
        projectId: selectedProject.id,
        projectTitle: selectedProject.title.slice(0, 200),
        subject: updateSubject.trim().slice(0, 200),
        message: updateMessage.trim().slice(0, 5000),
        phaseTitle: updatePhaseTitle.trim().slice(0, 150),
        sentByUid: currentUserUid,
        sentByEmail: normalizedCurrentEmail,
        sentByName: currentUserName.trim().slice(0, 120),
        recipientEmails: recipientEmails.slice(0, 50),
        emailStatus,
        sentCount,
        visibleToUids,
        visibleToEmails: (selectedProject.participantEmails || []).slice(0, 50),
        createdAt: serverTimestamp(),
      }
    );
  };

  const handlePostInternalOnlyUpdate = async () => {
    if (!selectedProject) return;
    if (updateSubject.trim().length < 3 || updateMessage.trim().length < 3) {
      setFeedback({ type: 'error', text: 'Please enter a subject and update message (min 3 characters).' });
      return;
    }

    setSendingEmail(true);
    setFeedback(null);
    try {
      await saveUpdateRecord([], 'recorded_only', 0);
      setUpdateSubject('');
      setUpdatePhaseTitle('');
      setUpdateMessage('');
      setFeedback({ type: 'success', text: 'Project update posted to the research timeline.' });
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.CREATE,
        `projects/${selectedProject.id}/updates`
      );
    } finally {
      setSendingEmail(false);
    }
  };

  const handleOpenEmailConfirmation = (e: React.FormEvent) => {
    e.preventDefault();
    if (updateSubject.trim().length < 3 || updateMessage.trim().length < 3) {
      setFeedback({ type: 'error', text: 'Please enter a subject and update message (min 3 characters).' });
      return;
    }
    if (selectedRecipientEmails.length === 0) {
      setFeedback({ type: 'error', text: 'Select at least one participant to email, or use "Post Update Only".' });
      return;
    }
    setFeedback(null);
    setConfirmModalOpen(true);
  };

  const handleConfirmedSendEmails = async () => {
    if (!selectedProject) return;
    const token = getAccessToken();
    if (!token) {
      setFeedback({ type: 'error', text: 'Please authorize Gmail sending first.' });
      return;
    }

    setSendingEmail(true);
    setFeedback(null);

    let sentCount = 0;
    const failedEmails: string[] = [];

    for (const recipientEmail of selectedRecipientEmails) {
      try {
        await sendProjectUpdateEmail({
          accessToken: token,
          senderName: currentUserName,
          senderEmail: normalizedCurrentEmail,
          recipientEmail,
          projectTitle: selectedProject.title,
          phaseTitle: updatePhaseTitle.trim(),
          subject: updateSubject.trim(),
          message: updateMessage.trim(),
        });
        sentCount += 1;
      } catch (err) {
        console.error(err);
        failedEmails.push(recipientEmail);
      }
    }

    const emailStatus: UpdateEmailStatus =
      sentCount === selectedRecipientEmails.length
        ? 'sent_via_gmail'
        : sentCount > 0
        ? 'partial_failure'
        : 'recorded_only';

    try {
      await saveUpdateRecord(selectedRecipientEmails, emailStatus, sentCount);
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.CREATE,
        `projects/${selectedProject.id}/updates`
      );
    } finally {
      setSendingEmail(false);
      setConfirmModalOpen(false);
    }

    if (failedEmails.length === 0) {
      setUpdateSubject('');
      setUpdatePhaseTitle('');
      setUpdateMessage('');
      setFeedback({
        type: 'success',
        text: `Update posted and email notification sent to ${sentCount} participant(s).`,
      });
    } else {
      setFeedback({
        type: 'error',
        text: `Sent ${sentCount} email(s), failed for: ${failedEmails.join(', ')}. Update was saved to timeline.`,
      });
    }
  };

  const selectedRecipientsObjects = participants
    .filter((p) => selectedRecipientEmails.includes(p.email))
    .map((p) => ({ name: p.name, email: p.email }));

  const managersAndAdmins = users.filter(
    (u) => u.role === 'admin' || u.role === 'manager'
  );

  // Project Editor Modal / View
  if (isEditorOpen && isManager) {
    return (
      <div className="bg-white border border-[#E5E8EB] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-[#E5E8EB] pb-4">
          <div>
            <h2 className="font-serif font-bold text-2xl text-[#1E3A5F]">
              {editingProject ? 'Edit Research Project & Phases' : 'Create New Research Project'}
            </h2>
            <p className="text-xs text-[#7A8A99] mt-1">
              Define study overview, assign a lead manager, and structure research phases.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsEditorOpen(false)}
            className="px-4 py-2 rounded-lg border border-[#E5E8EB] text-xs font-bold uppercase tracking-wider text-[#2D3436] hover:bg-[#F0F2F5] cursor-pointer"
          >
            Cancel
          </button>
        </div>

        {feedback && (
          <div
            className={`p-3.5 rounded-xl text-sm flex items-center gap-2 ${
              feedback.type === 'error'
                ? 'bg-rose-50 border border-rose-200 text-rose-800'
                : 'bg-emerald-50 border border-emerald-200 text-emerald-800'
            }`}
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{feedback.text}</span>
          </div>
        )}

        <form onSubmit={handleSaveProject} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                Research Project Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Multicenter Cardiovascular Outcomes Cohort Study"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm focus:outline-none focus:border-[#4FA3D1]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm focus:outline-none focus:border-[#4FA3D1]"
              >
                {PROJECT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                Project Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm focus:outline-none focus:border-[#4FA3D1]"
              >
                <option value="planning">Planning</option>
                <option value="active">Active</option>
                <option value="review">Peer Review</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            {isAdmin && managersAndAdmins.length > 0 && (
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                  Assigned Project Manager
                </label>
                <select
                  value={assignedManagerUid}
                  onChange={(e) => setAssignedManagerUid(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm focus:outline-none focus:border-[#4FA3D1]"
                >
                  {managersAndAdmins.map((m) => (
                    <option key={m.uid} value={m.uid}>
                      {m.displayName} ({m.email}) — {m.role.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                Study Protocol & Summary
              </label>
              <textarea
                rows={4}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Describe research aims, methodology, target journal, and key deliverables..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E8EB] bg-[#FAFBFC] text-sm focus:outline-none focus:border-[#4FA3D1]"
              />
            </div>
          </div>

          {/* Phases Builder */}
          <div className="space-y-4 pt-4 border-t border-[#E5E8EB]">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-[#1E3A5F]">
                  Research Project Phases ({phases.length}/20)
                </h3>
                <p className="text-xs text-[#7A8A99]">
                  Break the research workflow into clear milestones and notes.
                </p>
              </div>
              {phases.length < 20 && (
                <button
                  type="button"
                  onClick={() =>
                    setPhases((prev) => [...prev, createEmptyPhase(prev.length + 1)])
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#4FA3D1]/10 text-[#1E3A5F] hover:bg-[#4FA3D1]/20 text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Add Phase
                </button>
              )}
            </div>

            <div className="space-y-4">
              {phases.map((phase, idx) => (
                <div
                  key={phase.id}
                  className="p-4 rounded-xl border border-[#E5E8EB] bg-[#FAFBFC] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#3D9A9E]">
                      Phase {idx + 1}
                    </span>
                    {phases.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setPhases((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="text-rose-600 hover:text-rose-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <input
                        type="text"
                        required
                        value={phase.title}
                        onChange={(e) => handlePhaseChange(idx, 'title', e.target.value)}
                        placeholder="Phase title (e.g., Ethics & IRB Approval)"
                        className="w-full px-3 py-2 rounded-lg border border-[#E5E8EB] bg-white text-sm focus:outline-none focus:border-[#4FA3D1]"
                      />
                    </div>
                    <div>
                      <select
                        value={phase.status}
                        onChange={(e) =>
                          handlePhaseChange(idx, 'status', e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#E5E8EB] bg-white text-sm focus:outline-none focus:border-[#4FA3D1]"
                      >
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <input
                        type="text"
                        value={phase.description}
                        onChange={(e) =>
                          handlePhaseChange(idx, 'description', e.target.value)
                        }
                        placeholder="Phase deliverables & methodology details"
                        className="w-full px-3 py-2 rounded-lg border border-[#E5E8EB] bg-white text-sm focus:outline-none focus:border-[#4FA3D1]"
                      />
                    </div>
                    <div>
                      <input
                        type="date"
                        value={phase.dueDate}
                        onChange={(e) =>
                          handlePhaseChange(idx, 'dueDate', e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#E5E8EB] bg-white text-sm focus:outline-none focus:border-[#4FA3D1]"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <input
                        type="text"
                        value={phase.notes}
                        onChange={(e) =>
                          handlePhaseChange(idx, 'notes', e.target.value)
                        }
                        placeholder="Scientific notes or instructions for participants"
                        className="w-full px-3 py-2 rounded-lg border border-[#E5E8EB] bg-white text-sm focus:outline-none focus:border-[#4FA3D1]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E5E8EB]">
            <button
              type="button"
              onClick={() => setIsEditorOpen(false)}
              className="px-5 py-2.5 rounded-lg border border-[#E5E8EB] text-xs font-bold uppercase tracking-wider text-[#2D3436] hover:bg-[#F0F2F5] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingProject}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] text-white text-xs font-bold uppercase tracking-wider shadow-sm cursor-pointer disabled:opacity-60"
            >
              {savingProject && <Loader2 className="h-4 w-4 animate-spin" />}
              {editingProject ? 'Save Project Changes' : 'Create Research Project'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  // Selected Project Detail View
  if (selectedProject) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedProjectId(null)}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E3A5F] hover:text-[#3D9A9E] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Projects
          </button>

          {canEditSelectedProject && (
            <button
              type="button"
              onClick={() => openEditEditor(selectedProject)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E3A5F] hover:bg-[#162d4b] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <Edit3 className="h-3.5 w-3.5" />
              Edit Project & Phases
            </button>
          )}
        </div>

        {feedback && (
          <div
            className={`p-4 rounded-xl text-sm flex items-center gap-2.5 ${
              feedback.type === 'error'
                ? 'bg-rose-50 border border-rose-200 text-rose-900'
                : 'bg-emerald-50 border border-emerald-200 text-emerald-900'
            }`}
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Project Summary Header */}
        <div className="bg-white border border-[#E5E8EB] rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-[#4FA3D1]/10 text-[#1E3A5F] text-[11px] font-bold uppercase tracking-wider">
              {selectedProject.category}
            </span>
            <span
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider ${
                selectedProject.status === 'completed'
                  ? 'bg-emerald-100 text-emerald-800'
                  : selectedProject.status === 'active'
                  ? 'bg-[#3D9A9E]/15 text-[#2F7D80]'
                  : selectedProject.status === 'review'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-[#F0F2F5] text-[#2D3436]'
              }`}
            >
              {selectedProject.status}
            </span>
          </div>

          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#1E3A5F]">
            {selectedProject.title}
          </h2>

          {selectedProject.summary && (
            <p className="text-sm text-[#2D3436] leading-relaxed whitespace-pre-wrap">
              {selectedProject.summary}
            </p>
          )}

          <div className="pt-3 border-t border-[#E5E8EB] flex flex-wrap gap-6 text-xs text-[#7A8A99]">
            <div>
              <span className="font-bold text-[#1E3A5F]">Lead Manager:</span>{' '}
              {selectedProject.managerEmail}
            </div>
            <div>
              <span className="font-bold text-[#1E3A5F]">Participants:</span>{' '}
              {participants.length}
            </div>
            <div>
              <span className="font-bold text-[#1E3A5F]">Phases:</span>{' '}
              {selectedProject.phases.filter((p) => p.status === 'completed').length}/
              {selectedProject.phases.length} Completed
            </div>
          </div>
        </div>

        {/* Research Project Phases */}
        <div className="bg-white border border-[#E5E8EB] rounded-2xl p-6 shadow-xs space-y-4">
          <h3 className="font-serif font-bold text-xl text-[#1E3A5F]">
            Research Project Phases
          </h3>
          {selectedProject.phases.length === 0 ? (
            <p className="text-sm text-[#7A8A99]">No phases defined yet.</p>
          ) : (
            <div className="space-y-3">
              {selectedProject.phases.map((phase, idx) => (
                <div
                  key={phase.id}
                  className="p-4 rounded-xl border border-[#E5E8EB] bg-[#FAFBFC] flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      {phase.status === 'completed' ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      ) : phase.status === 'in_progress' ? (
                        <CircleDot className="h-4 w-4 text-[#3D9A9E] shrink-0" />
                      ) : (
                        <Clock className="h-4 w-4 text-[#7A8A99] shrink-0" />
                      )}
                      <span className="font-bold text-sm text-[#1E3A5F]">
                        {phase.title}
                      </span>
                    </div>
                    {phase.description && (
                      <p className="text-xs text-[#2D3436] pl-6">
                        {phase.description}
                      </p>
                    )}
                    {phase.notes && (
                      <p className="text-xs text-[#7A8A99] pl-6 italic">
                        Note: {phase.notes}
                      </p>
                    )}
                    {phase.dueDate && (
                      <div className="text-[11px] text-[#7A8A99] pl-6 flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Target Date: {phase.dueDate}
                      </div>
                    )}
                  </div>

                  {canEditSelectedProject ? (
                    <select
                      value={phase.status}
                      onChange={(e) =>
                        handleQuickPhaseStatusToggle(
                          selectedProject,
                          idx,
                          e.target.value as ProjectPhaseStatus
                        )
                      }
                      className="px-3 py-1.5 rounded-lg border border-[#E5E8EB] bg-white text-xs font-bold text-[#1E3A5F] shrink-0"
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  ) : (
                    <span className="px-2.5 py-1 rounded-md bg-white border border-[#E5E8EB] text-[11px] font-bold uppercase text-[#2D3436] shrink-0">
                      {phase.status.replace('_', ' ')}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Participants Management */}
          <div className="lg:col-span-5 bg-white border border-[#E5E8EB] rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[#3D9A9E]" />
              <h3 className="font-serif font-bold text-lg text-[#1E3A5F]">
                Project Participants ({participants.length})
              </h3>
            </div>

            {canEditSelectedProject && (
              <form
                onSubmit={handleAddParticipant}
                className="p-4 rounded-xl bg-[#FAFBFC] border border-[#E5E8EB] space-y-3"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F] flex items-center gap-1.5">
                  <UserPlus className="h-3.5 w-3.5 text-[#3D9A9E]" />
                  Add Participant
                </div>

                {users.length > 0 && (
                  <select
                    value=""
                    onChange={(e) => {
                      const picked = users.find((u) => u.uid === e.target.value);
                      if (picked) {
                        setParticipantName(picked.displayName);
                        setParticipantEmail(picked.email);
                      }
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-[#E5E8EB] bg-white text-xs text-[#2D3436]"
                  >
                    <option value="">-- Quick-fill from registered users --</option>
                    {users.map((u) => (
                      <option key={u.uid} value={u.uid}>
                        {u.displayName} ({u.email})
                      </option>
                    ))}
                  </select>
                )}

                <input
                  type="text"
                  required
                  value={participantName}
                  onChange={(e) => setParticipantName(e.target.value)}
                  placeholder="Participant Full Name"
                  className="w-full px-3 py-2 rounded-lg border border-[#E5E8EB] bg-white text-xs"
                />
                <input
                  type="email"
                  required
                  value={participantEmail}
                  onChange={(e) => setParticipantEmail(e.target.value)}
                  placeholder="Participant Email Address"
                  className="w-full px-3 py-2 rounded-lg border border-[#E5E8EB] bg-white text-xs"
                />
                <select
                  value={participantRole}
                  onChange={(e) => setParticipantRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E5E8EB] bg-white text-xs"
                >
                  {PROJECT_ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <label className="flex items-center gap-2 text-xs text-[#2D3436] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={participantNotify}
                    onChange={(e) => setParticipantNotify(e.target.checked)}
                    className="accent-[#3D9A9E]"
                  />
                  Receive email notifications for project updates
                </label>
                <button
                  type="submit"
                  disabled={addingParticipant}
                  className="w-full py-2 rounded-lg bg-[#1E3A5F] hover:bg-[#162d4b] text-white text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-60"
                >
                  {addingParticipant ? 'Adding...' : 'Add Participant'}
                </button>
              </form>
            )}

            {participants.length === 0 ? (
              <p className="text-xs text-[#7A8A99]">
                No participants assigned yet.
              </p>
            ) : (
              <div className="divide-y divide-[#E5E8EB] border border-[#E5E8EB] rounded-xl">
                {participants.map((p) => (
                  <div
                    key={p.id}
                    className="p-3 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-[#1E3A5F] truncate">
                        {p.name}
                      </div>
                      <div className="text-[#7A8A99] truncate">{p.email}</div>
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#3D9A9E] mt-0.5">
                        {p.projectRole}
                      </div>
                    </div>
                    {canEditSelectedProject && (
                      <button
                        type="button"
                        onClick={() => handleRemoveParticipant(p)}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-md cursor-pointer"
                        title="Remove participant"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Project Updates & Email Notification Composer */}
          <div className="lg:col-span-7 bg-white border border-[#E5E8EB] rounded-2xl p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-[#3D9A9E]" />
                <h3 className="font-serif font-bold text-lg text-[#1E3A5F]">
                  Project Updates & Email Notifications
                </h3>
              </div>
            </div>

            {canEditSelectedProject && (
              <form
                onSubmit={handleOpenEmailConfirmation}
                className="p-4 rounded-xl bg-[#FAFBFC] border border-[#E5E8EB] space-y-3"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">
                  Compose Update & Notify Participants
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={updateSubject}
                    onChange={(e) => setUpdateSubject(e.target.value)}
                    placeholder="Update Subject (e.g., Phase 2 Data Freeze)"
                    className="w-full px-3 py-2 rounded-lg border border-[#E5E8EB] bg-white text-xs"
                  />
                  <select
                    value={updatePhaseTitle}
                    onChange={(e) => setUpdatePhaseTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#E5E8EB] bg-white text-xs"
                  >
                    <option value="">General Project Update (No specific phase)</option>
                    {selectedProject.phases.map((ph) => (
                      <option key={ph.id} value={ph.title}>
                        {ph.title}
                      </option>
                    ))}
                  </select>
                </div>

                <textarea
                  rows={4}
                  required
                  value={updateMessage}
                  onChange={(e) => setUpdateMessage(e.target.value)}
                  placeholder="Write the project update, action items, or milestone instructions for participants..."
                  className="w-full px-3 py-2 rounded-lg border border-[#E5E8EB] bg-white text-xs"
                />

                {participants.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A8A99] block">
                      Email Recipients ({selectedRecipientEmails.length}/{participants.length} selected)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {participants.map((p) => {
                        const checked = selectedRecipientEmails.includes(p.email);
                        return (
                          <label
                            key={p.id}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] cursor-pointer ${
                              checked
                                ? 'bg-[#3D9A9E]/10 border-[#3D9A9E] text-[#1E3A5F] font-semibold'
                                : 'bg-white border-[#E5E8EB] text-[#7A8A99]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => handleToggleRecipient(p.email)}
                              className="accent-[#3D9A9E]"
                            />
                            <span>{p.name}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    disabled={sendingEmail}
                    onClick={handlePostInternalOnlyUpdate}
                    className="px-4 py-2 rounded-lg border border-[#E5E8EB] bg-white hover:bg-[#F0F2F5] text-xs font-bold uppercase tracking-wider text-[#2D3436] cursor-pointer"
                  >
                    Post Update Only
                  </button>
                  <button
                    type="submit"
                    disabled={sendingEmail || participants.length === 0}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Email Notification
                  </button>
                </div>
              </form>
            )}

            {/* Update Timeline */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#7A8A99]">
                Update History ({updates.length})
              </div>
              {updates.length === 0 ? (
                <p className="text-xs text-[#7A8A99]">
                  No project updates have been posted yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {updates.map((upd) => (
                    <div
                      key={upd.id}
                      className="p-4 rounded-xl border border-[#E5E8EB] bg-[#FAFBFC] space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-sm text-[#1E3A5F]">
                          {upd.subject}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                            upd.emailStatus === 'sent_via_gmail'
                              ? 'bg-emerald-100 text-emerald-800'
                              : upd.emailStatus === 'partial_failure'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {upd.emailStatus === 'sent_via_gmail'
                            ? `Emailed (${upd.sentCount})`
                            : upd.emailStatus === 'partial_failure'
                            ? `Partial Email (${upd.sentCount})`
                            : 'Timeline Only'}
                        </span>
                      </div>
                      {upd.phaseTitle && (
                        <div className="text-[11px] font-semibold text-[#3D9A9E]">
                          Phase: {upd.phaseTitle}
                        </div>
                      )}
                      <p className="text-xs text-[#2D3436] whitespace-pre-wrap leading-relaxed">
                        {upd.message}
                      </p>
                      <div className="text-[11px] text-[#7A8A99]">
                        Posted by {upd.sentByName} ({upd.sentByEmail})
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <EmailConfirmModal
          isOpen={confirmModalOpen}
          projectTitle={selectedProject.title}
          subject={updateSubject.trim()}
          phaseTitle={updatePhaseTitle.trim()}
          message={updateMessage.trim()}
          recipients={selectedRecipientsObjects}
          gmailConnected={gmailConnected}
          isSending={sendingEmail}
          onConnectGmail={async () => {
            await onConnectGmail();
          }}
          onConfirmSend={handleConfirmedSendEmails}
          onCancel={() => setConfirmModalOpen(false)}
        />
      </div>
    );
  }

  // Projects List View
  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E5E8EB] rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3D9A9E]">
            <FlaskConical className="h-4 w-4" />
            Research Projects Workspace
          </div>
          <h2 className="font-serif font-bold text-2xl text-[#1E3A5F]">
            Active & Assigned Research Studies
          </h2>
          <p className="text-sm text-[#7A8A99]">
            {isManager
              ? 'Create research projects, define study phases, manage participants, and send email updates.'
              : canViewData
              ? 'View research projects, study phases, and project updates shared with your account.'
              : 'View research projects you are enrolled in as a participant.'}
          </p>
        </div>

        {isManager && (
          <button
            type="button"
            onClick={openCreateEditor}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-colors cursor-pointer shrink-0"
          >
            <FolderPlus className="h-4 w-4" />
            New Research Project
          </button>
        )}
      </div>

      {projects.length === 0 ? (
        <div className="bg-white border border-[#E5E8EB] rounded-2xl p-12 text-center space-y-3">
          <FlaskConical className="h-10 w-10 text-[#4FA3D1] mx-auto opacity-80" />
          <h3 className="font-serif font-bold text-xl text-[#1E3A5F]">
            No Research Projects Visible Yet
          </h3>
          <p className="text-sm text-[#7A8A99] max-w-md mx-auto">
            {isManager
              ? 'Get started by clicking "New Research Project" above to create your first study and phases.'
              : 'Once an administrator grants you data access or a manager adds your email as a project participant, projects will appear here.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj) => {
            const completedPhases = proj.phases.filter(
              (p) => p.status === 'completed'
            ).length;
            return (
              <div
                key={proj.id}
                onClick={() => setSelectedProjectId(proj.id)}
                className="bg-white border border-[#E5E8EB] hover:border-[#3D9A9E] rounded-2xl p-6 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#4FA3D1]/10 text-[#1E3A5F] text-[10px] font-bold uppercase tracking-wider">
                      {proj.category}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        proj.status === 'completed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : proj.status === 'active'
                          ? 'bg-[#3D9A9E]/15 text-[#2F7D80]'
                          : 'bg-[#F0F2F5] text-[#2D3436]'
                      }`}
                    >
                      {proj.status}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-xl text-[#1E3A5F]">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-[#7A8A99] line-clamp-2 leading-relaxed">
                    {proj.summary || 'No summary provided.'}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E8EB] flex items-center justify-between text-xs text-[#7A8A99]">
                  <span>
                    Phases: <strong className="text-[#1E3A5F]">{completedPhases}/{proj.phases.length}</strong>
                  </span>
                  <span>
                    Participants: <strong className="text-[#1E3A5F]">{proj.participantEmails.length}</strong>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export type PageType =
  | 'home'
  | 'services'
  | 'why-choose-us'
  | 'research-support'
  | 'contact'
  | 'membership'
  | 'portal'
  | '404';

export type UserRole = 'member' | 'manager' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  institution?: string;
  specialty?: string;
  role: UserRole;
  canViewData: boolean;
  managedByAdminIds: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type ProjectPhaseStatus = 'pending' | 'in_progress' | 'completed';

export interface ProjectPhase {
  id: string;
  title: string;
  description: string;
  status: ProjectPhaseStatus;
  dueDate: string;
  notes: string;
}

export type ProjectStatus = 'planning' | 'active' | 'review' | 'completed';

export interface ResearchProject {
  id: string;
  title: string;
  summary: string;
  category: string;
  status: ProjectStatus;
  createdBy: string;
  createdByEmail: string;
  managerId: string;
  managerEmail: string;
  phases: ProjectPhase[];
  adminUids: string[];
  participantUids: string[];
  participantEmails: string[];
  dataViewerUids: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProjectParticipant {
  id: string;
  projectId: string;
  uid: string;
  email: string;
  name: string;
  projectRole: string;
  notifyByEmail: boolean;
  addedBy: string;
  projectManagerId: string;
  visibleToUids: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type UpdateEmailStatus = 'sent_via_gmail' | 'recorded_only' | 'partial_failure';

export interface ProjectUpdate {
  id: string;
  projectId: string;
  projectTitle: string;
  subject: string;
  message: string;
  phaseTitle: string;
  sentByUid: string;
  sentByEmail: string;
  sentByName: string;
  recipientEmails: string[];
  emailStatus: UpdateEmailStatus;
  sentCount: number;
  visibleToUids: string[];
  visibleToEmails: string[];
  createdAt?: unknown;
}

export type CommunityApplicationStatus = 'pending' | 'approved' | 'declined';

export interface CommunityApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  profession: string;
  institution: string;
  country: string;
  researchInterest: string;
  motivation: string;
  agreedToGuidelines: boolean;
  applicantUid: string;
  status: CommunityApplicationStatus;
  adminUids: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

// Security Rules Verification Specification for MedX Research Center RBAC & Projects
// Covers the 12 adversarial "Dirty Dozen" test cases defined in security_spec.md.

export interface SecurityTestCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const dirtyDozenTestCases: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated list on /projects',
    operation: 'list',
    path: '/projects',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Non-admin non-owner PII read on /users/victim_uid',
    operation: 'get',
    path: '/users/victim_uid',
    auth: { uid: 'member_1', email: 'member1@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Self-registration privilege escalation (role: admin, canViewData: true)',
    operation: 'create',
    path: '/users/member_1',
    auth: { uid: 'member_1', email: 'member1@example.com', email_verified: true },
    payload: {
      uid: 'member_1',
      email: 'member1@example.com',
      displayName: 'Attacker',
      role: 'admin',
      canViewData: true,
      managedByAdminIds: [],
      createdAt: 'REQUEST_TIME',
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Owner self-promotion attempt on /users/member_1 update',
    operation: 'update',
    path: '/users/member_1',
    auth: { uid: 'member_1', email: 'member1@example.com', email_verified: true },
    payload: {
      role: 'manager',
      canViewData: true,
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Non-admin attempt to write /admins/member_1',
    operation: 'create',
    path: '/admins/member_1',
    auth: { uid: 'member_1', email: 'member1@example.com', email_verified: true },
    payload: {
      uid: 'member_1',
      email: 'member1@example.com',
      grantedBy: 'member_1',
      createdAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Regular member attempting to create a research project',
    operation: 'create',
    path: '/projects/proj_1',
    auth: { uid: 'member_1', email: 'member1@example.com', email_verified: true },
    payload: {
      title: 'Unauthorized Study',
      status: 'active',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Unassigned manager updating another manager project',
    operation: 'update',
    path: '/projects/proj_owned_by_other',
    auth: { uid: 'manager_2', email: 'manager2@example.com', email_verified: true },
    payload: {
      title: 'Hijacked Study',
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Manager mutating a completed (terminal) project',
    operation: 'update',
    path: '/projects/proj_completed',
    auth: { uid: 'manager_1', email: 'manager1@example.com', email_verified: true },
    payload: {
      status: 'active',
      updatedAt: 'REQUEST_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Shadow field (isApproved: true) injection on project creation',
    operation: 'create',
    path: '/projects/proj_shadow',
    auth: { uid: 'manager_1', email: 'manager1@example.com', email_verified: true },
    payload: {
      title: 'Shadow Field Study',
      isApproved: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Outsider reading project updates subcollection',
    operation: 'get',
    path: '/projects/proj_1/updates/upd_1',
    auth: { uid: 'outsider_1', email: 'outsider@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Regular member posting an update or adding a participant',
    operation: 'create',
    path: '/projects/proj_1/updates/upd_evil',
    auth: { uid: 'member_1', email: 'member1@example.com', email_verified: true },
    payload: {
      projectId: 'proj_1',
      subject: 'Fake Update',
      message: 'Spam',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Client-forged createdAt timestamp on project creation',
    operation: 'create',
    path: '/projects/proj_forged_time',
    auth: { uid: 'manager_1', email: 'manager1@example.com', email_verified: true },
    payload: {
      title: 'Time Spoof Study',
      createdAt: '2020-01-01T00:00:00Z',
    },
    expected: 'PERMISSION_DENIED',
  },
];

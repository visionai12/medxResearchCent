# Firestore Security Specification

## 1. Data Invariants
1. **Default-Deny Catch-All**: Any collection or path not explicitly declared is denied all reads and writes.
2. **Multi-Admin & Role-Based Access Control (RBAC)**:
   - Bootstrapped primary admin (`admin2@visionaiautomation.com`) and database-verified admins (`/admins/{uid}`) hold full administrative rights to promote/demote managers or additional admins and grant/revoke `canViewData` and project data access.
   - Regular user sign-ups (`/users/{userId}`) are locked to `role: 'member'` and `canViewData: false`; users cannot self-assign `manager`, `admin`, or `canViewData: true`.
3. **PII Isolation (`/users/{userId}`)**: User email addresses and account records are readable (`get`) only by the document owner or an Admin. Collection listing on `/users` is restricted to Admins or the user's own record via `resource.data`.
4. **Project Creation & Phase Authoring (`/projects/{projectId}`)**:
   - Only verified Admins or Managers (`role == 'manager'` in `/users/{uid}`) can create projects.
   - Managers can only modify projects they created or manage (`createdBy` / `managerId`).
   - Completed projects (`status == 'completed'`) are locked against non-admin mutations (Terminal State Locking).
5. **Master Gate on Subcollections (`/projects/{projectId}/participants` & `/updates`)**:
   - Single-document operations validate against the parent `/projects/{projectId}` via `get()`.
   - `allow list` rules strictly evaluate `resource.data` (UIDs / verified email) with zero `get()` or `exists()` lookups.
6. **Strict Schema, Array Bounds & Temporal Integrity**:
   - Every string and array is strictly bounded (`phases <= 20`, `participants <= 50`, `admins <= 10`).
   - All `createdAt` / `updatedAt` timestamps must match `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
All 12 payloads below MUST fail with `PERMISSION_DENIED`:
1. Unauthenticated read or list on `/users`, `/admins`, or `/projects`.
2. Non-owner, non-admin reading another user's `/users/{otherUid}` PII document.
3. Regular user self-registering `/users/{uid}` with `role: "admin"` or `role: "manager"` or `canViewData: true`.
4. Regular user updating their own `/users/{uid}` to escalate `role` or `canViewData`.
5. Non-admin creating a document in `/admins/{uid}` to grant themselves admin rights.
6. Regular member (`role: 'member'`) creating a research project in `/projects/{projectId}`.
7. Unrelated manager updating a project where `createdBy != uid` and `managerId != uid`.
8. Manager attempting to modify a terminal `'completed'` project without admin privilege.
9. Creating a project with an oversized `phases` array (> 20 items) or shadow field `isApproved: true`.
10. Non-participant, non-data-viewer reading or listing `/projects/{projectId}/updates`.
11. Regular member creating a participant or posting an update in `/projects/{projectId}/updates`.
12. Creating any document with a client-forged `createdAt` timestamp or invalid ID (`../evil`).

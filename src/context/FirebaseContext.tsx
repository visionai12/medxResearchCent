import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  OperationType,
  auth,
  clearGmailAccessToken,
  db,
  getGmailAccessToken,
  googleProvider,
  handleFirestoreError,
  setGmailAccessToken,
} from '../firebase';
import { UserProfile } from '../types';

interface FirebaseContextValue {
  user: User | null;
  userProfile: UserProfile | null;
  isAdmin: boolean;
  isManager: boolean;
  canViewData: boolean;
  authReady: boolean;
  profileReady: boolean;
  gmailConnected: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<User | null>;
  connectGmail: () => Promise<string | null>;
  getAccessToken: () => string | null;
  updateOwnProfile: (updates: {
    displayName: string;
    institution: string;
    specialty: string;
  }) => Promise<void>;
  signOutUser: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | undefined>(undefined);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAdminDocPresent, setIsAdminDocPresent] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [profileReady, setProfileReady] = useState(false);
  const [gmailConnected, setGmailConnected] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        if (!currentUser) {
          clearGmailAccessToken();
          setGmailConnected(false);
          setUserProfile(null);
          setIsAdminDocPresent(false);
          setProfileReady(true);
        } else {
          setProfileReady(false);
          setGmailConnected(Boolean(getGmailAccessToken()));
        }
        setAuthReady(true);
      },
      (error) => {
        setAuthError(error.message);
        setAuthReady(true);
        setProfileReady(true);
      }
    );

    return () => unsubscribe();
  }, []);

  // Ensure user profile document exists on sign-up/sign-in and listen in real time
  useEffect(() => {
    if (!user) return;

    let cancelled = false;
    const userPath = `users/${user.uid}`;
    const adminPath = `admins/${user.uid}`;
    const userRef = doc(db, 'users', user.uid);
    const adminRef = doc(db, 'admins', user.uid);

    const ensureProfile = async () => {
      try {
        const snap = await getDoc(userRef);
        if (!snap.exists() && !cancelled) {
          const normalizedEmail = (user.email || '').trim().toLowerCase();
          const isPrimaryAdmin =
            user.emailVerified && normalizedEmail === BOOTSTRAPPED_ADMIN_EMAIL;
          const displayName = (user.displayName || normalizedEmail.split('@')[0] || 'Researcher')
            .trim()
            .slice(0, 120);

          await setDoc(userRef, {
            uid: user.uid,
            email: normalizedEmail,
            displayName,
            institution: '',
            specialty: '',
            role: isPrimaryAdmin ? 'admin' : 'member',
            canViewData: isPrimaryAdmin,
            managedByAdminIds: [],
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, userPath);
      }
    };

    ensureProfile();

    const unsubProfile = onSnapshot(
      userRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setUserProfile(snapshot.data() as UserProfile);
        } else {
          setUserProfile(null);
        }
        setProfileReady(true);
      },
      (error) => {
        setProfileReady(true);
        handleFirestoreError(error, OperationType.GET, userPath);
      }
    );

    const unsubAdmin = onSnapshot(
      adminRef,
      (snapshot) => {
        setIsAdminDocPresent(snapshot.exists());
      },
      () => {
        setIsAdminDocPresent(false);
      }
    );

    return () => {
      cancelled = true;
      unsubProfile();
      unsubAdmin();
    };
  }, [user]);

  const signInWithGoogle = async (): Promise<User | null> => {
    setAuthError(null);
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      const oauthCred = GoogleAuthProvider.credentialFromResult(credential);
      if (oauthCred?.accessToken) {
        setGmailAccessToken(oauthCred.accessToken);
        setGmailConnected(true);
      }
      return credential.user;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to sign in with Google.';
      setAuthError(message);
      throw error;
    }
  };

  const connectGmail = async (): Promise<string | null> => {
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const oauthCred = GoogleAuthProvider.credentialFromResult(result);
      const token = oauthCred?.accessToken || null;
      if (token) {
        setGmailAccessToken(token);
        setGmailConnected(true);
      }
      return token;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to connect Gmail permissions.';
      setAuthError(message);
      throw error;
    }
  };

  const updateOwnProfile = async (updates: {
    displayName: string;
    institution: string;
    specialty: string;
  }): Promise<void> => {
    if (!user) throw new Error('You must be signed in to update your profile.');
    const userPath = `users/${user.uid}`;
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        displayName: updates.displayName.trim().slice(0, 120),
        institution: updates.institution.trim().slice(0, 160),
        specialty: updates.specialty.trim().slice(0, 120),
        email: (user.email || '').trim().toLowerCase(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath);
    }
  };

  const signOutUser = async (): Promise<void> => {
    setAuthError(null);
    try {
      clearGmailAccessToken();
      setGmailConnected(false);
      await signOut(auth);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to sign out.';
      setAuthError(message);
      throw error;
    }
  };

  const isBootstrappedAdmin =
    Boolean(user?.emailVerified) &&
    (user?.email || '').trim().toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL;

  const isAdmin =
    isBootstrappedAdmin || isAdminDocPresent || userProfile?.role === 'admin';
  const isManager = isAdmin || userProfile?.role === 'manager';
  const canViewData = isAdmin || isManager || Boolean(userProfile?.canViewData);

  return (
    <FirebaseContext.Provider
      value={{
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
        getAccessToken: getGmailAccessToken,
        updateOwnProfile,
        signOutUser,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase(): FirebaseContextValue {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within a FirebaseProvider.');
  }
  return context;
}

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { 
  User, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail, 
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { UserProfile } from '../types';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signUp: (email: string, password: string, role: 'temple' | 'household' | 'vendor', profileData: Partial<UserProfile>) => Promise<void>;
  logIn: (email: string, password: string) => Promise<User>;
  logOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateUserProfile: (profileData: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Subscribe to auth state updates
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const path = `users/${currentUser.uid}`;
        try {
          const profileDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (profileDoc.exists()) {
            setProfile({
              ...profileDoc.data(),
              uid: currentUser.uid,
              email: currentUser.email || '',
            } as UserProfile);
          } else {
            setProfile(null);
          }
        } catch (error) {
          try {
            handleFirestoreError(error, OperationType.GET, path);
          } catch (serialError) {
            console.error("Profile load failed: ", serialError);
          }
          setProfile(null);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signUp = async (
    email: string, 
    password: string, 
    role: 'temple' | 'household' | 'vendor', 
    profileData: Partial<UserProfile>
  ) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;
      const path = `users/${uid}`;

      const payload: UserProfile = {
        uid,
        email,
        role,
        name: profileData.name || '',
        phone: profileData.phone || '',
        address: profileData.address || '',
        city: profileData.city || '',
        createdAt: serverTimestamp(),
        ...profileData,
      };

      try {
        await setDoc(doc(db, 'users', uid), payload);
        setProfile(payload);
      } catch (dbError) {
        handleFirestoreError(dbError, OperationType.CREATE, path);
      }
    } catch (authError) {
      console.error("Sign up error: ", authError);
      throw authError;
    }
  };

  const logIn = async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (error) {
      console.error("Login error: ", error);
      throw error;
    }
  };

  const logOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Log out error: ", error);
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      console.error("Reset password error: ", error);
      throw error;
    }
  };

  const updateUserProfile = async (profileData: Partial<UserProfile>) => {
    if (!user) throw new Error("Authenticated user required for update");
    const path = `users/${user.uid}`;
    
    // Construct cleaned patch data
    const patch: Record<string, any> = {
      ...profileData,
      updatedAt: serverTimestamp(),
    };
    
    // Purge immutable keys from the patch payload
    delete patch.uid;
    delete patch.email;
    delete patch.role;
    delete patch.createdAt;

    try {
      await updateDoc(doc(db, 'users', user.uid), patch);
      
      // Update local context profile
      if (profile) {
        setProfile({
          ...profile,
          ...profileData,
          updatedAt: new Date().toISOString(), // Local mock for instant UI updates
        });
      }
    } catch (dbError) {
      handleFirestoreError(dbError, OperationType.UPDATE, path);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      profile,
      loading,
      signUp,
      logIn,
      logOut,
      resetPassword,
      updateUserProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

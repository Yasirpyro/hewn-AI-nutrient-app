import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestore-errors';

export interface UserProfile {
  name: string;
  age: string;
  weight: string;
  goals: string;
  email: string;
}

export interface PlannedMeal {
  id: string;
  name: string;
  macros: { calories: number; protein: number; carbs: number; fats: number };
}

interface DailyLog {
  meals: PlannedMeal[];
  totals: { calories: number; protein: number; carbs: number; fats: number };
}

interface GlobalContextType {
  user: User | null;
  profile: UserProfile | null;
  dailyLog: DailyLog;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  addPlannedMeal: (meal: PlannedMeal) => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export function GlobalProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [dailyLog, setDailyLog] = useState<DailyLog>({
    meals: [],
    totals: { calories: 0, protein: 0, carbs: 0, fats: 0 }
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const docRef = doc(db, 'users', currentUser.uid);
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists()) {
            setProfile(docSnap.data() as UserProfile);
          } else {
            // Initialize basic profile
            const newProfile = {
              name: currentUser.displayName || '',
              email: currentUser.email || '',
              age: '',
              weight: '',
              goals: '',
            };
            await setDoc(docRef, {
              ...newProfile,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
            setProfile(newProfile);
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.GET, `users/${currentUser.uid}`);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    try {
      await signInWithPopup(auth, provider);
    } catch (e) {
      console.error(e);
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  const updateProfileData = async (data: Partial<UserProfile>) => {
    if (!user) return;
    try {
      const docRef = doc(db, 'users', user.uid);
      await updateDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp()
      });
      setProfile(prev => prev ? { ...prev, ...data } : null);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  const addPlannedMeal = (meal: PlannedMeal) => {
    setDailyLog(prev => {
      const newMeals = [...prev.meals, meal];
      return {
        meals: newMeals,
        totals: {
          calories: prev.totals.calories + (meal.macros.calories || 0),
          protein: prev.totals.protein + (meal.macros.protein || 0),
          carbs: prev.totals.carbs + (meal.macros.carbs || 0),
          fats: prev.totals.fats + (meal.macros.fats || 0),
        }
      };
    });
  };

  return (
    <GlobalContext.Provider value={{ user, profile, dailyLog, loading, loginWithGoogle, logout, updateProfile: updateProfileData, addPlannedMeal }}>
      {children}
    </GlobalContext.Provider>
  );
}

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);
  if (!context) throw new Error("useGlobalContext must be used within GlobalProvider");
  return context;
};

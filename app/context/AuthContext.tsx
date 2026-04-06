"use client";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
  UserCredential,
} from "firebase/auth";
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useMemo,
} from "react";
import { auth } from "../firebase.config";

// ১. কনটেক্সট এর জন্য ইন্টারফেস (Type definition)
interface AuthContextType {
  user: User | null;
  role: string | null;
  loading: boolean;
  authErr: boolean;
  signup: (email: string, password: string) => Promise<UserCredential>;
  login: (email: string, password: string) => Promise<UserCredential>;
  logout: () => Promise<void>;
}

// ২. কনটেক্সট তৈরি
export const AuthContext = createContext<AuthContextType | null>(null);

// ৩. AuthProvider কম্পোনেন্ট
const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null); // ফিক্সড
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [authErr, setAuthErr] = useState<boolean>(false);

  // ৪. Auth ফাংশনগুলো (Type safe প্যারামিটার) ফিক্সড
  const signup = (email: string, password: string): Promise<UserCredential> => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const login = (email: string, password: string): Promise<UserCredential> => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logout = (): Promise<void> => {
    setLoading(true);
    return signOut(auth);
  };

  // ৫. অবজারভার (Auth state tracker)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      const response = await fetch(
        `http://localhost:5000/user/${currentUser.email}`
      );
      if (!response.ok) {
        throw new Error("Database fetch failed"); //
      }
      const data = await response.json();
      console.log(data)

      // ২. ডাটাবেজ থেকে পাওয়া রোল সেট করা (যেমন: admin/user)
      setRole(data.role);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  const userInfo = useMemo(
    () => ({
      signup,
      login,
      logout,
      user,
      role,
      authErr,
      loading,
    }),
    [user, role, loading, authErr],
  );

  return (
    <AuthContext.Provider value={userInfo}>{children}</AuthContext.Provider>
  );
};

// ৭. কাস্টম হুক (যাতে বার বার useContext ব্যবহার করতে না হয়)
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthProvider;

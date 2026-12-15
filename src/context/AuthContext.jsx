import { createContext, useContext, useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import { ideaApi } from "../api/ideaApi";

const AuthContext = createContext(null);
const googleProvider = new GoogleAuthProvider();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const syncJwtToken = async (firebaseUser) => {
    if (!firebaseUser?.email) {
      localStorage.removeItem("ideavault-token");
      return;
    }
    try {
      const { token } = await ideaApi.createJwt({
        email: firebaseUser.email,
        name: firebaseUser.displayName || "Member",
      });
      if (token) {
        localStorage.setItem("ideavault-token", token);
      }
    } catch (_err) {
      // Keep Firebase session active even if backend is temporarily unreachable
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        await syncJwtToken(currentUser);
        setUser({ ...currentUser });
      } else {
        localStorage.removeItem("ideavault-token");
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const registerUser = async (name, email, password, photoURL = "") => {
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      const cleanName = name.trim();
      const cleanPhoto = photoURL.trim();

      await updateProfile(result.user, {
        displayName: cleanName,
        ...(cleanPhoto ? { photoURL: cleanPhoto } : {}),
      });

      const updatedUser = {
        ...result.user,
        displayName: cleanName,
        photoURL: cleanPhoto || "",
      };
      await syncJwtToken(updatedUser);
      setUser(updatedUser);
      return result;
    } finally {
      setLoading(false);
    }
  };

  const loginUser = async (email, password) => {
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      await syncJwtToken(result.user);
      return result;
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await syncJwtToken(result.user);
      return result;
    } finally {
      setLoading(false);
    }
  };

  const updateUserProfile = async (name, photoURL = "") => {
    if (!auth.currentUser) return;
    const cleanName = name.trim();
    const cleanPhoto = photoURL.trim();

    await updateProfile(auth.currentUser, {
      displayName: cleanName,
      photoURL: cleanPhoto,
    });

    const refreshed = {
      ...auth.currentUser,
      displayName: cleanName,
      photoURL: cleanPhoto,
    };
    await syncJwtToken(refreshed);
    setUser(refreshed);
  };

  const logoutUser = async () => {
    setLoading(true);
    try {
      localStorage.removeItem("ideavault-token");
      await signOut(auth);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        registerUser,
        loginUser,
        loginWithGoogle,
        updateUserProfile,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

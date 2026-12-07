import { auth, googleProvider } from "./../../utils/firebase";

import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router";
import { useAppDispatch } from "./useAppDispatch";
import { googleAuthUser } from "../../features/auth/authThunks";
import { clearAuthError } from "../../features/auth/authSlice";

export function useGoogleLogin() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [googleError, setGoogleError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    if (isGoogleLoading) return;

    setIsGoogleLoading(true);
    setGoogleError(null);
    dispatch(clearAuthError());

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const idToken = await result.user.getIdToken();
      const user = await dispatch(googleAuthUser({ idToken })).unwrap();
      if (user.role === "USER") {
        navigate("/user/dashboard", { replace: true });
      } else {
        navigate("/admin/dashboard", { replace: true });
      }
    } catch (error: unknown) {
      console.error("Google authentication failed:", error);

      const firebaseError = error as {
        code?: string;
        message?: string;
      };

      if (
        firebaseError.code === "auth/popup-closed-by-user" ||
        firebaseError.code === "auth/cancelled-popup-request"
      ) {
        setGoogleError("Google sign-in was cancelled.");
      } else if (firebaseError.code === "auth/popup-blocked") {
        setGoogleError("Popup was blocked. Please allow popups and try again.");
      } else if (firebaseError.code === "auth/network-request-failed") {
        setGoogleError("Network error. Please check your internet connection.");
      } else if (firebaseError.code) {
        setGoogleError(
          firebaseError.message || "Google authentication failed.",
        );
      } else {
        setGoogleError(
          typeof error === "string"
            ? error
            : "Unable to sign in with Google. Please try again.",
        );
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return {
    handleGoogleLogin,
    isGoogleLoading,
    googleError,
  };
}

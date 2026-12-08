
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

//you can use this firebaseConfig for local development, but for production, use environment variables for security


// const firebaseConfig = {
//   apiKey: "AIzaSyC0FKN9kFjJj55EMRez97brYdPQvgtyMWY",
//   authDomain: "resolvex-7e465.firebaseapp.com",
//   projectId: "resolvex-7e465",
//   storageBucket: "resolvex-7e465.firebasestorage.app",
//   messagingSenderId: "783539462985",
//   appId: "1:783539462985:web:3fd792e3996ba8e11b7098",
//   measurementId: "G-2D6H3XWMG4"
// };

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()

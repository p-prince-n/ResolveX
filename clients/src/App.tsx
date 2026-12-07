// import { onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
// import { useEffect, useState } from "react";
// import { auth, googleProvider } from "./utils/firebase";

// const App = () => {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   // Listen to auth state changes (persists login across page refreshes)
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//     });
//     return () => unsubscribe();
//   }, []);

//   const handleGoogleLogin = async (): Promise<void> => {
//     setError(null);
//     try {
//       await signInWithPopup(auth, googleProvider);
//     } catch (err) {
//       if (err instanceof Error) {
//         setError(err.message);
//       } else {
//         setError("An unexpected error occurred during sign-in.");
//       }
//     }
//   };

//   const handleLogout = async (): Promise<void> => {
//     setError(null);
//     try {
//       await signOut(auth);
//     } catch (err) {
//       if (err instanceof Error) {
//         setError(err.message);
//       }
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#030712] text-[#94A3B8] flex items-center justify-center">
//         Checking session...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#030712] text-[#F9FAFB] flex flex-col items-center justify-center p-4">
//       <div className="bg-[#0B1329] border border-[#172544] p-8 rounded-xl shadow-lg text-center max-w-sm w-full">
//         {user ? (
//           <div className="space-y-4">
//             {user.photoURL && (
//               <img
//                 src={user.photoURL}
//                 alt={user.displayName ?? "User Avatar"}
//                 className="w-16 h-16 rounded-full mx-auto border border-[#1F293D]"
//               />
//             )}
//             <div>
//               <h2 className="text-xl font-semibold">
//                 {user.displayName ?? "Welcome"}
//               </h2>
//               <p className="text-sm text-[#94A3B8]">{user.email}</p>
//             </div>
//             <button
//               onClick={handleLogout}
//               className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition cursor-pointer"
//             >
//               Sign Out
//             </button>
//           </div>
//         ) : (
//           <div className="space-y-4">
//             <h1 className="text-2xl font-bold">Welcome to ResolveX</h1>
//             <p className="text-sm text-[#94A3B8]">
//               Sign in with your Google account to continue
//             </p>
//             <button
//               onClick={handleGoogleLogin}
//               className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition cursor-pointer"
//             >
//               Sign in with Google
//             </button>
//           </div>
//         )}

//         {error && (
//           <p className="mt-4 text-xs text-red-400 bg-red-950/50 border border-red-800 p-2 rounded">
//             {error}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default App;

import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router';
import HomePage from './Page/HomePage';
import AdminPage from './Page/AdminPage';
import UserPage from './Page/UserPage';
import LoginPage from './Page/LoginPage';
import SignUpPage from './Page/SignUpPage';

const router=createBrowserRouter([
  {
    path: "/",
    element:<HomePage/>
  },
  {
    path: "/admin/:id",
    element: <AdminPage/>
  },
  {
    path: "/user/:id",
    element:<UserPage/>
  },
  {
    path: "/login",
    element: <LoginPage/>
  },
  {
    path: "/signup",
    element:<SignUpPage/>
  }
])

const App = () => {
  
  return (
    <RouterProvider router={router} />
  )
}

export default App

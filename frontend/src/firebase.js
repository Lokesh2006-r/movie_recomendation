// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔥 Replace below with your own Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCTeAQvbZgm38oFnplRgD2IhA9m-cVHKhM",
  authDomain: "movie-recommender-9b274.firebaseapp.com",
  projectId: "movie-recommender-9b274",
  storageBucket: "movie-recommender-9b274.firebasestorage.app",
  messagingSenderId: "892373485851",
  appId: "1:892373485851:web:46f0e7de150a5eb65b2bbe",
  // measurementId: "G-ZJ6JXJYZYW"
};


// Initialize Firebase
// const app = initializeApp(firebaseConfig);
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;

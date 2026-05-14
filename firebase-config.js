// firebase-config.js - Vanilla JavaScript Version

// REPLACE these values with YOUR actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyD9_lNWQp-FAU8bbD7R3UMUwuGr-eTUqCk",
  authDomain: "food-hub-59038.firebaseapp.com",
  projectId: "food-hub-59038",
  storageBucket: "food-hub-59038.firebasestorage.app",
  messagingSenderId: "590007687902",
  appId: "1:590007687902:web:d03ec666d1351e0a8f404f"
};

// Import Firebase (using CDN - no npm needed!)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Export so other files can use them
export { auth, db };
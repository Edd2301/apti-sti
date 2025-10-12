import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
//import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDzMU5wbfk-I0qasHsjvy4-SRcqGMDqulw",
  authDomain: "apti-sti.firebaseapp.com",
  projectId: "apti-sti",
  storageBucket: "apti-sti.firebasestorage.app",
  messagingSenderId: "411917771417",
  appId: "1:411917771417:web:507a6c174fb3a3d8ad8e08",
  measurementId: "G-5MH6NSVMSL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app); // ✅ Fixed — auth now modular

export { app, db, analytics, auth };

import { auth, db } from "./firebase.js";
import { doc, setDoc, getDoc, collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

// Login function
export function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// Signup function
export async function signup(email, password, userData) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  // Save additional user data to Firestore
  await setDoc(doc(db, "users", user.uid), {
    name: userData.name,
    email: userData.email,
    role: userData.role,
    unit: userData.unit || null,
    createdAt: new Date()
  });
  return userCredential;
}

// Logout function
export function logout() {
  return signOut(auth);
}

// Auth state observer
export function onAuthStateChange(callback) {
  return onAuthStateChanged(auth, callback);
}

// Forgot password function
export function resetPassword(email) {
  return sendPasswordResetEmail(auth, email, {
    url: "http://127.0.0.1:5500/index.html" // ✅ localhost redirect
  });
}

// Get user profile from Firestore
export async function getUserProfile(uid) {
  const docRef = doc(db, "users", uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data();
  } else {
    throw new Error("User profile not found");
  }
}

// Check if email belongs to an admin user
export async function getUserProfileByEmail(email) {
  const q = query(collection(db, "users"), where("email", "==", email));
  const querySnapshot = await getDocs(q);
  if (!querySnapshot.empty) {
    return querySnapshot.docs[0].data();
  } else {
    throw new Error("User profile not found for this email.");
  }
}
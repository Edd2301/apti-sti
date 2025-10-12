// Tenant functions
import { getFirestore, collection, getDocs, addDoc, updateDoc, doc, query, where } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import { db, app } from "./firebase.js";


// /common/js/tenant.js
import { db } from "./firebase.js";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

document.addEventListener("DOMContentLoaded", () => {
  const tbody = document.getElementById("documentsTable");

  const q = query(collection(db, "documents"), orderBy("uploadedAt", "desc"));
  onSnapshot(q, (snapshot) => {
    tbody.innerHTML = "";
    snapshot.forEach((doc) => {
      const data = doc.data();
      const date = data.uploadedAt
        ? new Date(data.uploadedAt.seconds * 1000).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })
        : "N/A";

      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${doc.id}</td>
        <td><a href="${data.url}" target="_blank" class="text-decoration-none text-primary">${data.fileName}</a></td>
        <td>${data.category}</td>
        <td>${date}</td>
        <td>
          <a href="${data.url}" target="_blank" class="btn btn-sm btn-outline-primary">
            <i class="bi bi-download"></i> Download
          </a>
        </td>
      `;
      tbody.appendChild(row);
    });
  });
});


const auth = getAuth(app);

// Get current user
export function getCurrentUser() {
  return auth.currentUser;
}

// Bills for current tenant
export async function getMyBills() {
  const user = getCurrentUser();
  if (!user) return [];
  const q = query(collection(db, "bills"), where("tenantId", "==", user.uid));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Maintenance requests for current tenant
export async function getMyMaintenanceRequests() {
  const user = getCurrentUser();
  if (!user) return [];
  const q = query(collection(db, "maintenance"), where("tenantId", "==", user.uid));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function submitMaintenanceRequest(requestData) {
  const user = getCurrentUser();
  if (!user) throw new Error("User not authenticated");
  return await addDoc(collection(db, "maintenance"), {
    ...requestData,
    tenantId: user.uid,
    status: "pending",
    createdAt: new Date()
  });
}

// Payments
export async function submitPayment(paymentData) {
  const user = getCurrentUser();
  if (!user) throw new Error("User not authenticated");
  return await addDoc(collection(db, "payments"), {
    ...paymentData,
    tenantId: user.uid,
    submittedAt: new Date()
  });
}

export async function getMyPayments() {
  const user = getCurrentUser();
  if (!user) return [];
  const q = query(collection(db, "payments"), where("tenantId", "==", user.uid));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Documents
export async function getMyDocuments() {
  const user = getCurrentUser();
  if (!user) return [];
  const q = query(collection(db, "documents"), where("tenantId", "==", user.uid));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function uploadDocument(documentData) {
  const user = getCurrentUser();
  if (!user) throw new Error("User not authenticated");
  return await addDoc(collection(db, "documents"), {
    ...documentData,
    tenantId: user.uid,
    uploadedAt: new Date()
  });
}

// Announcements (public)
export async function getAnnouncements() {
  const querySnapshot = await getDocs(collection(db, "announcements"));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Units for current tenant
export async function getMyUnit() {
  const user = getCurrentUser();
  if (!user) return null;
  const q = query(collection(db, "units"), where("tenantId", "==", user.uid));
  const querySnapshot = await getDocs(q);
  if (querySnapshot.empty) return null;
  const doc = querySnapshot.docs[0];
  return { id: doc.id, ...doc.data() };
}

// SMS/Email (for tenant to view sent messages)
export async function getMyMessages() {
  const user = getCurrentUser();
  if (!user) return [];
  const q = query(collection(db, "messages"), where("tenantId", "==", user.uid));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

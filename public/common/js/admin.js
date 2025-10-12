// Admin functions
import { getFirestore, collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import { db } from "./firebase.js";

// /common/js/admin.js
import { db, storage } from "./firebase.js";
import {
  collection,
  addDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

document.addEventListener("DOMContentLoaded", () => {
  const uploadBtn = document.getElementById("saveDocument");
  const uploadModal = bootstrap.Modal.getInstance(document.getElementById("uploadModal")) ||
    new bootstrap.Modal(document.getElementById("uploadModal"));

  uploadBtn.addEventListener("click", async () => {
    const tenant = document.getElementById("documentTenant").value.trim();
    const category = document.getElementById("documentCategory").value.trim();
    const fileInput = document.getElementById("documentFile");
    const file = fileInput.files[0];

    if (!tenant || !category || !file) {
      alert("⚠️ Please fill all fields and select a file.");
      return;
    }

    try {
      // Upload file to Firebase Storage
      const storageRef = ref(storage, `documents/${tenant}/${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on("state_changed",
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          uploadBtn.innerHTML = `Uploading... ${progress.toFixed(0)}%`;
          uploadBtn.disabled = true;
        },
        (error) => alert("❌ Upload failed: " + error.message),
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);

          // Save file info in Firestore
          await addDoc(collection(db, "documents"), {
            tenant: tenant,
            category: category,
            fileName: file.name,
            url: downloadURL,
            uploadedAt: serverTimestamp()
          });

          alert("✅ Document uploaded successfully!");
          uploadModal.hide();
          document.getElementById("uploadForm").reset();
          uploadBtn.innerHTML = "Upload";
          uploadBtn.disabled = false;
        }
      );
    } catch (err) {
      console.error(err);
      alert("Error: " + err.message);
    }
  });
});
// Admin functions 

// Tenants management
export async function getTenants() {
  const querySnapshot = await getDocs(collection(db, "tenants"));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function addTenant(tenantData) {
  return await addDoc(collection(db, "tenants"), tenantData);
}

export async function updateTenant(id, tenantData) {
  const tenantRef = doc(db, "tenants", id);
  return await updateDoc(tenantRef, tenantData);
}

export async function deleteTenant(id) {
  return await deleteDoc(doc(db, "tenants", id));
}

// Units management
export async function getUnits() {
  const querySnapshot = await getDocs(collection(db, "units"));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function addUnit(unitData) {
  return await addDoc(collection(db, "units"), unitData);
}

export async function updateUnit(id, unitData) {
  const unitRef = doc(db, "units", id);
  return await updateDoc(unitRef, unitData);
}

export async function deleteUnit(id) {
  return await deleteDoc(doc(db, "units", id));
}

// Bills management
export async function getBills() {
  const querySnapshot = await getDocs(collection(db, "bills"));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function addBill(billData) {
  return await addDoc(collection(db, "bills"), billData);
}

// Maintenance management
export async function getMaintenanceRequests() {
  const querySnapshot = await getDocs(collection(db, "maintenance"));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function updateMaintenanceStatus(id, status) {
  const maintenanceRef = doc(db, "maintenance", id);
  return await updateDoc(maintenanceRef, { status });
}

// Announcements
export async function addAnnouncement(announcementData) {
  return await addDoc(collection(db, "announcements"), announcementData);
}

export async function getAnnouncements() {
  const querySnapshot = await getDocs(collection(db, "announcements"));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyBZ_AoD4zewFFbUlgLK5eZ5QAmYBuI_8Pw",
  authDomain: "dashboard-32870.firebaseapp.com",
  projectId: "dashboard-32870",
  storageBucket: "dashboard-32870.firebasestorage.app",
  messagingSenderId: "611375860259",
  appId: "1:611375860259:web:4fd03cffe8634dbbc8ff96",
  measurementId: "G-GXKC3LFT24"
};

const app = initializeApp(firebaseConfig);

// ✅ correct export
export const messaging = getMessaging(app);
// js/firebase.js
// Koneksi Firebase untuk aplikasi VERIFI

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBWII7rhqk-h1_CK9syE2RTdSoa0wO6Ifw",
  authDomain: "verify-v2-b89a4.firebaseapp.com",
  projectId: "verify-v2-b89a4",
  storageBucket: "verify-v2-b89a4.firebasestorage.app",
  messagingSenderId: "868585239794",
  appId: "1:868585239794:web:0c86e6afa33ec28a310c6b"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
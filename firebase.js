import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  doc,
  getDoc,
  updateDoc,
  onSnapshot,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBZHb-6d2aiI3H7mReb8v689CMFv9qvHM0",
  authDomain: "autocuidado-1d388.firebaseapp.com",
  projectId: "autocuidado-1d388",
  storageBucket: "autocuidado-1d388.firebasestorage.app",
  messagingSenderId: "194148420671",
  appId: "1:194148420671:web:4e9b1bfe426972fd80fc8a",
  measurementId: "G-2YMD2TCCG3"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export {
  db,
  collection,
  addDoc,
  doc,
  getDoc,
  updateDoc,
  onSnapshot,
  setDoc
};
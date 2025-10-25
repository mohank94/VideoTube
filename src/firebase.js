// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCdyzCnjBnbPFk3ItIMqQkhwxHnJ7WaSg8",
  authDomain: "ai-panorix-videos.firebaseapp.com",
  projectId: "ai-panorix-videos",
  storageBucket: "ai-panorix-videos.appspot.com",
  messagingSenderId: "636484019327",
  appId: "1:636484019327:web:69cdf1e07c4ed8abbdcb4a",
  measurementId: "G-0S8P15VBEW",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
// Set persistence to LOCAL to maintain the session
setPersistence(auth, browserLocalPersistence);

export { auth };
export const storage = getStorage(app);

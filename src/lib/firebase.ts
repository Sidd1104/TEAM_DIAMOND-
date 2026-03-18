import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCt949zBZi9PmBtsfOQpAWZ1m52igyZ_B8",
  authDomain: "sharp-ai-7f0c1.firebaseapp.com",
  projectId: "sharp-ai-7f0c1",
  storageBucket: "sharp-ai-7f0c1.firebasestorage.app",
  messagingSenderId: "838564589705",
  appId: "1:838564589705:web:f0138320a4643ae7d5d658",
  measurementId: "G-QRK5SP38SR"
};

// Initialize Firebase only once
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Firestore database reference
export const db = getFirestore(app);

export default app;

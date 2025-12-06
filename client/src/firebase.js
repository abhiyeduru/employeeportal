import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAQT5wYGkSRfhB6IX_wayiP8zcpX_0_2bg",
  authDomain: "employeeportal-53fca.firebaseapp.com",
  projectId: "employeeportal-53fca",
  storageBucket: "employeeportal-53fca.firebasestorage.app",
  messagingSenderId: "1095946237904",
  appId: "1:1095946237904:web:00e1c0b004795320acabd5",
  measurementId: "G-KWWJYH93PQ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

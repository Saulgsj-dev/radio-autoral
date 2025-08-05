// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth, updateProfile } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBJgUq-pIG_cbhnB2fGvNECGFma4AAfn3U",
  authDomain: "hub-de-criadores.firebaseapp.com",
  projectId: "hub-de-criadores",
  storageBucket: "hub-de-criadores.firebasestorage.app",
  messagingSenderId: "894184924232",
  appId: "1:894184924232:web:dc555a0075f6bc1233247d"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export { updateProfile };
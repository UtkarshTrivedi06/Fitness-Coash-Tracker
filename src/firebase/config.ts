
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBZCkFyrs8uCxFxCYA9jTO4NuItJ6wGUWI",
  authDomain: "studio-2317760213-19148.firebaseapp.com",
  projectId: "studio-2317760213-19148",
  storageBucket: "studio-2317760213-19148.firebasestorage.app",
  messagingSenderId: "619344121894",
  appId: "1:619344121894:web:199d75715e188a5b4f96e7"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

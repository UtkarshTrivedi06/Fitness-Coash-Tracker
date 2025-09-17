import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "studio-2317760213-19148",
  appId: "1:619344121894:web:199d75715e188a5b4f96e7",
  storageBucket: "studio-2317760213-19148.firebasestorage.app",
  apiKey: "AIzaSyBZCkFyrs8uCxFxCYA9jTO4NuItJ6wGUWI",
  authDomain: "studio-2317760213-19148.firebaseapp.com",
  messagingSenderId: "619344121894"
};

const app: FirebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth: Auth = getAuth(app);
const db: Firestore = getFirestore(app);

export { app, auth, db };

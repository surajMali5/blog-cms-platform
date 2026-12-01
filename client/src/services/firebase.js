import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Optional client SDK. Image uploads go through the API by default,
// so the app works even when these variables are empty.
export const firebaseApp = config.apiKey ? initializeApp(config) : null;
export const storage = firebaseApp ? getStorage(firebaseApp) : null;

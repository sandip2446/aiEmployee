// Import the functions you need from the SDKs you need
// Using CDN imports for browser compatibility (no build step required)
console.log('🔄 Loading Firebase module...');

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-analytics.js";
import { getDatabase, ref, push, set, get, update, remove, onValue } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

console.log('✅ Firebase imports loaded successfully');

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyApQ0aFvWZfAHUB_C23HhOKYl0RH1_DCwo",
  authDomain: "aichat-fffcd.firebaseapp.com",
  databaseURL: "https://aichat-fffcd-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "aichat-fffcd",
  storageBucket: "aichat-fffcd.firebasestorage.app",
  messagingSenderId: "370142447199",
  appId: "1:370142447199:web:d23babfcee40a889147dea",
  measurementId: "G-B06894W4KK"
};

try {
  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const database = getDatabase(app);
  const auth = getAuth(app);

  // Make database and functions available globally for use in other scripts
  window.firebaseDatabase = database;
  window.firebaseAuth = auth;
  window.firebaseRef = ref;
  window.firebasePush = push;
  window.firebaseSet = set;
  window.firebaseGet = get;
  window.firebaseUpdate = update;
  window.firebaseRemove = remove;
  window.firebaseOnValue = onValue;
  window.firebaseReady = true;
  window.firebaseInitialized = true;

  console.log('✅ Firebase initialized and ready');
  console.log('📊 Database URL:', firebaseConfig.databaseURL);
  console.log('🔑 Project ID:', firebaseConfig.projectId);

  // Dispatch event to notify that Firebase is ready
  window.dispatchEvent(new CustomEvent('firebaseReady'));
  
} catch (error) {
  console.error('❌ Firebase initialization error:', error);
  window.firebaseError = error;
  window.firebaseReady = false;
  window.firebaseInitialized = false;
  window.dispatchEvent(new CustomEvent('firebaseError', { detail: error }));
}
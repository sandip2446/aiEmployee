// Firebase Configuration - Legacy Script Tag Version (No ES Modules)
// This version uses the compat library which provides both v8 and v9 APIs

(function() {
  'use strict';
  
  console.log('🔄 Loading Firebase (legacy mode - using compat library)...');
  
  // Load Firebase compat library (provides both v8 and v9 APIs)
  const script = document.createElement('script');
  script.src = 'https://www.gstatic.com/firebasejs/12.7.0/firebase-app-compat.js';
  
  script.onload = function() {
    console.log('✅ Firebase app loaded, loading database...');
    
    // Load database compat
    const dbScript = document.createElement('script');
    dbScript.src = 'https://www.gstatic.com/firebasejs/12.7.0/firebase-database-compat.js';
    
    dbScript.onload = function() {
      console.log('✅ Firebase database loaded, loading auth...');
      
      // Load auth compat
      const authScript = document.createElement('script');
      authScript.src = 'https://www.gstatic.com/firebasejs/12.7.0/firebase-auth-compat.js';
      
      authScript.onload = function() {
        console.log('✅ Firebase auth loaded, initializing...');
        initializeFirebase();
      };
      
      authScript.onerror = function() {
        console.error('❌ Failed to load Firebase auth');
        initializeFirebase(); // Continue without auth
      };
      
      document.head.appendChild(authScript);
    };
    
    dbScript.onerror = function() {
      console.error('❌ Failed to load Firebase database');
      window.firebaseError = new Error('Failed to load Firebase database');
      window.dispatchEvent(new CustomEvent('firebaseError', { detail: { message: 'Failed to load Firebase database' } }));
    };
    
    document.head.appendChild(dbScript);
  };
  
  script.onerror = function() {
    console.error('❌ Failed to load Firebase app');
    window.firebaseError = new Error('Failed to load Firebase app');
    window.dispatchEvent(new CustomEvent('firebaseError', { detail: { message: 'Failed to load Firebase app' } }));
  };
  
  document.head.appendChild(script);
  
  function initializeFirebase() {
    try {
      // Your web app's Firebase configuration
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

      // Initialize Firebase using compat library (provides v8 API)
      const app = firebase.initializeApp(firebaseConfig);
      const database = firebase.database();
      const auth = firebase.auth ? firebase.auth() : null;

      // Make database and functions available globally (using v8 API style)
      window.firebaseDatabase = database;
      window.firebaseAuth = auth;
      window.firebaseRef = (db, path) => database.ref(path);
      window.firebasePush = (ref) => ref.push();
      window.firebaseSet = (ref, data) => ref.set(data);
      window.firebaseGet = (ref) => ref.once('value');
      window.firebaseUpdate = (ref, data) => ref.update(data);
      window.firebaseRemove = (ref) => ref.remove();
      window.firebaseOnValue = (ref, callback) => ref.on('value', callback);
      window.firebaseReady = true;
      window.firebaseInitialized = true;

      console.log('✅ Firebase initialized and ready (legacy mode)');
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
  }
})();

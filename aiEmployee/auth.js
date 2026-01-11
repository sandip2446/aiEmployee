// Authentication Module for User Management
// Handles signup, signin, signout, and profile management

// Wait for Firebase Auth to be ready
function waitForFirebaseAuth(maxWait = 5000) {
    return new Promise((resolve, reject) => {
        if (window.firebaseAuth && window.firebaseReady) {
            resolve(window.firebaseAuth);
            return;
        }
        
        const startTime = Date.now();
        const checkInterval = setInterval(() => {
            if (window.firebaseAuth && window.firebaseReady) {
                clearInterval(checkInterval);
                resolve(window.firebaseAuth);
            } else if (Date.now() - startTime > maxWait) {
                clearInterval(checkInterval);
                reject(new Error('Firebase Auth initialization timeout'));
            }
        }, 100);
        
        window.addEventListener('firebaseReady', () => {
            clearInterval(checkInterval);
            if (window.firebaseAuth) {
                resolve(window.firebaseAuth);
            } else {
                reject(new Error('Firebase Auth not available'));
            }
        }, { once: true });
    });
}

// Get current user
function getCurrentUser() {
    if (window.firebaseAuth) {
        return window.firebaseAuth.currentUser;
    }
    return null;
}

// Sign up with email and password
async function signUp(email, password, userData = {}) {
    try {
        const auth = await waitForFirebaseAuth();
        
        // Check if using v9 API (modular)
        if (auth && typeof auth.createUserWithEmailAndPassword === 'undefined') {
            // Using v9 modular API
            const { createUserWithEmailAndPassword } = await import("https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js");
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            
            // Save user profile data
            await saveUserProfile(user.uid, {
                email: user.email,
                displayName: userData.name || userData.displayName || '',
                phone: userData.phone || '',
                createdAt: new Date().toISOString(),
                ...userData
            });
            
            return { success: true, user: user };
        } else {
            // Using compat/v8 API
            const userCredential = await auth.createUserWithEmailAndPassword(email, password);
            const user = userCredential.user;
            
            // Save user profile data
            await saveUserProfile(user.uid, {
                email: user.email,
                displayName: userData.name || userData.displayName || '',
                phone: userData.phone || '',
                createdAt: new Date().toISOString(),
                ...userData
            });
            
            return { success: true, user: user };
        }
    } catch (error) {
        console.error('Sign up error:', error);
        return { success: false, error: error.message };
    }
}

// Sign in with email and password
async function signIn(email, password) {
    try {
        const auth = await waitForFirebaseAuth();
        
        // Check if using v9 API (modular)
        if (auth && typeof auth.signInWithEmailAndPassword === 'undefined') {
            // Using v9 modular API
            const { signInWithEmailAndPassword } = await import("https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js");
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            return { success: true, user: userCredential.user };
        } else {
            // Using compat/v8 API
            const userCredential = await auth.signInWithEmailAndPassword(email, password);
            return { success: true, user: userCredential.user };
        }
    } catch (error) {
        console.error('Sign in error:', error);
        return { success: false, error: error.message };
    }
}

// Sign out
async function signOut() {
    try {
        const auth = await waitForFirebaseAuth();
        
        if (auth && typeof auth.signOut === 'function') {
            await auth.signOut();
            // Clear session storage
            sessionStorage.removeItem('chatSessionId');
            sessionStorage.removeItem('userId');
            return { success: true };
        } else {
            // Using v9 modular API
            const { signOut } = await import("https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js");
            await signOut(auth);
            sessionStorage.removeItem('chatSessionId');
            sessionStorage.removeItem('userId');
            return { success: true };
        }
    } catch (error) {
        console.error('Sign out error:', error);
        return { success: false, error: error.message };
    }
}

// Save user profile to database
async function saveUserProfile(userId, profileData) {
    try {
        const db = await waitForFirebase();
        if (!db) {
            console.error('Database not available');
            return false;
        }
        
        const userRef = window.firebaseRef(db, `users/${userId}`);
        await window.firebaseUpdate(userRef, {
            ...profileData,
            updatedAt: new Date().toISOString()
        });
        
        return true;
    } catch (error) {
        console.error('Error saving user profile:', error);
        return false;
    }
}

// Get user profile from database
async function getUserProfile(userId) {
    try {
        const db = await waitForFirebase();
        if (!db) {
            return null;
        }
        
        const userRef = window.firebaseRef(db, `users/${userId}`);
        const snapshot = await window.firebaseGet(userRef);
        
        if (snapshot.exists()) {
            return snapshot.val();
        }
        return null;
    } catch (error) {
        console.error('Error getting user profile:', error);
        return null;
    }
}

// Update user profile
async function updateUserProfile(userId, updates) {
    try {
        const db = await waitForFirebase();
        if (!db) {
            return false;
        }
        
        const userRef = window.firebaseRef(db, `users/${userId}`);
        await window.firebaseUpdate(userRef, {
            ...updates,
            updatedAt: new Date().toISOString()
        });
        
        return true;
    } catch (error) {
        console.error('Error updating user profile:', error);
        return false;
    }
}

// Listen to auth state changes
function onAuthStateChanged(callback) {
    waitForFirebaseAuth().then(auth => {
        if (auth && typeof auth.onAuthStateChanged === 'function') {
            auth.onAuthStateChanged(callback);
        } else {
            // Fallback: check periodically
            setInterval(() => {
                const user = getCurrentUser();
                callback(user);
            }, 1000);
        }
    }).catch(error => {
        console.error('Error setting up auth listener:', error);
    });
}

// Wait for Firebase database (from dataStorage.js)
function waitForFirebase(maxWait = 5000) {
    return new Promise((resolve, reject) => {
        if (window.firebaseDatabase && window.firebaseReady) {
            resolve(window.firebaseDatabase);
            return;
        }
        
        const startTime = Date.now();
        const checkInterval = setInterval(() => {
            if (window.firebaseDatabase && window.firebaseReady) {
                clearInterval(checkInterval);
                resolve(window.firebaseDatabase);
            } else if (Date.now() - startTime > maxWait) {
                clearInterval(checkInterval);
                reject(new Error('Firebase initialization timeout'));
            }
        }, 100);
        
        window.addEventListener('firebaseReady', () => {
            clearInterval(checkInterval);
            resolve(window.firebaseDatabase);
        }, { once: true });
    });
}

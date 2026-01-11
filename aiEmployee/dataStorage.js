// Data Storage for Business Dashboard
// Stores chat logs and appointments in Firebase Realtime Database

// Wait for Firebase to be ready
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
                console.log('✅ Firebase is now ready');
                resolve(window.firebaseDatabase);
            } else if (Date.now() - startTime > maxWait) {
                clearInterval(checkInterval);
                reject(new Error('Firebase initialization timeout'));
            }
        }, 100);
        
        // Also listen for the ready event
        window.addEventListener('firebaseReady', () => {
            clearInterval(checkInterval);
            resolve(window.firebaseDatabase);
        }, { once: true });
    });
}

// Initialize Firebase database reference
function getDB() {
    if (!window.firebaseDatabase) {
        console.warn('⚠️ Firebase not initialized yet, will wait...');
        return null;
    }
    return window.firebaseDatabase;
}

// Get or create session ID
function getSessionId() {
    let sessionId = sessionStorage.getItem('chatSessionId');
    if (!sessionId) {
        sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        sessionStorage.setItem('chatSessionId', sessionId);
    }
    return sessionId;
}

// Test Firebase connection
async function testFirebaseConnection() {
    try {
        const db = await waitForFirebase();
        if (!db) {
            console.error('❌ Firebase database not available');
            return false;
        }

        console.log('🧪 Testing Firebase connection...');
        const testRef = window.firebaseRef(db, 'test');
        const testData = {
            test: true,
            timestamp: new Date().toISOString(),
            message: 'Firebase connection test'
        };
        
        await window.firebaseSet(testRef, testData);
        console.log('✅ Test write successful');
        
        // Read it back
        const snapshot = await window.firebaseGet(testRef);
        if (snapshot.exists()) {
            console.log('✅ Test read successful:', snapshot.val());
            // Clean up
            await window.firebaseRemove(testRef);
            console.log('✅ Test cleanup successful');
            return true;
        }
        return false;
    } catch (error) {
        console.error('❌ Firebase connection test failed:', error);
        console.error('Error details:', {
            message: error.message,
            code: error.code,
            stack: error.stack
        });
        return false;
    }
}

// Log a chat message to Firebase
async function logChatMessage(message, isUser, source = null, timestamp = null) {
    try {
        // Wait for Firebase to be ready
        const db = await waitForFirebase();
        
        if (!db) {
            console.error('❌ Firebase database not available after waiting');
            return null;
        }

        if (!message || message.trim() === '') {
            console.warn('⚠️ Empty message, not saving');
            return null;
        }

        const sessionId = getSessionId();
        const userId = typeof getCurrentUser === 'function' ? (getCurrentUser()?.uid || null) : null;
        const chatRef = window.firebaseRef(db, 'chats');
        const newChatRef = window.firebasePush(chatRef);
        
        const chatEntry = {
            id: newChatRef.key,
            sessionId: sessionId,
            userId: userId,
            message: String(message).substring(0, 10000), // Limit message length
            isUser: Boolean(isUser),
            source: source || null,
            timestamp: timestamp || new Date().toISOString()
        };
        
        console.log('💾 Saving chat message to Firebase:', {
            id: chatEntry.id,
            isUser: chatEntry.isUser,
            messageLength: chatEntry.message.length,
            sessionId: sessionId,
            ref: newChatRef.key,
            dbUrl: db.app.options.databaseURL
        });
        
        await window.firebaseSet(newChatRef, chatEntry);
        console.log('✅ Chat message saved to Firebase successfully:', chatEntry.id);
        
        // Verify it was saved
        const verifyRef = window.firebaseRef(db, `chats/${newChatRef.key}`);
        const verifySnapshot = await window.firebaseGet(verifyRef);
        if (verifySnapshot.exists()) {
            console.log('✅ Verified: Message exists in database');
        } else {
            console.warn('⚠️ Warning: Message may not have been saved');
        }
        
        return chatEntry;
    } catch (error) {
        console.error('❌ Error logging chat message:', error);
        console.error('Error details:', {
            message: error.message,
            code: error.code,
            name: error.name
        });
        
        // Try one more time after a delay
        setTimeout(async () => {
            try {
                if (window.firebaseDatabase) {
                    console.log('🔄 Retrying to save chat message...');
                    await logChatMessage(message, isUser, source, timestamp);
                }
            } catch (retryError) {
                console.error('❌ Retry failed:', retryError);
            }
        }, 2000);
        return null;
    }
}

// Log an appointment to Firebase
async function logAppointment(phoneModel, serviceType, price, time, warranty, day, timeSlot, customerInfo = {}) {
    try {
        // Wait for Firebase to be ready
        const db = await waitForFirebase();
        
        if (!db) {
            console.error('❌ Firebase database not available after waiting');
            return null;
        }

        const sessionId = getSessionId();
        const userId = typeof getCurrentUser === 'function' ? (getCurrentUser()?.uid || null) : null;
        const appointmentsRef = window.firebaseRef(db, 'appointments');
        const newAppointmentRef = window.firebasePush(appointmentsRef);
        
        const appointment = {
            id: newAppointmentRef.key,
            sessionId: sessionId,
            userId: userId,
            phoneModel: phoneModel || 'Not specified',
            serviceType: serviceType || 'Not specified',
            serviceName: serviceType === 'screen' ? 'Screen Repair' : 
                         serviceType === 'battery' ? 'Battery Replacement' :
                         serviceType === 'charging' ? 'Charging Port Repair' :
                         serviceType === 'water' ? 'Water Damage Repair' : 'Phone Repair',
            price: price || 'Contact for quote',
            repairTime: time || '30-60 min',
            warranty: warranty || '90 days',
            day: day || 'Not specified',
            timeSlot: timeSlot || 'Not specified',
            status: 'pending', // pending, confirmed, completed, cancelled
            createdAt: new Date().toISOString(),
            customerInfo: customerInfo
        };
        
        console.log('💾 Saving appointment to Firebase:', {
            id: appointment.id,
            phoneModel: appointment.phoneModel,
            serviceType: appointment.serviceType
        });
        
        await window.firebaseSet(newAppointmentRef, appointment);
        console.log('✅ Appointment saved to Firebase successfully:', appointment.id);
        return appointment;
    } catch (error) {
        console.error('❌ Error logging appointment:', error);
        return null;
    }
}

// Get all chat logs from Firebase
async function getAllChatLogs() {
    try {
        const db = await waitForFirebase();
        if (!db) {
            console.warn('⚠️ Firebase not available, returning empty array');
            return [];
        }

        const chatsRef = window.firebaseRef(db, 'chats');
        const snapshot = await window.firebaseGet(chatsRef);
        
        if (snapshot.exists()) {
            const chats = [];
            snapshot.forEach((childSnapshot) => {
                chats.push(childSnapshot.val());
            });
            console.log('📥 Retrieved', chats.length, 'chats from Firebase');
            return chats;
        }
        console.log('ℹ️ No chats found in Firebase');
        return [];
    } catch (error) {
        console.error('❌ Error getting chat logs:', error);
        return [];
    }
}

// Get all appointments from Firebase
async function getAllAppointments() {
    try {
        const db = await waitForFirebase();
        if (!db) {
            console.warn('⚠️ Firebase not available, returning empty array');
            return [];
        }

        const appointmentsRef = window.firebaseRef(db, 'appointments');
        const snapshot = await window.firebaseGet(appointmentsRef);
        
        if (snapshot.exists()) {
            const appointments = [];
            snapshot.forEach((childSnapshot) => {
                appointments.push(childSnapshot.val());
            });
            console.log('📥 Retrieved', appointments.length, 'appointments from Firebase');
            return appointments;
        }
        console.log('ℹ️ No appointments found in Firebase');
        return [];
    } catch (error) {
        console.error('❌ Error getting appointments:', error);
        return [];
    }
}

// Get chat logs by session
async function getChatLogsBySession(sessionId) {
    const chats = await getAllChatLogs();
    return chats.filter(chat => chat.sessionId === sessionId);
}

// Get appointments by status
async function getAppointmentsByStatus(status) {
    const appointments = await getAllAppointments();
    return appointments.filter(apt => apt.status === status);
}

// Update appointment status in Firebase
async function updateAppointmentStatus(appointmentId, newStatus) {
    try {
        const db = await waitForFirebase();
        if (!db) {
            console.error('❌ Firebase not available');
            return null;
        }

        const appointmentRef = window.firebaseRef(db, `appointments/${appointmentId}`);
        await window.firebaseUpdate(appointmentRef, {
            status: newStatus,
            updatedAt: new Date().toISOString()
        });
        
        console.log('✅ Appointment status updated:', appointmentId, '->', newStatus);
        
        // Get updated appointment
        const snapshot = await window.firebaseGet(appointmentRef);
        if (snapshot.exists()) {
            return snapshot.val();
        }
        return null;
    } catch (error) {
        console.error('❌ Error updating appointment status:', error);
        return null;
    }
}

// Delete appointment from Firebase
async function deleteAppointment(appointmentId) {
    try {
        const db = await waitForFirebase();
        if (!db) {
            console.error('❌ Firebase not available');
            return false;
        }

        const appointmentRef = window.firebaseRef(db, `appointments/${appointmentId}`);
        await window.firebaseRemove(appointmentRef);
        console.log('✅ Appointment deleted:', appointmentId);
        return true;
    } catch (error) {
        console.error('❌ Error deleting appointment:', error);
        return false;
    }
}

// Get statistics from Firebase
async function getStatistics() {
    try {
        const chats = await getAllChatLogs();
        const appointments = await getAllAppointments();
        
        const userMessages = chats.filter(c => c.isUser).length;
        const aiMessages = chats.filter(c => !c.isUser).length;
        const uniqueSessions = new Set(chats.map(c => c.sessionId)).size;
        
        const pendingAppointments = appointments.filter(a => a.status === 'pending').length;
        const confirmedAppointments = appointments.filter(a => a.status === 'confirmed').length;
        const completedAppointments = appointments.filter(a => a.status === 'completed').length;
        
        return {
            totalChats: chats.length,
            userMessages: userMessages,
            aiMessages: aiMessages,
            uniqueSessions: uniqueSessions,
            totalAppointments: appointments.length,
            pendingAppointments: pendingAppointments,
            confirmedAppointments: confirmedAppointments,
            completedAppointments: completedAppointments
        };
    } catch (error) {
        console.error('Error getting statistics:', error);
        return {
            totalChats: 0,
            userMessages: 0,
            aiMessages: 0,
            uniqueSessions: 0,
            totalAppointments: 0,
            pendingAppointments: 0,
            confirmedAppointments: 0,
            completedAppointments: 0
        };
    }
}

// Listen to real-time updates for appointments
async function listenToAppointments(callback) {
    try {
        const db = await waitForFirebase();
        if (!db) {
            console.error('❌ Firebase not available for appointments listener');
            // Retry after delay
            setTimeout(() => listenToAppointments(callback), 2000);
            return null;
        }

        console.log('🔍 Setting up appointments listener...');
        const appointmentsRef = window.firebaseRef(db, 'appointments');
        return window.firebaseOnValue(appointmentsRef, (snapshot) => {
            console.log('📡 Firebase appointments snapshot received:', snapshot.exists());
            if (snapshot.exists()) {
                const appointments = [];
                snapshot.forEach((childSnapshot) => {
                    appointments.push(childSnapshot.val());
                });
                console.log('✅ Processed', appointments.length, 'appointments from Firebase');
                callback(appointments);
            } else {
                callback([]);
            }
        });
    } catch (error) {
        console.error('❌ Error listening to appointments:', error);
        return null;
    }
}

// Listen to real-time updates for chats
async function listenToChats(callback) {
    try {
        const db = await waitForFirebase();
        if (!db) {
            console.error('❌ Firebase not available for chats listener');
            // Retry after delay
            setTimeout(() => listenToChats(callback), 2000);
            return null;
        }

        console.log('🔍 Setting up chats listener...');
        const chatsRef = window.firebaseRef(db, 'chats');
        
        // Firebase onValue returns an unsubscribe function
        const unsubscribe = window.firebaseOnValue(chatsRef, (snapshot) => {
            try {
                console.log('📡 Firebase chats snapshot received:', snapshot.exists(), 'at', new Date().toLocaleTimeString());
                
                if (snapshot && snapshot.exists()) {
                    const chats = [];
                    snapshot.forEach((childSnapshot) => {
                        const chatData = childSnapshot.val();
                        if (chatData) {
                            chats.push(chatData);
                        }
                    });
                    console.log('✅ Processed', chats.length, 'chats from Firebase');
                    if (chats.length > 0) {
                        callback(chats);
                    } else {
                        callback([]);
                    }
                } else {
                    console.log('ℹ️ No chats in database yet');
                    callback([]);
                }
            } catch (error) {
                console.error('❌ Error processing snapshot:', error);
                callback([]);
            }
        }, (error) => {
            console.error('❌ Firebase listener error:', error);
            callback([]);
        });
        
        console.log('✅ Chats listener registered');
        return unsubscribe;
    } catch (error) {
        console.error('❌ Error setting up chats listener:', error);
        return null;
    }
}

// Make test function available globally
if (typeof window !== 'undefined') {
    window.testFirebaseConnection = testFirebaseConnection;
}

// Seed Data Script
// Run this script to populate the database with sample users and data
// Open browser console and run: seedDatabase()

async function seedDatabase() {
    console.log('🌱 Starting to seed database...');
    
    try {
        // Wait for Firebase to be ready
        const db = await waitForFirebase();
        if (!db) {
            console.error('❌ Firebase not available');
            return;
        }
        
        // Sample users data
        const sampleUsers = [
            {
                uid: 'user_001',
                email: 'john.doe@example.com',
                displayName: 'John Doe',
                name: 'John Doe',
                phone: '(555) 123-4567',
                createdAt: new Date('2024-01-15').toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                uid: 'user_002',
                email: 'jane.smith@example.com',
                displayName: 'Jane Smith',
                name: 'Jane Smith',
                phone: '(555) 234-5678',
                createdAt: new Date('2024-02-20').toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                uid: 'user_003',
                email: 'mike.johnson@example.com',
                displayName: 'Mike Johnson',
                name: 'Mike Johnson',
                phone: '(555) 345-6789',
                createdAt: new Date('2024-03-10').toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                uid: 'user_004',
                email: 'sarah.williams@example.com',
                displayName: 'Sarah Williams',
                name: 'Sarah Williams',
                phone: '(555) 456-7890',
                createdAt: new Date('2024-04-05').toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                uid: 'user_005',
                email: 'david.brown@example.com',
                displayName: 'David Brown',
                name: 'David Brown',
                phone: '(555) 567-8901',
                createdAt: new Date('2024-05-12').toISOString(),
                updatedAt: new Date().toISOString()
            }
        ];
        
        // Seed users
        console.log('👤 Seeding users...');
        for (const user of sampleUsers) {
            const userRef = window.firebaseRef(db, `users/${user.uid}`);
            await window.firebaseSet(userRef, user);
            console.log(`✅ Created user: ${user.displayName} (${user.email})`);
        }
        
        // Sample appointments
        const sampleAppointments = [
            {
                id: 'apt_001',
                userId: 'user_001',
                sessionId: 'session_user_001_001',
                phoneModel: 'iPhone 13 Pro',
                serviceType: 'screen',
                serviceName: 'Screen Repair',
                price: '$249',
                repairTime: '45-60 min',
                warranty: '90 days',
                day: 'Monday',
                timeSlot: '10:00 AM - 11:00 AM',
                status: 'confirmed',
                createdAt: new Date('2024-12-01T10:00:00').toISOString(),
                customerInfo: {
                    name: 'John Doe',
                    phone: '(555) 123-4567',
                    email: 'john.doe@example.com',
                    notes: 'Screen has cracks on the top right corner'
                }
            },
            {
                id: 'apt_002',
                userId: 'user_002',
                sessionId: 'session_user_002_001',
                phoneModel: 'Samsung Galaxy S21',
                serviceType: 'battery',
                serviceName: 'Battery Replacement',
                price: '$89',
                repairTime: '30-45 min',
                warranty: '90 days',
                day: 'Tuesday',
                timeSlot: '2:00 PM - 3:00 PM',
                status: 'pending',
                createdAt: new Date('2024-12-02T14:00:00').toISOString(),
                customerInfo: {
                    name: 'Jane Smith',
                    phone: '(555) 234-5678',
                    email: 'jane.smith@example.com',
                    notes: 'Battery drains very quickly'
                }
            },
            {
                id: 'apt_003',
                userId: 'user_001',
                sessionId: 'session_user_001_002',
                phoneModel: 'iPhone 12',
                serviceType: 'charging',
                serviceName: 'Charging Port Repair',
                price: '$79',
                repairTime: '30-45 min',
                warranty: '90 days',
                day: 'Wednesday',
                timeSlot: '11:00 AM - 12:00 PM',
                status: 'completed',
                createdAt: new Date('2024-11-25T11:00:00').toISOString(),
                completedAt: new Date('2024-11-25T12:00:00').toISOString(),
                customerInfo: {
                    name: 'John Doe',
                    phone: '(555) 123-4567',
                    email: 'john.doe@example.com'
                }
            },
            {
                id: 'apt_004',
                userId: 'user_003',
                sessionId: 'session_user_003_001',
                phoneModel: 'iPhone 14 Pro Max',
                serviceType: 'water',
                serviceName: 'Water Damage Repair',
                price: '$199',
                repairTime: '60-90 min',
                warranty: '90 days',
                day: 'Thursday',
                timeSlot: '9:00 AM - 10:30 AM',
                status: 'confirmed',
                createdAt: new Date('2024-12-03T09:00:00').toISOString(),
                customerInfo: {
                    name: 'Mike Johnson',
                    phone: '(555) 345-6789',
                    email: 'mike.johnson@example.com',
                    notes: 'Phone fell in water yesterday, not turning on'
                }
            },
            {
                id: 'apt_005',
                userId: 'user_004',
                sessionId: 'session_user_004_001',
                phoneModel: 'Samsung Galaxy S22',
                serviceType: 'screen',
                serviceName: 'Screen Repair',
                price: '$279',
                repairTime: '45-60 min',
                warranty: '90 days',
                day: 'Friday',
                timeSlot: '3:00 PM - 4:00 PM',
                status: 'pending',
                createdAt: new Date('2024-12-04T15:00:00').toISOString(),
                customerInfo: {
                    name: 'Sarah Williams',
                    phone: '(555) 456-7890',
                    email: 'sarah.williams@example.com'
                }
            },
            {
                id: 'apt_006',
                userId: 'user_002',
                sessionId: 'session_user_002_002',
                phoneModel: 'iPhone 11',
                serviceType: 'battery',
                serviceName: 'Battery Replacement',
                price: '$79',
                repairTime: '30-45 min',
                warranty: '90 days',
                day: 'Saturday',
                timeSlot: '10:00 AM - 11:00 AM',
                status: 'completed',
                createdAt: new Date('2024-11-20T10:00:00').toISOString(),
                completedAt: new Date('2024-11-20T11:00:00').toISOString(),
                customerInfo: {
                    name: 'Jane Smith',
                    phone: '(555) 234-5678',
                    email: 'jane.smith@example.com'
                }
            },
            {
                id: 'apt_007',
                userId: 'user_005',
                sessionId: 'session_user_005_001',
                phoneModel: 'iPhone 15',
                serviceType: 'screen',
                serviceName: 'Screen Repair',
                price: '$299',
                repairTime: '45-60 min',
                warranty: '90 days',
                day: 'Monday',
                timeSlot: '1:00 PM - 2:00 PM',
                status: 'confirmed',
                createdAt: new Date('2024-12-05T13:00:00').toISOString(),
                customerInfo: {
                    name: 'David Brown',
                    phone: '(555) 567-8901',
                    email: 'david.brown@example.com',
                    notes: 'Screen completely black, phone still works'
                }
            }
        ];
        
        // Seed appointments
        console.log('📅 Seeding appointments...');
        for (const appointment of sampleAppointments) {
            const aptRef = window.firebaseRef(db, `appointments/${appointment.id}`);
            await window.firebaseSet(aptRef, appointment);
            console.log(`✅ Created appointment: ${appointment.serviceName} for ${appointment.customerInfo.name}`);
        }
        
        // Sample chat messages
        const sampleChats = [
            // User 1 chats
            {
                id: 'chat_001',
                userId: 'user_001',
                sessionId: 'session_user_001_001',
                message: 'Hi, I need to repair my iPhone 13 Pro screen. It has cracks.',
                isUser: true,
                source: 'user',
                timestamp: new Date('2024-12-01T09:30:00').toISOString()
            },
            {
                id: 'chat_002',
                userId: 'user_001',
                sessionId: 'session_user_001_001',
                message: 'Hello! I can help you with that. Screen repair for iPhone 13 Pro is $249. Would you like to schedule an appointment?',
                isUser: false,
                source: 'ai',
                timestamp: new Date('2024-12-01T09:31:00').toISOString()
            },
            {
                id: 'chat_003',
                userId: 'user_001',
                sessionId: 'session_user_001_001',
                message: 'Yes, I would like to schedule for Monday at 10 AM.',
                isUser: true,
                source: 'user',
                timestamp: new Date('2024-12-01T09:32:00').toISOString()
            },
            // User 2 chats
            {
                id: 'chat_004',
                userId: 'user_002',
                sessionId: 'session_user_002_001',
                message: 'My Samsung Galaxy S21 battery is draining very fast. How much to replace it?',
                isUser: true,
                source: 'user',
                timestamp: new Date('2024-12-02T13:00:00').toISOString()
            },
            {
                id: 'chat_005',
                userId: 'user_002',
                sessionId: 'session_user_002_001',
                message: 'Battery replacement for Samsung Galaxy S21 is $89. The repair takes about 30-45 minutes. Would you like to book an appointment?',
                isUser: false,
                source: 'ai',
                timestamp: new Date('2024-12-02T13:01:00').toISOString()
            },
            {
                id: 'chat_006',
                userId: 'user_002',
                sessionId: 'session_user_002_001',
                message: 'Yes, Tuesday at 2 PM works for me.',
                isUser: true,
                source: 'user',
                timestamp: new Date('2024-12-02T13:02:00').toISOString()
            },
            // User 3 chats
            {
                id: 'chat_007',
                userId: 'user_003',
                sessionId: 'session_user_003_001',
                message: 'My iPhone 14 Pro Max fell in water yesterday and now it won\'t turn on. Can you fix it?',
                isUser: true,
                source: 'user',
                timestamp: new Date('2024-12-03T08:00:00').toISOString()
            },
            {
                id: 'chat_008',
                userId: 'user_003',
                sessionId: 'session_user_003_001',
                message: 'I can help with water damage repair. For iPhone 14 Pro Max, the service is $199 and takes 60-90 minutes. We need to act quickly with water damage. Can you come in today?',
                isUser: false,
                source: 'ai',
                timestamp: new Date('2024-12-03T08:01:00').toISOString()
            },
            {
                id: 'chat_009',
                userId: 'user_003',
                sessionId: 'session_user_003_001',
                message: 'Yes, I can come in Thursday morning at 9 AM.',
                isUser: true,
                source: 'user',
                timestamp: new Date('2024-12-03T08:02:00').toISOString()
            },
            // User 4 chats
            {
                id: 'chat_010',
                userId: 'user_004',
                sessionId: 'session_user_004_001',
                message: 'How much does it cost to repair a Samsung Galaxy S22 screen?',
                isUser: true,
                source: 'user',
                timestamp: new Date('2024-12-04T14:00:00').toISOString()
            },
            {
                id: 'chat_011',
                userId: 'user_004',
                sessionId: 'session_user_004_001',
                message: 'Screen repair for Samsung Galaxy S22 is $279. The repair takes 45-60 minutes and comes with a 90-day warranty. Would you like to schedule?',
                isUser: false,
                source: 'ai',
                timestamp: new Date('2024-12-04T14:01:00').toISOString()
            },
            // User 5 chats
            {
                id: 'chat_012',
                userId: 'user_005',
                sessionId: 'session_user_005_001',
                message: 'My iPhone 15 screen went completely black but the phone still works. Can you fix it?',
                isUser: true,
                source: 'user',
                timestamp: new Date('2024-12-05T12:00:00').toISOString()
            },
            {
                id: 'chat_013',
                userId: 'user_005',
                sessionId: 'session_user_005_001',
                message: 'Yes, I can fix that! Screen repair for iPhone 15 is $299. The repair takes 45-60 minutes. When would you like to come in?',
                isUser: false,
                source: 'ai',
                timestamp: new Date('2024-12-05T12:01:00').toISOString()
            },
            {
                id: 'chat_014',
                userId: 'user_005',
                sessionId: 'session_user_005_001',
                message: 'Monday at 1 PM works for me.',
                isUser: true,
                source: 'user',
                timestamp: new Date('2024-12-05T12:02:00').toISOString()
            },
            // More user 1 chats (second session)
            {
                id: 'chat_015',
                userId: 'user_001',
                sessionId: 'session_user_001_002',
                message: 'My iPhone 12 charging port is not working. How much to fix it?',
                isUser: true,
                source: 'user',
                timestamp: new Date('2024-11-25T10:00:00').toISOString()
            },
            {
                id: 'chat_016',
                userId: 'user_001',
                sessionId: 'session_user_001_002',
                message: 'Charging port repair for iPhone 12 is $79. Takes about 30-45 minutes. Would you like to schedule?',
                isUser: false,
                source: 'ai',
                timestamp: new Date('2024-11-25T10:01:00').toISOString()
            }
        ];
        
        // Seed chat messages
        console.log('💬 Seeding chat messages...');
        for (const chat of sampleChats) {
            const chatRef = window.firebaseRef(db, `chats/${chat.id}`);
            await window.firebaseSet(chatRef, chat);
        }
        console.log(`✅ Created ${sampleChats.length} chat messages`);
        
        console.log('✅ Database seeding completed!');
        console.log(`📊 Summary:`);
        console.log(`   - ${sampleUsers.length} users`);
        console.log(`   - ${sampleAppointments.length} appointments`);
        console.log(`   - ${sampleChats.length} chat messages`);
        
        return {
            success: true,
            users: sampleUsers.length,
            appointments: sampleAppointments.length,
            chats: sampleChats.length
        };
        
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        return {
            success: false,
            error: error.message
        };
    }
}

// Wait for Firebase database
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

// Make function available globally
window.seedDatabase = seedDatabase;

console.log('🌱 Seed script loaded! Run seedDatabase() in the console to populate the database.');

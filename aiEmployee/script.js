const chatContainer = document.getElementById('chatContainer');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');
const imageInput = document.getElementById('imageInput');
const mapModal = document.getElementById('mapModal');
const closeMapBtn = document.getElementById('closeMapBtn');
const directionsLink = document.getElementById('directionsLink');
const appointmentModal = document.getElementById('appointmentModal');
const closeAppointmentBtn = document.getElementById('closeAppointmentBtn');
const cancelAppointmentBtn = document.getElementById('cancelAppointmentBtn');
const confirmAppointmentBtn = document.getElementById('confirmAppointmentBtn');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const menuToggleBtn = document.getElementById('menuToggleBtn');
const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
const appointmentsBadge = document.getElementById('appointmentsBadge');
const signInModal = document.getElementById('signInModal');
const signUpModal = document.getElementById('signUpModal');
const closeSignInBtn = document.getElementById('closeSignInBtn');
const closeSignUpBtn = document.getElementById('closeSignUpBtn');
const signInForm = document.getElementById('signInForm');
const signUpForm = document.getElementById('signUpForm');
const switchToSignUp = document.getElementById('switchToSignUp');
const switchToSignIn = document.getElementById('switchToSignIn');
const profileMenuItem = document.getElementById('profileMenuItem');
const signinMenuItem = document.getElementById('signinMenuItem');
const signupMenuItem = document.getElementById('signupMenuItem');
const signoutMenuItem = document.getElementById('signoutMenuItem');
const welcomeScreen = document.getElementById('welcomeScreen');
const mainContent = document.getElementById('mainContent');

// Current user state
let currentUser = null;
let currentUserProfile = null;

// Store location configuration
const storeLocation = {
    address: "221 Glendale Avenue, St. Catharines, ON L2T 2K9 (Pen Centre)", // Mobilinq at Pen Centre
    lat: 43.1831, // Pen Centre, St. Catharines coordinates
    lng: -79.2336, // Pen Centre, St. Catharines coordinates
    name: "Mobilinq"
};

let map = null;
let marker = null;

// Initialize Leaflet Map (Free OpenStreetMap - No API key needed!)
function initMap() {
    // Map will be initialized when shown
    // This function is called when Leaflet loads
}

// Show map modal
function showMap() {
    if (mapModal) {
        mapModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Update address display
        const addressElement = document.getElementById('storeAddress');
        if (addressElement) {
            addressElement.textContent = storeLocation.address;
        }
        
        // Update directions link
        if (directionsLink) {
            const encodedAddress = encodeURIComponent(storeLocation.address);
            directionsLink.href = `https://www.openstreetmap.org/directions?to=${encodedAddress}`;
        }
        
        // Initialize map if not already done
        const mapElement = document.getElementById('map');
        if (mapElement && !map) {
            // Clear any existing content
            mapElement.innerHTML = '';
            
            // Initialize Leaflet map
            map = L.map('map').setView([storeLocation.lat, storeLocation.lng], 15);
            
            // Add OpenStreetMap tiles
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                maxZoom: 19
            }).addTo(map);
            
            // Add marker
            marker = L.marker([storeLocation.lat, storeLocation.lng])
                .addTo(map)
                .bindPopup(`<b>${storeLocation.name}</b><br>${storeLocation.address}`)
                .openPopup();
        } else if (map) {
            // If map already exists, just update the view
            map.setView([storeLocation.lat, storeLocation.lng], 15);
            if (marker) {
                marker.setLatLng([storeLocation.lat, storeLocation.lng]);
            }
            // Trigger resize in case modal was hidden
            setTimeout(() => {
                map.invalidateSize();
            }, 100);
        }
    }
}

// Hide map modal
function hideMap() {
    if (mapModal) {
        mapModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Close map event listeners
if (closeMapBtn) {
    closeMapBtn.addEventListener('click', hideMap);
}

if (mapModal) {
    mapModal.addEventListener('click', (e) => {
        if (e.target === mapModal) {
            hideMap();
        }
    });
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mapModal && mapModal.classList.contains('active')) {
        hideMap();
    }
    if (e.key === 'Escape' && appointmentModal && appointmentModal.classList.contains('active')) {
        hideAppointmentModal();
    }
    if (e.key === 'Escape' && sidebar && sidebar.classList.contains('active')) {
        hideSidebar();
    }
});

// Sidebar Functions
function showSidebar() {
    if (sidebar) {
        sidebar.classList.add('active');
        if (sidebarOverlay) {
            sidebarOverlay.classList.add('active');
        }
        document.body.style.overflow = 'hidden';
    }
}

function hideSidebar() {
    if (sidebar) {
        sidebar.classList.remove('active');
        if (sidebarOverlay) {
            sidebarOverlay.classList.remove('active');
        }
        document.body.style.overflow = 'auto';
    }
}

// Toggle sidebar
if (menuToggleBtn) {
    menuToggleBtn.addEventListener('click', showSidebar);
}

if (sidebarCloseBtn) {
    sidebarCloseBtn.addEventListener('click', hideSidebar);
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', hideSidebar);
}

// Handle menu item clicks
document.addEventListener('click', (e) => {
    const menuItem = e.target.closest('.menu-item');
    if (!menuItem) return;
    
    const section = menuItem.getAttribute('data-section');
    const action = menuItem.getAttribute('data-action');
    
    if (section) {
        // Switch to section
        switchSection(section);
        hideSidebar();
    } else if (action) {
        // Handle action
        handleMenuAction(action);
        hideSidebar();
    }
});

// Switch between content sections
function switchSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionName + 'Section');
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Activate menu item
    const menuItem = document.querySelector(`[data-section="${sectionName}"]`);
    if (menuItem) {
        menuItem.classList.add('active');
    }
    
    // Show/hide input container based on section
    const inputContainer = document.querySelector('.input-container');
    if (inputContainer) {
        if (sectionName === 'chat') {
            inputContainer.classList.remove('hidden');
        } else {
            inputContainer.classList.add('hidden');
        }
    }
    
    // Load section data
    if (sectionName === 'appointments') {
        loadAppointmentsList();
    } else if (sectionName === 'history') {
        loadChatHistory();
    } else if (sectionName === 'profile') {
        loadUserProfile();
    }
}

// Handle menu actions
function handleMenuAction(action) {
    // Switch to chat section first for actions that need chat
    const needsChat = ['new-appointment', 'get-estimate', 'services', 'hours', 'contact', 'help'];
    if (needsChat.includes(action)) {
        switchSection('chat');
    }
    
    switch (action) {
        case 'new-appointment':
            setTimeout(() => {
                userInput.value = 'I want to schedule an appointment';
                userInput.focus();
                setTimeout(() => sendMessage(), 100);
            }, 300);
            break;
        case 'view-location':
            showMap();
            break;
        case 'get-estimate':
            setTimeout(() => {
                userInput.value = 'I need a price estimate';
                userInput.focus();
                setTimeout(() => sendMessage(), 100);
            }, 300);
            break;
        case 'services':
            setTimeout(() => {
                showServicesInfo();
            }, 300);
            break;
        case 'hours':
            setTimeout(() => {
                showBusinessHours();
            }, 300);
            break;
        case 'contact':
            setTimeout(() => {
                showContactInfo();
            }, 300);
            break;
        case 'dashboard':
            window.open('business.html', '_blank');
            break;
        case 'help':
            setTimeout(() => {
                showHelpInfo();
            }, 300);
            break;
        case 'signin':
            showSignInModal();
            break;
        case 'signup':
            showSignUpModal();
            break;
        case 'signout':
            handleSignOut();
            break;
    }
}

// Show comprehensive services information
function showServicesInfo() {
    const servicesMessage = `🔧 **Our Phone Repair Services**

We offer comprehensive phone repair services for all major brands:

**📱 Screen Repairs**
• iPhone screen replacement (all models)
• Samsung screen repair
• LCD and OLED display fixes
• Touch screen calibration
• Screen protector installation

**🔋 Battery Services**
• Battery replacement (all models)
• Battery health diagnostics
• Fast charging port repair
• Wireless charging repair
• Battery optimization

**💧 Water Damage Repair**
• Water damage assessment
• Liquid damage cleaning
• Corrosion removal
• Component replacement
• Data recovery from water-damaged devices

**🔌 Charging Port Repair**
• Charging port replacement
• Fast charging restoration
• Wireless charging setup
• Cable port cleaning
• Charging circuit repair

**📶 Other Services**
• Camera repair and replacement
• Speaker and microphone fixes
• Home button repair
• Face ID / Touch ID repair
• Software issues and updates
• Data transfer and backup
• Phone unlocking

**✨ Why Choose Us?**
• ✅ Same-day service available
• ✅ 90-day warranty on all repairs
• ✅ Original and quality parts
• ✅ Expert technicians
• ✅ Competitive pricing
• ✅ Free diagnostics

Would you like to schedule a repair or get a price estimate for your device?`;
    
    addMessage(servicesMessage, false, 'fallback');
}

// Show detailed business hours
function showBusinessHours() {
    const hoursMessage = `🕒 **Business Hours**

**Regular Hours:**
• **Monday - Friday:** 9:00 AM - 7:00 PM
• **Saturday:** 9:00 AM - 7:00 PM
• **Sunday:** Closed

**Holiday Hours:**
• We may have special hours during holidays
• Please call ahead or chat with us to confirm

**Walk-ins Welcome!**
• No appointment necessary (though recommended for faster service)
• Same-day repairs available
• Express service for urgent repairs

**Location:**
📍 221 Glendale Avenue, St. Catharines, ON L2T 2K9
(Pen Centre)

**Need to visit outside hours?**
Let me know and I can help you schedule an appointment at a convenient time!`;
    
    addMessage(hoursMessage, false, 'fallback');
}

// Show comprehensive contact information
function showContactInfo() {
    const contactMessage = `📞 **Contact Information**

**📍 Store Location:**
221 Glendale Avenue, St. Catharines, ON L2T 2K9
(Pen Centre)

**🕒 Business Hours:**
Monday - Saturday: 9:00 AM - 7:00 PM
Sunday: Closed

**💬 Chat Support:**
Available 24/7 through this AI assistant!
Ask me anything about:
• Phone repairs
• Pricing and estimates
• Appointment scheduling
• Service availability
• Technical questions

**🗺️ Get Directions:**
Click the "View Location" option in the menu to see our location on the map and get directions.

**📅 Book an Appointment:**
• Use the "New Appointment" option in the menu
• Or just ask me: "I want to schedule an appointment"
• I can help you find the best time slot

**💰 Get a Price Estimate:**
• Use the "Get Estimate" option in the menu
• Or tell me your phone model and issue
• I'll provide an instant price quote

**❓ Need Help?**
Use the "Help & Support" option in the menu for more information.

We're here to help! What can I assist you with today?`;
    
    addMessage(contactMessage, false, 'fallback');
}

// Show comprehensive help information
function showHelpInfo() {
    const helpMessage = `❓ **Help & Support**

Welcome! I'm your AI Phone Repair Assistant. Here's how I can help you:

**📅 Appointment Management**
• Type "schedule appointment" or "book appointment" to make a booking
• Type "my appointments" to view all your bookings
• Type "reschedule" to change an appointment time
• Use the "My Appointments" menu to see all your bookings

**💰 Pricing & Estimates**
• Type "price estimate" or "how much" to get a quote
• Tell me your phone model and issue for instant pricing
• Ask about specific services: "How much for screen repair?"
• Use the "Get Estimate" menu option

**📍 Location & Directions**
• Type "where are you" or "location" to see our address
• Use the "View Location" menu to see us on the map
• Get directions directly from the map

**🔧 Services Information**
• Type "what services" or "what do you offer"
• Use the "Our Services" menu for a complete list
• Ask about specific repairs: "Do you fix charging ports?"

**📱 Phone Repair Help**
• Upload a photo of your phone for AI analysis
• Describe your issue and I'll provide solutions
• Get repair time estimates
• Learn about warranty coverage

**💬 Chat Features**
• View your chat history in the "Chat History" menu
• All conversations are saved automatically
• Continue previous conversations anytime

**⚡ Quick Actions**
• **New Appointment** - Book a repair appointment
• **Get Estimate** - Get instant price quotes
• **View Location** - See our store on the map
• **My Appointments** - Manage your bookings
• **Chat History** - Review past conversations

**🆘 Common Questions:**
• "How long does a repair take?" - Usually 30-60 minutes
• "Do you offer warranty?" - Yes, 90 days on all repairs
• "Can I walk in?" - Yes, but appointments are recommended
• "What payment methods?" - Cash, card, and digital payments accepted

**💡 Tips:**
• Upload photos for faster diagnosis
• Book appointments for guaranteed service time
• Ask about same-day service availability
• Check your appointment status anytime

Is there something specific you'd like help with? Just ask!`;
    
    addMessage(helpMessage, false, 'fallback');
}

// Store appointments data for filtering
let allAppointmentsData = [];

// Load appointments list
async function loadAppointmentsList() {
    const container = document.getElementById('appointmentsListContainer');
    if (!container) return;
    
    container.innerHTML = `
        <div class="loading-state">
            <div class="loading-spinner"></div>
            <p>Loading your appointments...</p>
        </div>
    `;
    
    try {
        const appointments = await getUserAppointments();
        allAppointmentsData = appointments; // Store for filtering
        
        if (appointments.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📅</div>
                    <h3>No Appointments Yet</h3>
                    <p>You haven't scheduled any appointments yet.</p>
                    <button class="appointment-action-btn primary" onclick="handleMenuAction('new-appointment')" style="margin-top: 20px;">Schedule New Appointment</button>
                </div>
            `;
            return;
        }
        
        // Sort by date (newest first)
        appointments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        container.innerHTML = appointments.map(apt => {
            const date = new Date(apt.createdAt);
            const formattedDate = date.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
            return `
                <div class="appointment-card">
                    <div class="appointment-card-header">
                        <h3 class="appointment-card-title">${apt.serviceName || 'Phone Repair'}</h3>
                        <span class="appointment-status ${apt.status || 'pending'}">${apt.status || 'pending'}</span>
                    </div>
                    <div class="appointment-card-details">
                        <span>📱 <strong>Phone:</strong> ${apt.phoneModel || 'Not specified'}</span>
                        <span>💰 <strong>Price:</strong> ${apt.price || 'Contact for quote'}</span>
                        <span>⏱️ <strong>Time:</strong> ${apt.repairTime || '30-60 min'}</span>
                        <span>🛡️ <strong>Warranty:</strong> ${apt.warranty || '90 days'}</span>
                        <span>📅 <strong>Day:</strong> ${apt.day || 'Not specified'}</span>
                        <span>🕐 <strong>Time:</strong> ${apt.timeSlot || 'Not specified'}</span>
                    </div>
                    ${apt.customerInfo && apt.customerInfo.name ? `
                        <div style="margin-bottom: 12px; font-size: 13px; color: #666;">
                            👤 <strong>Customer:</strong> ${apt.customerInfo.name}
                            ${apt.customerInfo.phone ? ` | 📞 ${apt.customerInfo.phone}` : ''}
                        </div>
                    ` : ''}
                    ${apt.customerInfo && apt.customerInfo.notes ? `
                        <div style="margin-bottom: 12px; padding: 12px; background: #f9fafb; border-radius: 8px; font-size: 13px; color: #666;">
                            📝 <strong>Notes:</strong> ${apt.customerInfo.notes}
                        </div>
                    ` : ''}
                    <div style="font-size: 12px; color: #999; margin-bottom: 12px;">
                        Created: ${formattedDate}
                    </div>
                    <div class="appointment-card-actions">
                        ${apt.status === 'pending' ? `
                            <button class="appointment-action-btn primary" onclick="rescheduleAppointment('${apt.id}')">🔄 Reschedule</button>
                        ` : ''}
                        <button class="appointment-action-btn secondary" onclick="viewAppointmentDetails('${apt.id}')">👁️ View Details</button>
                    </div>
                </div>
            `;
        }).join('');
        
        // Update badge
        if (appointmentsBadge) {
            const pendingCount = appointments.filter(a => a.status === 'pending' || a.status === 'confirmed').length;
            appointmentsBadge.textContent = pendingCount;
            appointmentsBadge.style.display = pendingCount > 0 ? 'block' : 'none';
        }
        
        // Apply current filter
        filterAppointments();
    } catch (error) {
        console.error('Error loading appointments:', error);
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">⚠️</div>
                <h3>Error Loading Appointments</h3>
                <p>${error.message || 'Please try again later'}</p>
            </div>
        `;
    }
}

// Filter appointments by status
function filterAppointments() {
    const filterSelect = document.getElementById('appointmentFilter');
    const container = document.getElementById('appointmentsListContainer');
    if (!filterSelect || !container) return;
    
    const filterValue = filterSelect.value;
    let filteredAppointments = allAppointmentsData;
    
    if (filterValue !== 'all') {
        filteredAppointments = allAppointmentsData.filter(apt => 
            (apt.status || 'pending').toLowerCase() === filterValue.toLowerCase()
        );
    }
    
    // Sort by date (newest first)
    filteredAppointments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    if (filteredAppointments.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📅</div>
                <h3>No ${filterValue === 'all' ? '' : filterValue} Appointments</h3>
                <p>${filterValue === 'all' ? 'You haven\'t scheduled any appointments yet.' : `You don't have any ${filterValue} appointments.`}</p>
                ${filterValue === 'all' ? `<button class="appointment-action-btn primary" onclick="handleMenuAction('new-appointment')" style="margin-top: 20px;">Schedule New Appointment</button>` : ''}
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredAppointments.map(apt => {
        const date = new Date(apt.createdAt);
        const formattedDate = date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        return `
            <div class="appointment-card">
                <div class="appointment-card-header">
                    <h3 class="appointment-card-title">${apt.serviceName || 'Phone Repair'}</h3>
                    <span class="appointment-status ${apt.status || 'pending'}">${(apt.status || 'pending').charAt(0).toUpperCase() + (apt.status || 'pending').slice(1)}</span>
                </div>
                <div class="appointment-card-details">
                    <span>📱 <strong>Phone:</strong> ${apt.phoneModel || 'Not specified'}</span>
                    <span>💰 <strong>Price:</strong> ${apt.price || 'Contact for quote'}</span>
                    <span>⏱️ <strong>Time:</strong> ${apt.repairTime || '30-60 min'}</span>
                    <span>🛡️ <strong>Warranty:</strong> ${apt.warranty || '90 days'}</span>
                    <span>📅 <strong>Day:</strong> ${apt.day || 'Not specified'}</span>
                    <span>🕐 <strong>Time:</strong> ${apt.timeSlot || 'Not specified'}</span>
                </div>
                ${apt.customerInfo && apt.customerInfo.name ? `
                    <div style="margin-bottom: 12px; font-size: 13px; color: #666;">
                        👤 <strong>Customer:</strong> ${apt.customerInfo.name}
                        ${apt.customerInfo.phone ? ` | 📞 ${apt.customerInfo.phone}` : ''}
                        ${apt.customerInfo.email ? ` | 📧 ${apt.customerInfo.email}` : ''}
                    </div>
                ` : ''}
                ${apt.customerInfo && apt.customerInfo.notes ? `
                    <div style="margin-bottom: 12px; padding: 12px; background: #f9fafb; border-radius: 8px; font-size: 13px; color: #666;">
                        📝 <strong>Notes:</strong> ${apt.customerInfo.notes}
                    </div>
                ` : ''}
                <div style="font-size: 12px; color: #999; margin-bottom: 12px;">
                    Created: ${formattedDate}
                </div>
                <div class="appointment-card-actions">
                    ${apt.status === 'pending' || apt.status === 'confirmed' ? `
                        <button class="appointment-action-btn primary" onclick="rescheduleAppointment('${apt.id}')">🔄 Reschedule</button>
                        <button class="appointment-action-btn secondary" onclick="cancelAppointmentPrompt('${apt.id}')">❌ Cancel</button>
                    ` : ''}
                    <button class="appointment-action-btn secondary" onclick="viewAppointmentDetails('${apt.id}')">👁️ View Details</button>
                </div>
            </div>
        `;
    }).join('');
}

// Store chat history data for searching
let allChatHistoryData = [];

// Load chat history
async function loadChatHistory() {
    const container = document.getElementById('historyListContainer');
    if (!container) return;
    
    container.innerHTML = `
        <div class="loading-state">
            <div class="loading-spinner"></div>
            <p>Loading chat history...</p>
        </div>
    `;
    
    try {
        const chats = typeof getAllChatLogs === 'function' ? await getAllChatLogs() : [];
        const sessionId = typeof getSessionId === 'function' ? getSessionId() : null;
        
        // Filter by session or show all
        const userChats = sessionId ? chats.filter(c => c.sessionId === sessionId) : chats;
        allChatHistoryData = userChats; // Store for searching
        
        if (userChats.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">💬</div>
                    <h3>No Chat History</h3>
                    <p>Your chat conversations will appear here.</p>
                </div>
            `;
            return;
        }
        
        // Group by session
        const sessions = {};
        userChats.forEach(chat => {
            if (!chat.sessionId) return;
            if (!sessions[chat.sessionId]) {
                sessions[chat.sessionId] = [];
            }
            sessions[chat.sessionId].push(chat);
        });
        
        const sessionIds = Object.keys(sessions).sort((a, b) => {
            const aLatest = Math.max(...sessions[a].map(c => new Date(c.timestamp || 0)));
            const bLatest = Math.max(...sessions[b].map(c => new Date(c.timestamp || 0)));
            return bLatest - aLatest;
        });
        
        // Apply search if active
        searchChatHistory();
    } catch (error) {
        console.error('Error loading chat history:', error);
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">⚠️</div>
                <h3>Error Loading History</h3>
                <p>${error.message || 'Please try again later'}</p>
            </div>
        `;
    }
}

// Search chat history
function searchChatHistory() {
    const searchInput = document.getElementById('historySearch');
    const container = document.getElementById('historyListContainer');
    if (!searchInput || !container) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    // Group by session
    const sessions = {};
    let chatsToSearch = allChatHistoryData;
    
    // Filter by search term if provided
    if (searchTerm) {
        chatsToSearch = allChatHistoryData.filter(chat => {
            const message = (chat.message || '').toLowerCase();
            return message.includes(searchTerm);
        });
    }
    
    chatsToSearch.forEach(chat => {
        if (!chat.sessionId) return;
        if (!sessions[chat.sessionId]) {
            sessions[chat.sessionId] = [];
        }
        sessions[chat.sessionId].push(chat);
    });
    
    const sessionIds = Object.keys(sessions).sort((a, b) => {
        const aLatest = Math.max(...sessions[a].map(c => new Date(c.timestamp || 0)));
        const bLatest = Math.max(...sessions[b].map(c => new Date(c.timestamp || 0)));
        return bLatest - aLatest;
    });
    
    if (sessionIds.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <h3>No Results Found</h3>
                <p>No chat history matches "${searchInput.value}"</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = sessionIds.map(sessionId => {
        const sessionChats = sessions[sessionId].sort((a, b) => 
            new Date(a.timestamp || 0) - new Date(b.timestamp || 0)
        );
        const firstMessage = sessionChats[0];
        const date = firstMessage.timestamp ? new Date(firstMessage.timestamp) : new Date();
        const formattedDate = date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        // Highlight search term in messages
        const highlightText = (text) => {
            if (!searchTerm) return text;
            const regex = new RegExp(`(${searchTerm})`, 'gi');
            return text.replace(regex, '<mark style="background: #fef3c7; padding: 2px 4px; border-radius: 3px;">$1</mark>');
        };
        
        return `
            <div class="history-card">
                <div class="appointment-card-header">
                    <h3 class="appointment-card-title">Chat Session</h3>
                    <span style="font-size: 12px; color: #999;">${formattedDate}</span>
                </div>
                <div style="margin-bottom: 12px; font-size: 13px; color: #666;">
                    ${sessionChats.length} message${sessionChats.length !== 1 ? 's' : ''}
                    ${searchTerm ? `<span style="color: #667eea;"> • ${sessionChats.length} match${sessionChats.length !== 1 ? 'es' : ''}</span>` : ''}
                </div>
                <div style="max-height: 200px; overflow-y: auto; background: #f9fafb; padding: 12px; border-radius: 8px; font-size: 13px;">
                    ${sessionChats.slice(0, 5).map(chat => {
                        const message = chat.message || '';
                        const displayMessage = message.length > 100 ? message.substring(0, 100) + '...' : message;
                        return `<div style="margin-bottom: 8px;">
                            <strong>${chat.isUser ? '👤 You' : '🤖 AI'}:</strong> <span>${highlightText(displayMessage)}</span>
                        </div>`;
                    }).join('')}
                    ${sessionChats.length > 5 ? `<div style="color: #999; font-style: italic;">... and ${sessionChats.length - 5} more messages</div>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

// Reschedule appointment
function rescheduleAppointment(appointmentId) {
    // Switch to chat and ask about rescheduling
    switchSection('chat');
    setTimeout(() => {
        userInput.value = `I want to reschedule appointment ${appointmentId}`;
        userInput.focus();
        setTimeout(() => sendMessage(), 100);
    }, 300);
}

// Cancel appointment prompt
function cancelAppointmentPrompt(appointmentId) {
    const appointment = allAppointmentsData.find(apt => apt.id === appointmentId);
    if (!appointment) {
        alert('Appointment not found');
        return;
    }
    
    const confirmCancel = confirm(
        `Are you sure you want to cancel this appointment?\n\n` +
        `Service: ${appointment.serviceName || 'Phone Repair'}\n` +
        `Date: ${appointment.day || 'Not specified'}\n` +
        `Time: ${appointment.timeSlot || 'Not specified'}\n\n` +
        `This action cannot be undone.`
    );
    
    if (confirmCancel) {
        cancelAppointment(appointmentId);
    }
}

// Cancel appointment
async function cancelAppointment(appointmentId) {
    try {
        // Check if waitForFirebase is available (from dataStorage.js)
        if (typeof waitForFirebase !== 'function') {
            alert('Database functions not available. Please refresh the page.');
            return;
        }
        
        const db = await waitForFirebase();
        if (!db) {
            alert('Unable to connect to database. Please try again later.');
            return;
        }
        
        const appointmentRef = db.ref(`appointments/${appointmentId}`);
        await appointmentRef.update({
            status: 'cancelled',
            cancelledAt: new Date().toISOString()
        });
        
        // Reload appointments list
        await loadAppointmentsList();
        
        // Show success message
        switchSection('chat');
        setTimeout(() => {
            addMessage('✅ Your appointment has been cancelled successfully. If you need to reschedule, just let me know!', false, 'fallback');
        }, 300);
    } catch (error) {
        console.error('Error cancelling appointment:', error);
        alert('Error cancelling appointment. Please try again.');
    }
}

// View appointment details
function viewAppointmentDetails(appointmentId) {
    const appointment = allAppointmentsData.find(apt => apt.id === appointmentId);
    if (!appointment) {
        alert('Appointment not found');
        return;
    }
    
    // Switch to chat and show detailed information
    switchSection('chat');
    setTimeout(() => {
        const date = new Date(appointment.createdAt);
        const formattedDate = date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const detailsMessage = `📋 **Appointment Details**

**Service Information:**
• **Service:** ${appointment.serviceName || 'Phone Repair'}
• **Phone Model:** ${appointment.phoneModel || 'Not specified'}
• **Price:** ${appointment.price || 'Contact for quote'}
• **Repair Time:** ${appointment.repairTime || '30-60 min'}
• **Warranty:** ${appointment.warranty || '90 days'}

**Schedule:**
• **Day:** ${appointment.day || 'Not specified'}
• **Time Slot:** ${appointment.timeSlot || 'Not specified'}

**Status:** ${(appointment.status || 'pending').charAt(0).toUpperCase() + (appointment.status || 'pending').slice(1)}

${appointment.customerInfo && appointment.customerInfo.name ? `
**Customer Information:**
• **Name:** ${appointment.customerInfo.name}
${appointment.customerInfo.phone ? `• **Phone:** ${appointment.customerInfo.phone}` : ''}
${appointment.customerInfo.email ? `• **Email:** ${appointment.customerInfo.email}` : ''}
` : ''}

${appointment.customerInfo && appointment.customerInfo.notes ? `
**Notes:**
${appointment.customerInfo.notes}
` : ''}

**Created:** ${formattedDate}

${appointment.status === 'pending' || appointment.status === 'confirmed' ? `
Would you like to reschedule or cancel this appointment?` : ''}`;
        
        addMessage(detailsMessage, false, 'fallback');
    }, 300);
}

// Update appointments badge periodically
async function updateAppointmentsBadge() {
    try {
        const appointments = await getUserAppointments();
        const pendingCount = appointments.filter(a => 
            (a.status === 'pending' || a.status === 'confirmed') && a.status !== 'cancelled'
        ).length;
        
        if (appointmentsBadge) {
            appointmentsBadge.textContent = pendingCount;
            appointmentsBadge.style.display = pendingCount > 0 ? 'block' : 'none';
        }
    } catch (error) {
        console.error('Error updating badge:', error);
    }
}

// Update badge every 30 seconds
setInterval(updateAppointmentsBadge, 30000);

// Initial badge update
updateAppointmentsBadge();

// Store pending appointment data
let pendingAppointment = null;

// Show appointment confirmation modal
async function showAppointmentModal(phoneModel, serviceType, price, time, warranty, day, timeSlot) {
    if (!appointmentModal) return;
    
    // Store appointment data
    pendingAppointment = {
        phoneModel: phoneModel || 'Not specified',
        serviceType: serviceType || 'other',
        price: price || 'Contact for quote',
        time: time || '30-60 min',
        warranty: warranty || '90 days',
        day: day || 'Not specified',
        timeSlot: timeSlot || 'Not specified',
        customerName: '',
        customerPhone: '',
        customerEmail: '',
        notes: ''
    };
    
    // Get service name
    const serviceName = serviceType === 'screen' ? 'Screen Repair' : 
                        serviceType === 'battery' ? 'Battery Replacement' :
                        serviceType === 'charging' ? 'Charging Port Repair' :
                        serviceType === 'water' ? 'Water Damage Repair' : 'Phone Repair';
    
    // Update modal content
    document.getElementById('confirmPhoneModel').textContent = pendingAppointment.phoneModel;
    document.getElementById('confirmService').textContent = serviceName;
    document.getElementById('confirmPrice').textContent = pendingAppointment.price;
    document.getElementById('confirmTime').textContent = pendingAppointment.time;
    document.getElementById('confirmWarranty').textContent = pendingAppointment.warranty;
    document.getElementById('confirmDay').textContent = pendingAppointment.day;
    document.getElementById('confirmTimeSlot').textContent = pendingAppointment.timeSlot;
    
    // Clear any previous validation errors
    clearAppointmentFormErrors();
    
    // Reset submit button state
    const confirmBtn = document.getElementById('confirmAppointmentBtn');
    if (confirmBtn) {
        confirmBtn.disabled = false;
        confirmBtn.textContent = 'Confirm Appointment';
    }
    
    // Get form fields
    const nameInput = document.getElementById('customerName');
    const phoneInput = document.getElementById('customerPhone');
    const emailInput = document.getElementById('customerEmail');
    const notesInput = document.getElementById('appointmentNotes');
    const errorDiv = document.getElementById('appointmentFormError');
    
    // Add real-time validation - clear errors as user types
    const setupRealTimeValidation = () => {
        if (nameInput) {
            nameInput.addEventListener('input', function() {
                const error = document.getElementById('customerNameError');
                if (error && error.style.display !== 'none') {
                    error.style.display = 'none';
                    this.style.borderColor = '';
                }
                if (errorDiv && errorDiv.style.display !== 'none') {
                    errorDiv.style.display = 'none';
                }
            }, { once: false });
        }
        
        if (phoneInput) {
            phoneInput.addEventListener('input', function() {
                const error = document.getElementById('customerPhoneError');
                if (error && error.style.display !== 'none') {
                    error.style.display = 'none';
                    this.style.borderColor = '';
                }
                if (errorDiv && errorDiv.style.display !== 'none') {
                    errorDiv.style.display = 'none';
                }
            }, { once: false });
        }
        
        if (emailInput) {
            emailInput.addEventListener('input', function() {
                const error = document.getElementById('customerEmailError');
                if (error && error.style.display !== 'none') {
                    error.style.display = 'none';
                    this.style.borderColor = '';
                }
                if (errorDiv && errorDiv.style.display !== 'none') {
                    errorDiv.style.display = 'none';
                }
            }, { once: false });
        }
    };
    
    // Setup real-time validation
    setupRealTimeValidation();
    
    // Check if user is signed in and auto-fill their information
    const user = getCurrentUser();
    if (user) {
        try {
            // First try to use cached profile if available
            let userProfile = currentUserProfile;
            
            // If no cached profile, fetch from Firebase
            if (!userProfile && typeof getUserProfile === 'function') {
                userProfile = await getUserProfile(user.uid);
                // Cache it for future use
                if (userProfile) {
                    currentUserProfile = userProfile;
                }
            }
            
            // Auto-fill with user's profile data
            if (userProfile) {
                if (nameInput) {
                    nameInput.value = userProfile.displayName || userProfile.name || user.displayName || '';
                }
                if (phoneInput) {
                    phoneInput.value = userProfile.phone || '';
                }
                if (emailInput) {
                    emailInput.value = userProfile.email || user.email || '';
                }
                // Notes field remains empty for user to add any additional info
                if (notesInput) notesInput.value = '';
                
                console.log('✅ Auto-filled appointment form with user information');
            } else {
                // User exists but no profile yet - use basic user info from auth
                if (nameInput) nameInput.value = user.displayName || '';
                if (phoneInput) phoneInput.value = '';
                if (emailInput) emailInput.value = user.email || '';
                if (notesInput) notesInput.value = '';
                
                console.log('ℹ️ Using basic user info (profile not yet created)');
            }
        } catch (error) {
            console.error('Error loading user profile for auto-fill:', error);
            // Fallback: use basic user info from auth
            if (nameInput) nameInput.value = user.displayName || '';
            if (phoneInput) phoneInput.value = '';
            if (emailInput) emailInput.value = user.email || '';
            if (notesInput) notesInput.value = '';
        }
    } else {
        // No user signed in - clear all fields
        if (nameInput) nameInput.value = '';
        if (phoneInput) phoneInput.value = '';
        if (emailInput) emailInput.value = '';
        if (notesInput) notesInput.value = '';
    }
    
    // Analyze availability and suggest best time if needed
    if (day && day !== 'Not specified') {
        try {
            const existingAppointments = typeof getAllAppointments === 'function' ? await getAllAppointments() : [];
            const availability = analyzeAppointmentAvailability(day, existingAppointments);
            
            // If time is not specified or conflicts, suggest best available time
            if ((!timeSlot || timeSlot === 'Not specified') && availability && availability.recommendedSlots.length > 0) {
                const suggestedTime = availability.recommendedSlots[0];
                pendingAppointment.timeSlot = suggestedTime;
                document.getElementById('confirmTimeSlot').textContent = suggestedTime;
                console.log(`✅ Auto-suggested best available time: ${suggestedTime} for ${day}`);
            } else if (timeSlot && timeSlot !== 'Not specified') {
                // Check if selected time conflicts
                const conflicts = checkAppointmentConflicts(day, timeSlot, existingAppointments);
                if (conflicts.length > 0 && availability && availability.recommendedSlots.length > 0) {
                    // Suggest alternative time
                    const alternativeTime = availability.recommendedSlots[0];
                    console.log(`⚠️ Selected time ${timeSlot} conflicts, suggesting ${alternativeTime} instead`);
                    // Update the display but keep original for user to see
                    const timeSlotElement = document.getElementById('confirmTimeSlot');
                    if (timeSlotElement) {
                        timeSlotElement.innerHTML = `${timeSlot} <span style="color: #ef4444; font-size: 12px;">(conflicts)</span><br><span style="color: #10b981; font-size: 12px;">Suggested: ${alternativeTime}</span>`;
                    }
                }
            }
        } catch (error) {
            console.error('Error analyzing availability:', error);
        }
    }
    
    // Show modal
    appointmentModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Load AI suggestions (this will show availability analysis)
    await loadAISuggestions(phoneModel, serviceType, day, timeSlot);
}

// Hide appointment confirmation modal
function hideAppointmentModal() {
    if (appointmentModal) {
        appointmentModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        pendingAppointment = null;
    }
}

// Load AI suggestions for appointment
async function loadAISuggestions(phoneModel, serviceType, day, timeSlot) {
    const suggestionsSection = document.getElementById('aiSuggestionsSection');
    if (!suggestionsSection) return;
    
    try {
        // Get existing appointments for conflict detection
        const existingAppointments = typeof getAllAppointments === 'function' ? await getAllAppointments() : [];
        
        // Analyze available time slots
        const availabilityAnalysis = analyzeAppointmentAvailability(day, existingAppointments);
        
        // Generate AI suggestions
        const suggestions = await generateAISuggestions(phoneModel, serviceType, day, timeSlot, existingAppointments, availabilityAnalysis);
        
        // Display suggestions with availability info
        if (suggestions && suggestions.length > 0) {
            let html = `<h4>🤖 AI Schedule Analysis</h4>`;
            
            // Add availability summary
            if (availabilityAnalysis && day && day !== 'Not specified') {
                html += `
                    <div class="ai-suggestion-item" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%); border-left: 3px solid #10b981;">
                        <div class="ai-suggestion-title">📅 Available Time Slots for ${day}</div>
                        <div class="ai-suggestion-text">
                            <div style="margin-top: 8px;">
                                <strong>✅ Available:</strong> ${availabilityAnalysis.availableSlots.length} time slots<br>
                                <strong>⚠️ Busy:</strong> ${availabilityAnalysis.busySlots.length} time slots<br>
                                <strong>⏰ Recommended:</strong> ${availabilityAnalysis.recommendedSlots.join(', ') || 'Any available time'}
                            </div>
                        </div>
                    </div>
                `;
            }
            
            // Add other suggestions
            html += suggestions.map(suggestion => `
                <div class="ai-suggestion-item">
                    <div class="ai-suggestion-title">${suggestion.icon} ${suggestion.title}</div>
                    <div class="ai-suggestion-text">${suggestion.text}</div>
                </div>
            `).join('');
            
            suggestionsSection.innerHTML = html;
        } else {
            // Show availability even if no other suggestions
            if (availabilityAnalysis && day && day !== 'Not specified') {
                suggestionsSection.innerHTML = `
                    <h4>📅 Schedule Availability</h4>
                    <div class="ai-suggestion-item" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%); border-left: 3px solid #10b981;">
                        <div class="ai-suggestion-title">✅ Available Time Slots for ${day}</div>
                        <div class="ai-suggestion-text">
                            <div style="margin-top: 8px;">
                                <strong>Available:</strong> ${availabilityAnalysis.availableSlots.length} time slots<br>
                                <strong>Busy:</strong> ${availabilityAnalysis.busySlots.length} time slots<br>
                                <strong>Recommended:</strong> ${availabilityAnalysis.recommendedSlots.join(', ') || 'Any available time'}
                            </div>
                        </div>
                    </div>
                `;
            } else {
                suggestionsSection.innerHTML = '';
            }
        }
    } catch (error) {
        console.error('Error loading AI suggestions:', error);
        suggestionsSection.innerHTML = '';
    }
}

// Analyze appointment availability for a specific day
function analyzeAppointmentAvailability(day, existingAppointments) {
    if (!day || day === 'Not specified') {
        return null;
    }
    
    // Define all available time slots (business hours: 9 AM - 7 PM)
    const allTimeSlots = [
        { time: '9 AM', value: 540, label: '9:00 AM' },
        { time: '10 AM', value: 600, label: '10:00 AM' },
        { time: '11 AM', value: 660, label: '11:00 AM' },
        { time: '12 PM', value: 720, label: '12:00 PM' },
        { time: '1 PM', value: 780, label: '1:00 PM' },
        { time: '2 PM', value: 840, label: '2:00 PM' },
        { time: '3 PM', value: 900, label: '3:00 PM' },
        { time: '4 PM', value: 960, label: '4:00 PM' },
        { time: '5 PM', value: 1020, label: '5:00 PM' },
        { time: '6 PM', value: 1080, label: '6:00 PM' }
    ];
    
    // Get appointments for the selected day (excluding cancelled)
    const dayAppointments = existingAppointments.filter(apt => 
        apt.day && apt.day.toLowerCase() === day.toLowerCase() && 
        apt.status !== 'cancelled' && apt.status !== 'completed'
    );
    
    // Get busy time slots
    const busyTimes = dayAppointments.map(apt => {
        const time = parseTimeSlot(apt.timeSlot);
        return time;
    }).filter(t => t !== null);
    
    // Categorize time slots
    const availableSlots = [];
    const busySlots = [];
    
    allTimeSlots.forEach(slot => {
        const isBusy = busyTimes.some(bt => {
            // Check if slot conflicts with existing appointment (within 60 minutes)
            return Math.abs(bt - slot.value) < 60;
        });
        
        if (isBusy) {
            busySlots.push(slot.time);
        } else {
            availableSlots.push(slot.time);
        }
    });
    
    // Recommend best times (prioritize morning for urgent, less busy times for others)
    const recommendedSlots = [];
    if (availableSlots.length > 0) {
        // Morning slots (9 AM - 12 PM) are good for urgent services
        const morningSlots = availableSlots.filter(slot => {
            const time = parseTimeSlot(slot);
            return time && time < 720; // Before 12 PM
        });
        
        // Afternoon slots (1 PM - 4 PM) are typically less busy
        const afternoonSlots = availableSlots.filter(slot => {
            const time = parseTimeSlot(slot);
            return time && time >= 780 && time < 960; // 1 PM - 4 PM
        });
        
        // Add recommendations (prioritize morning, then afternoon)
        if (morningSlots.length > 0) {
            recommendedSlots.push(...morningSlots.slice(0, 2));
        }
        if (afternoonSlots.length > 0 && recommendedSlots.length < 3) {
            recommendedSlots.push(...afternoonSlots.slice(0, 3 - recommendedSlots.length));
        }
        // If still need more, add any available
        if (recommendedSlots.length < 3) {
            const remaining = availableSlots.filter(s => !recommendedSlots.includes(s));
            recommendedSlots.push(...remaining.slice(0, 3 - recommendedSlots.length));
        }
    }
    
    return {
        day: day,
        totalSlots: allTimeSlots.length,
        availableSlots: availableSlots,
        busySlots: busySlots,
        recommendedSlots: recommendedSlots.slice(0, 3),
        busyCount: busySlots.length,
        availableCount: availableSlots.length,
        occupancyRate: ((busySlots.length / allTimeSlots.length) * 100).toFixed(0)
    };
}

// Generate AI-powered suggestions using Hugging Face
async function generateAISuggestions(phoneModel, serviceType, day, timeSlot, existingAppointments, availabilityAnalysis) {
    try {
        // Check for conflicts
        const conflicts = checkAppointmentConflicts(day, timeSlot, existingAppointments);
        
        // Get optimized time suggestions using AI
        const optimizedTimes = optimizeAppointmentTime(serviceType, day, existingAppointments);
        const timeSuggestions = getBestTimeSuggestions(day, serviceType, existingAppointments);
        
        // Analyze service requirements
        const serviceAnalysis = analyzeServiceRequirements(serviceType, phoneModel);
        
        // Get appointment patterns for insights
        const patterns = await analyzeAppointmentPatterns();
        
        const suggestions = [];
        
        // Add availability-based suggestions
        if (availabilityAnalysis && day && day !== 'Not specified') {
            if (availabilityAnalysis.availableCount === 0) {
                suggestions.push({
                    icon: '⚠️',
                    title: 'Day Fully Booked',
                    text: `${day} is completely booked. Please choose a different day for your appointment.`
                });
            } else if (availabilityAnalysis.occupancyRate > 80) {
                suggestions.push({
                    icon: '⚠️',
                    title: 'High Demand Day',
                    text: `${day} is ${availabilityAnalysis.occupancyRate}% booked. We recommend booking early or choosing another day.`
                });
            } else if (availabilityAnalysis.availableCount >= 5) {
                suggestions.push({
                    icon: '✅',
                    title: 'Plenty of Availability',
                    text: `Great news! ${day} has ${availabilityAnalysis.availableCount} available time slots. You have flexible options!`
                });
            }
            
            // Suggest recommended times
            if (availabilityAnalysis.recommendedSlots.length > 0) {
                const recommendedText = availabilityAnalysis.recommendedSlots.length === 1 
                    ? availabilityAnalysis.recommendedSlots[0]
                    : `${availabilityAnalysis.recommendedSlots.slice(0, 2).join(' or ')}${availabilityAnalysis.recommendedSlots.length > 2 ? `, or ${availabilityAnalysis.recommendedSlots[2]}` : ''}`;
                
                suggestions.push({
                    icon: '⏰',
                    title: 'Best Available Times',
                    text: `For ${day}, we recommend: ${recommendedText}. These times have the least wait time.`
                });
            }
        }
        
        // Add conflict warning if needed
        if (conflicts.length > 0) {
            const alternativeTime = availabilityAnalysis?.recommendedSlots[0] || optimizedTimes[0] || timeSuggestions[0] || 'an earlier time';
            suggestions.push({
                icon: '⚠️',
                title: 'Time Conflict Detected',
                text: `Your selected time (${timeSlot}) conflicts with existing appointments. We suggest ${alternativeTime} instead for faster service.`
            });
        }
        
        // Add AI-optimized time suggestions (if no conflict)
        if (optimizedTimes.length > 0 && !conflicts.length && (!availabilityAnalysis || availabilityAnalysis.availableCount > 0)) {
            const bestTime = optimizedTimes[0];
            suggestions.push({
                icon: '🤖',
                title: 'AI-Optimized Time',
                text: `Based on our schedule analysis, ${bestTime} is the optimal time for your ${serviceType === 'water' ? 'urgent' : 'quick'} service. Less wait time!`
            });
        }
        
        // Add pattern-based insights
        if (patterns && patterns.mostPopularService === serviceType) {
            suggestions.push({
                icon: '📊',
                title: 'Popular Service',
                text: `This is our most popular service! We're experts at ${serviceType} repairs.`
            });
        }
        
        // Add service-specific suggestions
        if (serviceAnalysis) {
            suggestions.push({
                icon: '💡',
                title: serviceAnalysis.title,
                text: serviceAnalysis.text
            });
        }
        
        // Add preparation tips
        suggestions.push({
            icon: '📋',
            title: 'Preparation Tip',
            text: getPreparationTip(serviceType, phoneModel)
        });
        
        return suggestions.slice(0, 4); // Limit to 4 suggestions
    } catch (error) {
        console.error('Error generating AI suggestions:', error);
        return [];
    }
}

// Check for appointment conflicts
function checkAppointmentConflicts(day, timeSlot, existingAppointments) {
    if (!day || !timeSlot || day === 'Not specified' || timeSlot === 'Not specified') {
        return [];
    }
    
    const conflicts = [];
    const selectedTime = parseTimeSlot(timeSlot);
    
    existingAppointments.forEach(apt => {
        if (apt.status === 'cancelled') return;
        if (apt.day && apt.day.toLowerCase() === day.toLowerCase()) {
            const aptTime = parseTimeSlot(apt.timeSlot);
            if (aptTime && selectedTime && Math.abs(aptTime - selectedTime) < 60) {
                conflicts.push(apt);
            }
        }
    });
    
    return conflicts;
}

// Parse time slot to minutes (e.g., "2 PM" -> 840 minutes)
function parseTimeSlot(timeSlot) {
    if (!timeSlot || timeSlot === 'Not specified') return null;
    
    const match = timeSlot.match(/(\d+)\s*(am|pm|AM|PM)/i);
    if (!match) return null;
    
    let hours = parseInt(match[1]);
    const period = match[2].toLowerCase();
    
    if (period === 'pm' && hours !== 12) hours += 12;
    if (period === 'am' && hours === 12) hours = 0;
    
    return hours * 60; // Convert to minutes
}

// Get best time suggestions
function getBestTimeSuggestions(day, serviceType, existingAppointments) {
    const suggestions = [];
    
    // Define available time slots
    const timeSlots = [
        '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', 
        '3 PM', '4 PM', '5 PM', '6 PM'
    ];
    
    // Filter out conflicting times
    const dayAppointments = existingAppointments.filter(apt => 
        apt.day && apt.day.toLowerCase() === day.toLowerCase() && apt.status !== 'cancelled'
    );
    
    const busyTimes = dayAppointments.map(apt => parseTimeSlot(apt.timeSlot)).filter(t => t !== null);
    
    // Find available times
    const availableTimes = timeSlots.filter(slot => {
        const slotTime = parseTimeSlot(slot);
        return !busyTimes.some(bt => Math.abs(bt - slotTime) < 60);
    });
    
    // Suggest morning times for urgent services
    if (serviceType === 'water') {
        const morningSlots = availableTimes.filter(slot => {
            const time = parseTimeSlot(slot);
            return time && time < 720; // Before 12 PM
        });
        if (morningSlots.length > 0) {
            suggestions.push(morningSlots[0]);
        }
    }
    
    // Suggest less busy times
    if (availableTimes.length > 0) {
        suggestions.push(availableTimes[0]);
    }
    
    return suggestions;
}

// Analyze service requirements
function analyzeServiceRequirements(serviceType, phoneModel) {
    const analysis = {
        screen: {
            title: 'Screen Repair Note',
            text: 'Please bring your phone fully charged. We\'ll test the screen after replacement to ensure everything works perfectly.'
        },
        battery: {
            title: 'Battery Replacement Note',
            text: 'Your phone will be powered off during replacement. Please back up important data before your appointment.'
        },
        charging: {
            title: 'Charging Port Repair',
            text: 'We\'ll clean the port first. If cleaning doesn\'t work, we\'ll replace the charging port assembly.'
        },
        water: {
            title: 'Urgent Water Damage',
            text: '⚠️ This is time-sensitive! The sooner we see your phone, the better chance of recovery. Bring it in ASAP.'
        }
    };
    
    return analysis[serviceType] || null;
}

// Get preparation tip
function getPreparationTip(serviceType, phoneModel) {
    const tips = [
        'Back up your data before the appointment if possible.',
        'Bring your phone charger and any accessories.',
        'Remove any screen protectors or cases before arrival.',
        'Note down any specific issues or symptoms you\'ve noticed.'
    ];
    
    if (serviceType === 'water') {
        return '⚠️ Turn off your phone immediately and don\'t charge it. Bring it in as soon as possible for best results.';
    }
    
    return tips[Math.floor(Math.random() * tips.length)];
}

// Clear form validation errors
function clearAppointmentFormErrors() {
    const errorDiv = document.getElementById('appointmentFormError');
    const nameError = document.getElementById('customerNameError');
    const phoneError = document.getElementById('customerPhoneError');
    const emailError = document.getElementById('customerEmailError');
    
    if (errorDiv) {
        errorDiv.style.display = 'none';
        errorDiv.textContent = '';
    }
    if (nameError) {
        nameError.style.display = 'none';
        nameError.textContent = '';
    }
    if (phoneError) {
        phoneError.style.display = 'none';
        phoneError.textContent = '';
    }
    if (emailError) {
        emailError.style.display = 'none';
        emailError.textContent = '';
    }
    
    // Remove error styling from inputs
    const nameInput = document.getElementById('customerName');
    const phoneInput = document.getElementById('customerPhone');
    const emailInput = document.getElementById('customerEmail');
    
    if (nameInput) nameInput.style.borderColor = '';
    if (phoneInput) phoneInput.style.borderColor = '';
    if (emailInput) emailInput.style.borderColor = '';
}

// Show form validation error
function showAppointmentFormError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + 'Error');
    const inputElement = document.getElementById(fieldId);
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    if (inputElement) {
        inputElement.style.borderColor = '#dc2626';
        inputElement.focus();
    }
}

// Confirm appointment and log it
async function confirmAppointment() {
    if (!pendingAppointment) return;
    
    // Clear previous errors
    clearAppointmentFormErrors();
    
    // Get form elements
    const nameInput = document.getElementById('customerName');
    const phoneInput = document.getElementById('customerPhone');
    const emailInput = document.getElementById('customerEmail');
    const notesInput = document.getElementById('appointmentNotes');
    const errorDiv = document.getElementById('appointmentFormError');
    
    if (!nameInput || !phoneInput) {
        if (errorDiv) {
            errorDiv.textContent = '⚠️ Form fields not found. Please refresh the page.';
            errorDiv.style.display = 'block';
        }
        return;
    }
    
    const customerName = nameInput.value.trim();
    const customerPhone = phoneInput.value.trim();
    const customerEmail = emailInput ? emailInput.value.trim() : '';
    const notes = notesInput ? notesInput.value.trim() : '';
    
    // Validate required fields
    let hasErrors = false;
    
    if (!customerName) {
        showAppointmentFormError('customerName', 'Full name is required');
        hasErrors = true;
    }
    
    if (!customerPhone) {
        showAppointmentFormError('customerPhone', 'Phone number is required');
        hasErrors = true;
    } else {
        // Validate phone number format (basic)
        const phoneRegex = /^[\d\s\(\)\-]+$/;
        const phoneDigits = customerPhone.replace(/\D/g, '');
        if (!phoneRegex.test(customerPhone) || phoneDigits.length < 10) {
            showAppointmentFormError('customerPhone', 'Please enter a valid phone number (at least 10 digits)');
            hasErrors = true;
        }
    }
    
    // Validate email format if provided
    if (customerEmail && emailInput) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(customerEmail)) {
            showAppointmentFormError('customerEmail', 'Please enter a valid email address');
            hasErrors = true;
        }
    }
    
    // If there are validation errors, stop here
    if (hasErrors) {
        if (errorDiv) {
            errorDiv.textContent = '⚠️ Please fix the errors above to continue.';
            errorDiv.style.display = 'block';
        }
        return;
    }
    
    // Update pending appointment with customer info
    pendingAppointment.customerName = customerName;
    pendingAppointment.customerPhone = customerPhone;
    pendingAppointment.customerEmail = customerEmail;
    pendingAppointment.notes = notes;
    
    // Disable submit button to prevent double submission
    const confirmBtn = document.getElementById('confirmAppointmentBtn');
    if (confirmBtn) {
        confirmBtn.disabled = true;
        confirmBtn.textContent = '⏳ Confirming...';
    }
    
    try {
        // Log appointment to Firebase with customer info
        if (typeof logAppointment === 'function') {
            await logAppointment(
                pendingAppointment.phoneModel,
                pendingAppointment.serviceType,
                pendingAppointment.price,
                pendingAppointment.time,
                pendingAppointment.warranty,
                pendingAppointment.day,
                pendingAppointment.timeSlot,
                {
                    name: customerName,
                    phone: customerPhone,
                    email: customerEmail,
                    notes: notes
                }
            );
            
            // Show success message in chat
            const serviceName = pendingAppointment.serviceType === 'screen' ? 'Screen Repair' : 
                                pendingAppointment.serviceType === 'battery' ? 'Battery Replacement' :
                                pendingAppointment.serviceType === 'charging' ? 'Charging Port Repair' :
                                pendingAppointment.serviceType === 'water' ? 'Water Damage Repair' : 'Phone Repair';
            
            addMessage(`✅ Appointment confirmed, ${customerName}!\n\n📋 Your Appointment:\n• Service: ${serviceName}\n• Phone: ${pendingAppointment.phoneModel}\n• Date: ${pendingAppointment.day}\n• Time: ${pendingAppointment.timeSlot}\n• Price: ${pendingAppointment.price}\n\n📍 We're located at 221 Glendale Avenue, St. Catharines, ON L2T 2K9 (Pen Centre)\n🕒 Hours: Monday - Saturday, 9AM - 7PM\n\nWe'll see you soon! If you need to make any changes, just let me know.`, false, 'fallback');
            
            // Close modal immediately on success
            hideAppointmentModal();
            
            // Update appointments badge if available
            if (typeof updateAppointmentsBadge === 'function') {
                setTimeout(() => updateAppointmentsBadge(), 1000);
            }
        } else {
            console.error('logAppointment function not available');
            if (errorDiv) {
                errorDiv.textContent = '⚠️ Unable to save appointment. Please try again.';
                errorDiv.style.display = 'block';
            }
            if (confirmBtn) {
                confirmBtn.disabled = false;
                confirmBtn.textContent = 'Confirm Appointment';
            }
        }
    } catch (error) {
        console.error('Error confirming appointment:', error);
        if (errorDiv) {
            errorDiv.textContent = `⚠️ Error: ${error.message || 'Unable to save appointment. Please try again.'}`;
            errorDiv.style.display = 'block';
        }
        if (confirmBtn) {
            confirmBtn.disabled = false;
            confirmBtn.textContent = 'Confirm Appointment';
        }
    }
}

// Event listeners for appointment modal
if (closeAppointmentBtn) {
    closeAppointmentBtn.addEventListener('click', hideAppointmentModal);
}

if (cancelAppointmentBtn) {
    cancelAppointmentBtn.addEventListener('click', hideAppointmentModal);
}

if (confirmAppointmentBtn) {
    confirmAppointmentBtn.addEventListener('click', confirmAppointment);
}

if (appointmentModal) {
    appointmentModal.addEventListener('click', (e) => {
        if (e.target === appointmentModal) {
            hideAppointmentModal();
        }
    });
}

// Add real-time validation - clear errors as user types
document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('customerName');
    const phoneInput = document.getElementById('customerPhone');
    const emailInput = document.getElementById('customerEmail');
    
    if (nameInput) {
        nameInput.addEventListener('input', () => {
            const error = document.getElementById('customerNameError');
            if (error && error.style.display !== 'none') {
                error.style.display = 'none';
                nameInput.style.borderColor = '';
            }
        });
    }
    
    if (phoneInput) {
        phoneInput.addEventListener('input', () => {
            const error = document.getElementById('customerPhoneError');
            if (error && error.style.display !== 'none') {
                error.style.display = 'none';
                phoneInput.style.borderColor = '';
            }
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('input', () => {
            const error = document.getElementById('customerEmailError');
            if (error && error.style.display !== 'none') {
                error.style.display = 'none';
                emailInput.style.borderColor = '';
            }
        });
    }
    
    // Clear general error message when any field is edited
    const errorDiv = document.getElementById('appointmentFormError');
    if (errorDiv) {
        [nameInput, phoneInput, emailInput].forEach(input => {
            if (input) {
                input.addEventListener('input', () => {
                    if (errorDiv.style.display !== 'none') {
                        errorDiv.style.display = 'none';
                    }
                });
            }
        });
    }
});

// Wrapper function to show appointment modal instead of directly logging
function scheduleAppointment(phoneModel, serviceType, price, time, warranty, day, timeSlot) {
    showAppointmentModal(phoneModel, serviceType, price, time, warranty, day, timeSlot);
}

// AI-powered appointment reminder system
async function setupAIReminders() {
    try {
        const appointments = typeof getAllAppointments === 'function' ? await getAllAppointments() : [];
        const upcomingAppointments = appointments.filter(apt => {
            if (apt.status === 'cancelled' || apt.status === 'completed') return false;
            const aptDate = new Date(apt.createdAt);
            const now = new Date();
            const daysDiff = Math.floor((aptDate - now) / (1000 * 60 * 60 * 24));
            return daysDiff >= 0 && daysDiff <= 7; // Next 7 days
        });
        
        if (upcomingAppointments.length > 0) {
            console.log('📅 AI Reminder: Found', upcomingAppointments.length, 'upcoming appointments');
            
            // Show reminder in chat if user has upcoming appointments
            const sessionId = typeof getSessionId === 'function' ? getSessionId() : null;
            const userAppointments = upcomingAppointments.filter(apt => apt.sessionId === sessionId);
            
            if (userAppointments.length > 0 && chatContainer) {
                const reminder = userAppointments.map(apt => {
                    const date = new Date(apt.createdAt);
                    return `📅 ${apt.serviceName} - ${apt.day} at ${apt.timeSlot}`;
                }).join('\n');
                
                // Only show reminder once per session
                if (!sessionStorage.getItem('reminderShown')) {
                    setTimeout(() => {
                        addMessage(`🔔 Reminder: You have ${userAppointments.length} upcoming appointment(s):\n\n${reminder}\n\nNeed to reschedule? Just ask!`, false, 'fallback');
                        sessionStorage.setItem('reminderShown', 'true');
                    }, 3000);
                }
            }
        }
    } catch (error) {
        console.error('Error setting up AI reminders:', error);
    }
}

// Check if message is about rescheduling
function isRescheduleQuery(message) {
    const msg = message.toLowerCase();
    return msg.match(/reschedule|change appointment|move appointment|change time|different time|postpone|cancel appointment/) !== null;
}

// Handle reschedule request
async function handleRescheduleRequest(userMessage) {
    try {
        const userAppointments = await getUserAppointments();
        const pendingAppts = userAppointments.filter(apt => apt.status === 'pending' || apt.status === 'confirmed');
        
        if (pendingAppts.length === 0) {
            return `You don't have any appointments to reschedule. Would you like to book a new one?`;
        }
        
        if (pendingAppts.length === 1) {
            // Single appointment - offer to reschedule
            const apt = pendingAppts[0];
            const newTimeMatch = userMessage.match(/(\d+)\s*(am|pm|AM|PM)/i);
            const newDayMatch = userMessage.match(/(tomorrow|today|monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i);
            
            if (newTimeMatch || newDayMatch) {
                const newTime = newTimeMatch ? `${newTimeMatch[1]} ${newTimeMatch[2].toUpperCase()}` : apt.timeSlot;
                const newDay = newDayMatch ? newDayMatch[1] : apt.day;
                
                // Show reschedule confirmation
                showAppointmentModal(
                    apt.phoneModel,
                    apt.serviceType,
                    apt.price,
                    apt.repairTime,
                    apt.warranty,
                    newDay,
                    newTime
                );
                
                return `I can reschedule your ${apt.serviceName} appointment to ${newDay} at ${newTime}. Please confirm the details above.`;
            } else {
                return `I found your appointment: ${apt.serviceName} on ${apt.day} at ${apt.timeSlot}. What new date and time would you prefer?`;
            }
        } else {
            // Multiple appointments - list them
            const list = pendingAppts.map((apt, i) => 
                `${i + 1}. ${apt.serviceName} - ${apt.day} at ${apt.timeSlot}`
            ).join('\n');
            
            return `You have ${pendingAppts.length} appointments:\n\n${list}\n\nWhich one would you like to reschedule? Tell me the number or service name.`;
        }
    } catch (error) {
        console.error('Error handling reschedule:', error);
        return `I had trouble finding your appointments. Please try again.`;
    }
}

// AI analysis of appointment patterns
async function analyzeAppointmentPatterns() {
    try {
        const appointments = typeof getAllAppointments === 'function' ? await getAllAppointments() : [];
        
        if (appointments.length === 0) return null;
        
        // Analyze patterns
        const serviceCounts = {};
        const phoneCounts = {};
        const timeSlotCounts = {};
        const dayCounts = {};
        
        appointments.forEach(apt => {
            if (apt.status === 'cancelled') return;
            
            serviceCounts[apt.serviceType] = (serviceCounts[apt.serviceType] || 0) + 1;
            phoneCounts[apt.phoneModel] = (phoneCounts[apt.phoneModel] || 0) + 1;
            timeSlotCounts[apt.timeSlot] = (timeSlotCounts[apt.timeSlot] || 0) + 1;
            dayCounts[apt.day] = (dayCounts[apt.day] || 0) + 1;
        });
        
        const mostPopularService = Object.entries(serviceCounts).sort((a, b) => b[1] - a[1])[0];
        const mostPopularPhone = Object.entries(phoneCounts).sort((a, b) => b[1] - a[1])[0];
        const busiestTime = Object.entries(timeSlotCounts).sort((a, b) => b[1] - a[1])[0];
        const busiestDay = Object.entries(dayCounts).sort((a, b) => b[1] - a[1])[0];
        
        return {
            mostPopularService: mostPopularService ? mostPopularService[0] : null,
            mostPopularPhone: mostPopularPhone ? mostPopularPhone[0] : null,
            busiestTime: busiestTime ? busiestTime[0] : null,
            busiestDay: busiestDay ? busiestDay[0] : null,
            totalAppointments: appointments.filter(a => a.status !== 'cancelled').length
        };
    } catch (error) {
        console.error('Error analyzing appointment patterns:', error);
        return null;
    }
}

// AI-powered time optimization
function optimizeAppointmentTime(serviceType, preferredDay, existingAppointments) {
    const timeSlots = [
        { time: '9 AM', value: 540, popularity: 0.3 },
        { time: '10 AM', value: 600, popularity: 0.4 },
        { time: '11 AM', value: 660, popularity: 0.5 },
        { time: '12 PM', value: 720, popularity: 0.7 },
        { time: '1 PM', value: 780, popularity: 0.6 },
        { time: '2 PM', value: 840, popularity: 0.5 },
        { time: '3 PM', value: 900, popularity: 0.4 },
        { time: '4 PM', value: 960, popularity: 0.3 },
        { time: '5 PM', value: 1020, popularity: 0.2 },
        { time: '6 PM', value: 1080, popularity: 0.1 }
    ];
    
    // Filter out busy times
    const dayAppointments = existingAppointments.filter(apt => 
        apt.day && apt.day.toLowerCase() === preferredDay.toLowerCase() && apt.status !== 'cancelled'
    );
    
    const busyTimes = dayAppointments.map(apt => parseTimeSlot(apt.timeSlot)).filter(t => t !== null);
    
    // Score available times
    const scoredTimes = timeSlots.map(slot => {
        const isAvailable = !busyTimes.some(bt => Math.abs(bt - slot.value) < 60);
        let score = slot.popularity;
        
        // Boost morning times for urgent services
        if (serviceType === 'water' && slot.value < 720) {
            score += 0.3;
        }
        
        // Boost less popular times
        if (slot.popularity < 0.4) {
            score += 0.2;
        }
        
        return { ...slot, isAvailable, score };
    });
    
    // Sort by score and availability
    scoredTimes.sort((a, b) => {
        if (a.isAvailable && !b.isAvailable) return -1;
        if (!a.isAvailable && b.isAvailable) return 1;
        return b.score - a.score;
    });
    
    return scoredTimes.filter(t => t.isAvailable).slice(0, 3).map(t => t.time);
}

// Configuration - Hugging Face AI (Free, no API key needed)
const AI_CONFIG = {
    // Try these models: 'gpt2', 'distilgpt2', 'microsoft/DialoGPT-medium'
    model: 'gpt2' // Free text generation model
};

// Conversation history for context
let conversationHistory = [];

// Track conversation context
let conversationContext = {
    lastService: null,
    lastPhoneModel: null,
    schedulingIntent: false,
    lastPriceQuote: null,
    bargainingAttempts: 0,
    discountOffered: false,
    discountedPrice: null
};

// Track AI status
let aiStatus = {
    usingAI: false,
    lastCheck: null,
    apiWorking: null
};

// Knowledge base is now in knowledgeBase.js file

// Extract phone model from message - Comprehensive list for Canada
function extractPhoneModel(message) {
    const msg = message.toLowerCase();
    
    // iPhone models (most specific first)
    const iphoneModels = [
        'iphone 15 pro max', 'iphone 15 pro', 'iphone 15 plus', 'iphone 15',
        'iphone 14 pro max', 'iphone 14 pro', 'iphone 14 plus', 'iphone 14',
        'iphone 13 pro max', 'iphone 13 pro', 'iphone 13 mini', 'iphone 13',
        'iphone 12 pro max', 'iphone 12 pro', 'iphone 12 mini', 'iphone 12',
        'iphone 11 pro max', 'iphone 11 pro', 'iphone 11',
        'iphone xs max', 'iphone xs', 'iphone xr', 'iphone x',
        'iphone 8 plus', 'iphone 8',
        'iphone se 2022', 'iphone se 2020', 'iphone se'
    ];
    
    // Samsung models (most specific first)
    const samsungModels = [
        'samsung galaxy s24 ultra', 'samsung galaxy s24+', 'samsung galaxy s24 plus', 'samsung galaxy s24',
        'samsung galaxy s23 ultra', 'samsung galaxy s23+', 'samsung galaxy s23 plus', 'samsung galaxy s23',
        'samsung galaxy s22 ultra', 'samsung galaxy s22+', 'samsung galaxy s22 plus', 'samsung galaxy s22',
        'samsung galaxy s21 ultra', 'samsung galaxy s21+', 'samsung galaxy s21 plus', 'samsung galaxy s21',
        'samsung galaxy s20 ultra', 'samsung galaxy s20+', 'samsung galaxy s20 plus', 'samsung galaxy s20',
        'samsung galaxy note 20 ultra', 'samsung galaxy note 20',
        'samsung galaxy note 10+', 'samsung galaxy note 10 plus', 'samsung galaxy note 10', 'samsung galaxy note 9',
        'samsung galaxy z fold 6', 'samsung galaxy z fold 5', 'samsung galaxy z fold 4', 'samsung galaxy z fold 3',
        'samsung galaxy z flip 6', 'samsung galaxy z flip 5', 'samsung galaxy z flip 4', 'samsung galaxy z flip 3',
        'samsung galaxy a54', 'samsung galaxy a53', 'samsung galaxy a52', 'samsung galaxy a34',
        'samsung galaxy a33', 'samsung galaxy a24', 'samsung galaxy a23', 'samsung galaxy a14', 'samsung galaxy a13',
        'samsung galaxy a70', 'samsung galaxy a20'
    ];
    
    // Check iPhone models
    for (const model of iphoneModels) {
        if (msg.includes(model)) {
            // Format properly
            let formatted = model.split(' ').map((w, i) => {
                if (i === 0) return 'iPhone';
                if (w === 'se') return 'SE';
                if (w === 'pro' || w === 'max' || w === 'plus' || w === 'mini') return w.charAt(0).toUpperCase() + w.slice(1);
                if (w.match(/^\d+$/)) return w;
                if (w.match(/^\d{4}$/)) return `(${w})`;
                return w.charAt(0).toUpperCase() + w.slice(1);
            }).join(' ');
            return formatted;
        }
    }
    
    // Check Samsung models
    for (const model of samsungModels) {
        if (msg.includes(model)) {
            // Format properly
            let formatted = model.replace('samsung galaxy ', 'Samsung Galaxy ');
            formatted = formatted.replace(/\b(s|z|a)(\d+)\b/gi, (match, letter, num) => {
                return letter.toUpperCase() + num;
            });
            formatted = formatted.replace(/\b(ultra|plus|pro|max|mini|fold|flip)\b/gi, (match) => {
                return match.charAt(0).toUpperCase() + match.slice(1);
            });
            return formatted;
        }
    }
    
    // Check for brand only (fallback)
    if (msg.includes('iphone')) {
        // Try to extract number
        const numMatch = msg.match(/iphone[\s]?(\d+)/i);
        if (numMatch) {
            return `iPhone ${numMatch[1]}`;
        }
        return 'iPhone';
    }
    if (msg.includes('samsung') || msg.includes('galaxy')) {
        // Try to extract model
        const sMatch = msg.match(/(galaxy|samsung)[\s]?([s]?[\d]+)/i);
        if (sMatch) {
            return `Samsung Galaxy ${sMatch[2] || ''}`.trim();
        }
        return 'Samsung Galaxy';
    }
    if (msg.includes('pixel')) {
        const pixelMatch = msg.match(/pixel[\s]?(\d+)/i);
        if (pixelMatch) {
            return `Google Pixel ${pixelMatch[1]}`;
        }
        return 'Google Pixel';
    }
    if (msg.includes('oneplus')) {
        const oneplusMatch = msg.match(/oneplus[\s]?(\d+)/i);
        if (oneplusMatch) {
            return `OnePlus ${oneplusMatch[1]}`;
        }
        return 'OnePlus';
    }
    
    return null;
}

// Extract service type from message
function extractServiceType(message) {
    const msg = message.toLowerCase();
    if (msg.match(/screen|crack|shatter|display|broken screen|screen repair|fix.*screen|repair.*screen|phone screen/)) return 'screen';
    if (msg.match(/battery|dies|charge|drain|battery replacement|won't hold charge|swollen battery|replace.*battery/)) return 'battery';
    if (msg.match(/charging|charger|port|won't charge|charging port|usb|lightning|fix.*charge|repair.*charge/)) return 'charging';
    if (msg.match(/water|wet|dropped in|liquid|damage|moisture/)) return 'water';
    if (msg.match(/camera/)) return 'other';
    if (msg.match(/speaker|microphone/)) return 'other';
    if (msg.match(/button/)) return 'other';
    if (msg.match(/back glass|back cover/)) return 'other';
    return null;
}

// Check if message is asking about location
function isLocationQuery(message) {
    const msg = message.toLowerCase();
    return msg.match(/location|address|where|directions|map|find|come|visit|store|shop|place/) !== null;
}

// Check if message is asking about appointment history
function isAppointmentHistoryQuery(message) {
    const msg = message.toLowerCase();
    return msg.match(/my appointment|appointment history|view appointment|check appointment|appointments|my bookings|scheduled/) !== null;
}

// Check if message is asking about appointment status today
function isAppointmentStatusQuery(message) {
    const msg = message.toLowerCase();
    return msg.match(/i have an appointment|appointment today|do i have an appointment|my appointment today|appointment scheduled today|when is my appointment|what time is my appointment/) !== null;
}

// Check if message is asking about pickup time
function isPickupTimeQuery(message) {
    const msg = message.toLowerCase();
    return msg.match(/when can i pick up|pick up my phone|is my phone ready|phone ready|when will it be ready|pickup time|when can i get|is it done|ready for pickup|can i pick it up/) !== null;
}

// Get user's appointment history
async function getUserAppointments() {
    try {
        if (typeof getAllAppointments === 'function') {
            const allAppointments = await getAllAppointments();
            const sessionId = getSessionId();
            
            // Check if user is signed in
            const user = getCurrentUser();
            let userEmail = null;
            let userPhone = null;
            
            if (user) {
                userEmail = user.email;
                // Try to get phone from profile
                if (currentUserProfile && currentUserProfile.phone) {
                    userPhone = currentUserProfile.phone;
                }
            }
            
            // Filter appointments by session ID, user email, phone, or customer info
            return allAppointments.filter(apt => {
                // Match by session ID
                if (apt.sessionId === sessionId) return true;
                
                // Match by user email if signed in
                if (userEmail && apt.customerInfo && apt.customerInfo.email === userEmail) return true;
                
                // Match by phone number
                if (userPhone && apt.customerInfo && apt.customerInfo.phone === userPhone) return true;
                
                // Match by customer info phone (for non-signed-in users)
                if (apt.customerInfo && apt.customerInfo.phone) return true;
                
                return false;
            });
        }
        return [];
    } catch (error) {
        console.error('Error getting user appointments:', error);
        return [];
    }
}

// Format appointment for display
function formatAppointmentForDisplay(apt) {
    const date = new Date(apt.createdAt);
    const formattedDate = date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    return `📅 ${apt.serviceName || 'Phone Repair'}
📱 ${apt.phoneModel || 'Not specified'}
💰 ${apt.price || 'Contact for quote'}
📅 ${apt.day || 'Not specified'} at ${apt.timeSlot || 'Not specified'}
⏱️ ${apt.repairTime || '30-60 min'}
🛡️ ${apt.warranty || '90 days'}
📊 Status: ${apt.status || 'pending'}
📝 Created: ${formattedDate}`;
}

// Check if message is asking for price
function isPriceQuery(message) {
    const msg = message.toLowerCase();
    return msg.match(/how much|price|cost|estimate|pricing|fee|charge|what.*cost|how.*much/) !== null;
}

// Check if message contains scheduling/time information
function hasSchedulingInfo(message) {
    const msg = message.toLowerCase();
    return msg.match(/tomorrow|today|monday|tuesday|wednesday|thursday|friday|saturday|sunday|am|pm|\d+\s*(am|pm)|schedule|appointment|book|at\s+\d+/) !== null;
}

// Check if message is about bargaining/negotiation
function isBargainingQuery(message) {
    const msg = message.toLowerCase();
    return msg.match(/cheaper|discount|deal|lower|reduce|bargain|negotiate|can you do|better price|best price|can.*lower|make it|cut.*price|drop.*price|less.*money|too expensive|expensive|high|lower price|reduce price|discount|deal|bargain/) !== null;
}

// Check if customer is threatening to go elsewhere
function isThreateningToLeave(message) {
    const msg = message.toLowerCase();
    return msg.match(/elsewhere|somewhere else|other place|other shop|other store|competitor|another place|different place|go.*elsewhere|find.*elsewhere|check.*elsewhere|look.*elsewhere|other.*repair|competition|other.*store|other.*shop/) !== null;
}

// Calculate discounted price (10% discount)
function calculateDiscount(priceString) {
    // Extract number from price string (e.g., "$149" -> 149)
    const priceMatch = priceString.match(/\$?(\d+)/);
    if (!priceMatch) return priceString;
    
    const originalPrice = parseInt(priceMatch[1]);
    const discountedPrice = Math.round(originalPrice * 0.9); // 10% off
    return `$${discountedPrice}`;
}

// Update conversation context
function updateContext(userMessage) {
    const phoneModel = extractPhoneModel(userMessage);
    const serviceType = extractServiceType(userMessage);
    const hasSchedule = hasSchedulingInfo(userMessage);
    
    // Update phone model if mentioned
    if (phoneModel) {
        conversationContext.lastPhoneModel = phoneModel;
    }
    
    // Update service type if mentioned
    if (serviceType) {
        conversationContext.lastService = serviceType;
    }
    
    // Update scheduling intent
    if (hasSchedule) {
        conversationContext.schedulingIntent = true;
    }
    
    // Track bargaining attempts
    if (isBargainingQuery(userMessage)) {
        conversationContext.bargainingAttempts += 1;
    }
    
    // Don't reset context on greetings
    if (userMessage.toLowerCase().match(/^(hi|hello|hey|greetings)$/)) {
        return; // Keep existing context
    }
}

// Get price quote with detailed scheduling prompt
function getPriceQuote(phoneModel, serviceType) {
    const price = getPrice(phoneModel, serviceType);
    const serviceName = serviceType === 'screen' ? 'Screen Repair' : 
                        serviceType === 'battery' ? 'Battery Replacement' :
                        serviceType === 'charging' ? 'Charging Port Repair' :
                        serviceType === 'water' ? 'Water Damage Repair' : 'Phone Repair';
    
    let response = `Perfect! Here are the details for ${serviceName} on your ${phoneModel || 'phone'}:\n\n`;
    response += `💰 Price: ${price.price}\n`;
    response += `⏱️ Repair Time: ${price.time}\n`;
    response += `🛡️ Warranty: ${price.warranty}\n\n`;
    
    // Add service-specific details
    if (serviceType === 'screen') {
        response += `We'll replace your broken screen with a high-quality replacement that matches your phone's original display. Most screen repairs are completed the same day.\n\n`;
    } else if (serviceType === 'battery') {
        response += `We'll install a new, high-quality battery that will restore your phone's performance. Battery replacement is quick and usually done same-day.\n\n`;
    } else if (serviceType === 'charging') {
        response += `We'll clean or replace the charging port to get your phone charging properly again. This is a common repair and usually takes 30-60 minutes.\n\n`;
    } else if (serviceType === 'water') {
        response += `⚠️ This is urgent! Water damage is time-sensitive. The sooner we see your phone, the better chance of saving it. We'll clean the internals and replace any damaged components.\n\n`;
    }
    
    response += `Would you like me to schedule an appointment? We're open Monday-Saturday, 9AM-7PM, and offer same-day service!`;
    
    return response;
}

// Fallback AI response function (phone repair specific)
async function getFallbackResponse(userMessage) {
    const message = userMessage.toLowerCase().trim();
    
    // Update context first
    updateContext(userMessage);
    
    // Use context if current message doesn't have info
    const phoneModel = extractPhoneModel(userMessage) || conversationContext.lastPhoneModel;
    const serviceType = extractServiceType(userMessage) || conversationContext.lastService;
    const isPriceQuestion = isPriceQuery(userMessage);
    const hasSchedule = hasSchedulingInfo(userMessage) || conversationContext.schedulingIntent;
    const isBargaining = isBargainingQuery(userMessage);

    // Handle bargaining/negotiation requests
    if (isBargaining && phoneModel && serviceType) {
        const price = getPrice(phoneModel, serviceType);
        const threateningToLeave = isThreateningToLeave(userMessage);
        const bargainingCount = conversationContext.bargainingAttempts;
        
        // Offer discount if: they've bargained 2+ times OR they're threatening to go elsewhere
        if ((bargainingCount >= 2 || threateningToLeave) && !conversationContext.discountOffered) {
            conversationContext.discountOffered = true;
            const discountedPrice = calculateDiscount(price.price);
            conversationContext.discountedPrice = discountedPrice; // Store discounted price
            const serviceName = serviceType === 'screen' ? 'screen repair' : 
                                serviceType === 'battery' ? 'battery replacement' :
                                serviceType === 'charging' ? 'charging port fix' : 'repair';
            
            if (threateningToLeave) {
                return `Okay, okay! Look, I really want your business. I can do ${discountedPrice} for your ${phoneModel} ${serviceName} - that's 10% off the regular ${price.price}. That's the best I can do, and honestly, I'm already cutting it pretty close on my end.\n\nYou're still getting the same quality parts, expert work, and ${price.warranty} warranty. Just the price is a bit better for you.\n\nDoes that work? Want me to schedule you in?`;
            } else {
                return `Alright, you know what? I like you, and I want to earn your business. I can do ${discountedPrice} for your ${phoneModel} ${serviceName} - that's 10% off the regular ${price.price}. That's honestly the best I can do without losing money on this.\n\nYou're still getting the same quality - good parts, expert work, and ${price.warranty} warranty. Just a better price for you.\n\nSound good? Want to schedule an appointment?`;
            }
        }
        
        // Regular bargaining response (no discount yet)
        const responses = knowledgeBase.bargaining;
        const response = responses[Math.floor(Math.random() * responses.length)];
        return typeof response === 'function' ? response(phoneModel, serviceType, price.price) : response;
    }

    // If we have both phone and service (from context or current message), provide quote
    if (phoneModel && serviceType) {
        if (hasSchedule || message.match(/schedule|appointment|book|tomorrow|today|at\s+\d+/)) {
            // User wants to schedule - provide full details and confirm time
            const price = getPrice(phoneModel, serviceType);
            const finalPrice = conversationContext.discountedPrice || price.price; // Use discounted price if available
            const serviceName = serviceType === 'screen' ? 'Screen Repair' : 
                                serviceType === 'battery' ? 'Battery Replacement' :
                                serviceType === 'charging' ? 'Charging Port Repair' :
                                serviceType === 'water' ? 'Water Damage Repair' : 'Phone Repair';
            
            let response = `Perfect! I can schedule ${serviceName} for your ${phoneModel}.\n\n`;
            response += `📋 Details:\n`;
            response += `• Service: ${serviceName}\n`;
            response += `• Phone: ${phoneModel}\n`;
            response += `• Price: ${finalPrice}`;
            if (conversationContext.discountedPrice) {
                response += ` (discounted from ${price.price})`;
            }
            response += `\n• Time: ${price.time}\n`;
            response += `• Warranty: ${price.warranty}\n\n`;
            
            // Extract time if mentioned
            const timeMatch = message.match(/(\d+)\s*(am|pm|AM|PM)/);
            const dayMatch = message.match(/(tomorrow|today|monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i);
            
            if (timeMatch || dayMatch) {
                const time = timeMatch ? `${timeMatch[1]} ${timeMatch[2].toUpperCase()}` : 'your preferred time';
                const day = dayMatch ? dayMatch[1] : 'your preferred day';
                response += `I've noted you'd like to come in ${day} at ${time}. `;
                
                // Check availability before showing modal
                if (typeof getAllAppointments === 'function') {
                    const existingAppointments = await getAllAppointments();
                    const availability = analyzeAppointmentAvailability(day, existingAppointments);
                    
                    if (availability) {
                        if (timeMatch && availability.availableCount > 0) {
                            // Check if selected time is available
                            const conflicts = checkAppointmentConflicts(day, time, existingAppointments);
                            if (conflicts.length > 0 && availability.recommendedSlots.length > 0) {
                                response += `\n\n⚠️ Note: ${time} may be busy. I'll show you the best available times when you confirm. `;
                            } else if (availability.availableCount < 3) {
                                response += `\n\n📅 ${day} is ${availability.occupancyRate}% booked. I'll show you available slots. `;
                            }
                        } else if (!timeMatch && availability.recommendedSlots.length > 0) {
                            response += `\n\n⏰ I've analyzed our schedule and will suggest the best available time for ${day}. `;
                        }
                    }
                }
                
                // Show appointment confirmation modal
                if (typeof scheduleAppointment === 'function') {
                    scheduleAppointment(phoneModel, serviceType, finalPrice, price.time, price.warranty, day, time);
                }
            } else {
                // Show appointment confirmation modal even without specific time
                response += `\n\n📅 I'll analyze our schedule and suggest the best available time for you. `;
                if (typeof scheduleAppointment === 'function') {
                    scheduleAppointment(phoneModel, serviceType, finalPrice, price.time, price.warranty, 'Not specified', 'Not specified');
                }
            }
            
            response += `We're open Monday-Saturday, 9AM-7PM. Does this work for you?`;
            return response;
        } else if (isPriceQuestion) {
            return getPriceQuote(phoneModel, serviceType);
        } else {
            // Provide info and ask about scheduling
            const price = getPrice(phoneModel, serviceType);
            const serviceName = serviceType === 'screen' ? 'screen repair' : 
                                serviceType === 'battery' ? 'battery replacement' :
                                serviceType === 'charging' ? 'charging port repair' :
                                serviceType === 'water' ? 'water damage repair' : 'repair';
            return `Great! For your ${phoneModel}, ${serviceName} costs ${price.price} and takes ${price.time} with a ${price.warranty} warranty. Would you like me to schedule an appointment?`;
        }
    }

    // Check for keywords and respond accordingly
    if (message.match(/hi|hello|hey|greetings/)) {
        return knowledgeBase.greeting[Math.floor(Math.random() * knowledgeBase.greeting.length)];
    }
    
    if (message.match(/schedule|appointment|book|set up|when|available|come in|yes.*schedule|yes.*appointment|book.*appointment|tomorrow|today|at\s+\d+/)) {
        // Use context if available
        const responses = knowledgeBase.scheduling;
        const response = responses[Math.floor(Math.random() * responses.length)];
        return typeof response === 'function' ? response(phoneModel || conversationContext.lastPhoneModel, serviceType || conversationContext.lastService) : response;
    }
    
    // Price queries - try to extract info and provide quote
    if (isPriceQuestion) {
        if (phoneModel && serviceType) {
            return getPriceQuote(phoneModel, serviceType);
        } else if (phoneModel) {
            return `I can help with pricing! What service do you need for your ${phoneModel}? (Screen repair, battery replacement, charging port, etc.)`;
        } else if (serviceType) {
            return `I can provide pricing for ${serviceType === 'screen' ? 'screen repair' : serviceType === 'battery' ? 'battery replacement' : serviceType === 'charging' ? 'charging port repair' : 'that service'}! What phone model do you have?`;
        }
        return knowledgeBase.estimate[Math.floor(Math.random() * knowledgeBase.estimate.length)];
    }
    
    // Phone-specific repairs - check if scheduling is mentioned
    if (message.match(/screen|crack|shatter|display|broken screen|screen repair|fix.*screen|repair.*screen/)) {
        // If scheduling info is present, provide full scheduling response
        const effectivePhone = phoneModel || conversationContext.lastPhoneModel;
        const effectiveService = 'screen';
        
        if (hasSchedule) {
            const price = getPrice(effectivePhone, effectiveService);
            const timeMatch = message.match(/(\d+)\s*(am|pm|AM|PM)/i);
            const dayMatch = message.match(/(tomorrow|today|monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i);
            const time = timeMatch ? `${timeMatch[1]} ${timeMatch[2].toUpperCase()}` : 'your preferred time';
            const day = dayMatch ? dayMatch[1] : 'your preferred day';
            
            if (effectivePhone) {
                // Show appointment confirmation modal
                if (typeof scheduleAppointment === 'function') {
                    scheduleAppointment(effectivePhone, 'screen', price.price, price.time, price.warranty, day, time);
                }
                return `Perfect! I can schedule screen repair for your ${effectivePhone} ${day} at ${time}.\n\n📋 Details:\n• Service: Screen Repair\n• Phone: ${effectivePhone}\n• Price: ${price.price}\n• Time: ${price.time}\n• Warranty: ${price.warranty}\n\nWe're open Monday-Saturday, 9AM-7PM. Does this time work for you?`;
            } else {
                return `I'd be happy to schedule screen repair ${day} at ${time}! What phone model do you have? Once I know that, I can give you the exact price and confirm the appointment.`;
            }
        }
        
        const responses = knowledgeBase.screen;
        const response = responses[Math.floor(Math.random() * responses.length)];
        let answer = typeof response === 'function' ? response(effectivePhone) : response;
        // If we have both phone and service, add scheduling prompt
        if (effectivePhone && !answer.includes('schedule') && !answer.includes('appointment')) {
            answer += ' Would you like me to schedule an appointment?';
        }
        return answer;
    }
    
    if (message.match(/battery|dies|charge|drain|battery replacement|won't hold charge|swollen battery/)) {
        if (hasSchedule && phoneModel) {
            const price = getPrice(phoneModel, 'battery');
            const timeMatch = message.match(/(\d+)\s*(am|pm|AM|PM)/);
            const dayMatch = message.match(/(tomorrow|today|monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i);
            const time = timeMatch ? `${timeMatch[1]} ${timeMatch[2].toUpperCase()}` : 'your preferred time';
            const day = dayMatch ? dayMatch[1] : 'your preferred day';
            
            // Show appointment confirmation modal
            if (typeof scheduleAppointment === 'function') {
                scheduleAppointment(phoneModel, 'battery', price.price, price.time, price.warranty, day, time);
            }
            return `Perfect! I can schedule battery replacement for your ${phoneModel} ${day} at ${time}.\n\n📋 Details:\n• Service: Battery Replacement\n• Phone: ${phoneModel}\n• Price: ${price.price}\n• Time: ${price.time}\n• Warranty: ${price.warranty}\n\nWe're open Monday-Saturday, 9AM-7PM. Does this time work for you?`;
        }
        
        const responses = knowledgeBase.battery;
        const response = responses[Math.floor(Math.random() * responses.length)];
        let answer = typeof response === 'function' ? response(phoneModel || conversationContext.lastPhoneModel) : response;
        if ((phoneModel || conversationContext.lastPhoneModel) && !answer.includes('schedule') && !answer.includes('appointment')) {
            answer += ' Would you like me to schedule an appointment?';
        }
        return answer;
    }
    
    if (message.match(/charging|charger|port|won't charge|charging port|usb|lightning/)) {
        if (hasSchedule && phoneModel) {
            const price = getPrice(phoneModel, 'charging');
            const timeMatch = message.match(/(\d+)\s*(am|pm|AM|PM)/);
            const dayMatch = message.match(/(tomorrow|today|monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i);
            const time = timeMatch ? `${timeMatch[1]} ${timeMatch[2].toUpperCase()}` : 'your preferred time';
            const day = dayMatch ? dayMatch[1] : 'your preferred day';
            
            // Show appointment confirmation modal
            if (typeof scheduleAppointment === 'function') {
                scheduleAppointment(phoneModel, 'charging', price.price, price.time, price.warranty, day, time);
            }
            return `Perfect! I can schedule charging port repair for your ${phoneModel} ${day} at ${time}.\n\n📋 Details:\n• Service: Charging Port Repair\n• Phone: ${phoneModel}\n• Price: ${price.price}\n• Time: ${price.time}\n• Warranty: ${price.warranty}\n\nWe're open Monday-Saturday, 9AM-7PM. Does this time work for you?`;
        }
        
        const responses = knowledgeBase.charging;
        const response = responses[Math.floor(Math.random() * responses.length)];
        let answer = typeof response === 'function' ? response(phoneModel || conversationContext.lastPhoneModel) : response;
        if ((phoneModel || conversationContext.lastPhoneModel) && !answer.includes('schedule') && !answer.includes('appointment')) {
            answer += ' Would you like me to schedule an appointment?';
        }
        return answer;
    }
    
    if (message.match(/water|wet|dropped in|liquid|damage|moisture/)) {
        let answer = knowledgeBase.water[Math.floor(Math.random() * knowledgeBase.water.length)];
        if ((phoneModel || conversationContext.lastPhoneModel) && !answer.includes('schedule') && !answer.includes('appointment')) {
            answer += ' Would you like me to schedule an urgent appointment?';
        }
        return answer;
    }
    
    // If user just mentions phone model, check if we have service in context
    if (phoneModel && !serviceType && conversationContext.lastService) {
        // User is providing phone model for previously mentioned service
        const price = getPrice(phoneModel, conversationContext.lastService);
        const serviceName = conversationContext.lastService === 'screen' ? 'Screen Repair' : 
                            conversationContext.lastService === 'battery' ? 'Battery Replacement' :
                            conversationContext.lastService === 'charging' ? 'Charging Port Repair' :
                            conversationContext.lastService === 'water' ? 'Water Damage Repair' : 'Phone Repair';
        
        if (conversationContext.schedulingIntent) {
                // Show appointment confirmation modal
                if (typeof scheduleAppointment === 'function') {
                    scheduleAppointment(phoneModel, serviceType, price.price, price.time, price.warranty, 'Not specified', 'Not specified');
                }
            return `Perfect! I can schedule ${serviceName} for your ${phoneModel}.\n\n📋 Details:\n• Service: ${serviceName}\n• Phone: ${phoneModel}\n• Price: ${price.price}\n• Time: ${price.time}\n• Warranty: ${price.warranty}\n\nWhat day and time works best for you? We're open Monday-Saturday, 9AM-7PM.`;
        }
        
        return `Great! For your ${phoneModel}, ${serviceName.toLowerCase()} costs ${price.price} and takes ${price.time} with a ${price.warranty} warranty. Would you like me to schedule an appointment?`;
    }
    
    // If user just mentions service, check if we have phone model in context
    if (serviceType && !phoneModel && conversationContext.lastPhoneModel) {
        // User is providing service for previously mentioned phone
        const price = getPrice(conversationContext.lastPhoneModel, serviceType);
        const serviceName = serviceType === 'screen' ? 'Screen Repair' : 
                            serviceType === 'battery' ? 'Battery Replacement' :
                            serviceType === 'charging' ? 'Charging Port Repair' :
                            serviceType === 'water' ? 'Water Damage Repair' : 'Phone Repair';
        
        if (hasSchedule) {
            const timeMatch = message.match(/(\d+)\s*(am|pm|AM|PM)/);
            const dayMatch = message.match(/(tomorrow|today|monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i);
            const time = timeMatch ? `${timeMatch[1]} ${timeMatch[2].toUpperCase()}` : 'your preferred time';
            const day = dayMatch ? dayMatch[1] : 'your preferred day';
            
            // Show appointment confirmation modal
            if (typeof scheduleAppointment === 'function') {
                scheduleAppointment(conversationContext.lastPhoneModel, serviceType, price.price, price.time, price.warranty, day, time);
            }
            return `Perfect! I can schedule ${serviceName} for your ${conversationContext.lastPhoneModel} ${day} at ${time}.\n\n📋 Details:\n• Service: ${serviceName}\n• Phone: ${conversationContext.lastPhoneModel}\n• Price: ${price.price}\n• Time: ${price.time}\n• Warranty: ${price.warranty}\n\nWe're open Monday-Saturday, 9AM-7PM. Does this time work for you?`;
        }
        
        return `Great! For your ${conversationContext.lastPhoneModel}, ${serviceName.toLowerCase()} costs ${price.price} and takes ${price.time} with a ${price.warranty} warranty. Would you like me to schedule an appointment?`;
    }
    
    if (message.match(/service|what do you|offer|repair|fix|handle|what can you/)) {
        return knowledgeBase.services[Math.floor(Math.random() * knowledgeBase.services.length)];
    }
    
    if (message.match(/contact|phone|email|call|reach|support|help line/)) {
        return knowledgeBase.contact[Math.floor(Math.random() * knowledgeBase.contact.length)];
    }
    
    // Handle bargaining even without full context
    if (isBargaining) {
        if (phoneModel && serviceType) {
            const price = getPrice(phoneModel, serviceType);
            const threateningToLeave = isThreateningToLeave(userMessage);
            const bargainingCount = conversationContext.bargainingAttempts;
            
            // Offer discount if: they've bargained 2+ times OR they're threatening to go elsewhere
            if ((bargainingCount >= 2 || threateningToLeave) && !conversationContext.discountOffered) {
                conversationContext.discountOffered = true;
                const discountedPrice = calculateDiscount(price.price);
                conversationContext.discountedPrice = discountedPrice; // Store discounted price
                const serviceName = serviceType === 'screen' ? 'screen repair' : 
                                    serviceType === 'battery' ? 'battery replacement' :
                                    serviceType === 'charging' ? 'charging port fix' : 'repair';
                
                if (threateningToLeave) {
                    return `Okay, okay! Look, I really want your business. I can do ${discountedPrice} for your ${phoneModel} ${serviceName} - that's 10% off the regular ${price.price}. That's the best I can do, and honestly, I'm already cutting it pretty close on my end.\n\nYou're still getting the same quality parts, expert work, and ${price.warranty} warranty. Just the price is a bit better for you.\n\nDoes that work? Want me to schedule you in?`;
                } else {
                    return `Alright, you know what? I like you, and I want to earn your business. I can do ${discountedPrice} for your ${phoneModel} ${serviceName} - that's 10% off the regular ${price.price}. That's honestly the best I can do without losing money on this.\n\nYou're still getting the same quality - good parts, expert work, and ${price.warranty} warranty. Just a better price for you.\n\nSound good? Want to schedule an appointment?`;
                }
            }
            
            // Regular bargaining response (no discount yet)
            const responses = knowledgeBase.bargaining;
            const response = responses[Math.floor(Math.random() * responses.length)];
            return typeof response === 'function' ? response(phoneModel, serviceType, price.price) : response;
        } else {
            return "I totally get wanting a good deal! Our prices are already pretty competitive for the quality you're getting - quality parts, expert work, and a warranty. What phone do you have and what needs fixing? Once I know that, I can give you the exact price and explain what's included.";
        }
    }
    
    // Handle appointment history queries
    if (isAppointmentHistoryQuery(message)) {
        getUserAppointments().then(userAppointments => {
            if (userAppointments.length > 0) {
                const appointmentsList = userAppointments
                    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                    .slice(0, 5)
                    .map((apt, index) => `${index + 1}. ${formatAppointmentForDisplay(apt)}`)
                    .join('\n\n');
                
                const historyResponse = `📅 Here are your appointments:\n\n${appointmentsList}\n\n${userAppointments.length > 5 ? `\n(Showing 5 most recent of ${userAppointments.length} total)` : ''}\n\nNeed to reschedule or cancel? Just let me know!`;
                addMessage(historyResponse, false, 'fallback');
            } else {
                addMessage(`You don't have any appointments scheduled yet. Would you like to book one? Just tell me what phone you have and what needs fixing!`, false, 'fallback');
            }
        }).catch(error => {
            console.error('Error getting appointments:', error);
            addMessage('I had trouble retrieving your appointments. Please try again.', false, 'fallback');
        });
        return 'Checking your appointments...';
    }
    
    // Handle reschedule queries
    if (isRescheduleQuery(message)) {
        handleRescheduleRequest(message).then(response => {
            addMessage(response, false, 'fallback');
        }).catch(error => {
            console.error('Error handling reschedule:', error);
            addMessage('I had trouble processing your reschedule request. Please try again.', false, 'fallback');
        });
        return 'Processing your reschedule request...';
    }
    
    // Handle appointment status queries (e.g., "I have an appointment today")
    if (isAppointmentStatusQuery(message)) {
        getUserAppointments().then(async userAppointments => {
            const responses = knowledgeBase.appointmentStatus;
            const response = responses[Math.floor(Math.random() * responses.length)];
            const result = typeof response === 'function' ? await response(userAppointments) : response;
            addMessage(result, false, 'fallback');
        }).catch(error => {
            console.error('Error getting appointment status:', error);
            addMessage('I had trouble checking your appointment status. Please try again.', false, 'fallback');
        });
        return 'Checking your appointment...';
    }
    
    // Handle pickup time queries (e.g., "When can I pick up my phone?")
    if (isPickupTimeQuery(message)) {
        getUserAppointments().then(async userAppointments => {
            const responses = knowledgeBase.pickupTime;
            const response = responses[Math.floor(Math.random() * responses.length)];
            const result = typeof response === 'function' ? await response(userAppointments) : response;
            addMessage(result, false, 'fallback');
        }).catch(error => {
            console.error('Error checking pickup time:', error);
            addMessage('I had trouble checking your phone status. Please try again.', false, 'fallback');
        });
        return 'Checking your phone status...';
    }
    
    if (message.match(/address|location|where|directions|map|find|come|visit|store|shop|place/)) {
        setTimeout(() => showMap(), 500);
        return `Yeah, we're at ${storeLocation.address}.\n\nWe're open Monday-Saturday, 9AM-7PM. I'll show you the map - you can get directions from there!`;
    }

    // Default response
    return knowledgeBase.default[Math.floor(Math.random() * knowledgeBase.default.length)];
}

// Update status indicator in UI
function updateAIStatus(usingAI, message = '') {
    aiStatus.usingAI = usingAI;
    aiStatus.lastCheck = new Date();
    
    const statusElement = document.querySelector('.status span');
    if (statusElement) {
        if (usingAI) {
            statusElement.textContent = 'AI Active';
            statusElement.style.color = '#4ade80';
            console.log('✅ AI is working! Using Hugging Face API');
        } else {
            statusElement.textContent = 'Fallback Mode';
            statusElement.style.color = '#fbbf24';
            console.log('⚠️ Using fallback (rule-based) responses');
        }
    }
    
    if (message) {
        console.log(`📝 ${message}`);
    }
}

// Enhanced image analysis for phone repair context
function analyzeImageForRepair(imageDescription) {
    const desc = imageDescription.toLowerCase();
    let repairContext = '';
    
    // Detect screen damage
    if (desc.match(/crack|shatter|broken|fracture|damage|screen|display|glass/)) {
        repairContext += 'Screen damage detected. ';
    }
    
    // Detect water damage
    if (desc.match(/water|wet|moisture|liquid|corrosion|rust/)) {
        repairContext += 'Possible water damage detected. ';
    }
    
    // Detect battery issues
    if (desc.match(/swollen|bulge|battery|puff|expand/)) {
        repairContext += 'Battery issue detected. ';
    }
    
    // Detect charging port
    if (desc.match(/port|charger|charging|usb|lightning|connector/)) {
        repairContext += 'Charging port issue detected. ';
    }
    
    // Detect back glass
    if (desc.match(/back|rear|case|cracked back/)) {
        repairContext += 'Back glass damage detected. ';
    }
    
    return repairContext || 'Phone damage visible. ';
}

// Hugging Face Inference API (Free, no API key needed)
async function getAIResponse(userMessage) {
    // Update conversation history
    conversationHistory.push({ role: 'user', content: userMessage });
    
    // Update context
    updateContext(userMessage);
    
    // Keep only last 10 messages for context
    if (conversationHistory.length > 10) {
        conversationHistory = conversationHistory.slice(-10);
    }

    try {
        console.log('🤖 Attempting to get AI response from Hugging Face...');
        
        // Check if this is a price query - if so, use fallback for accurate pricing
        const phoneModel = extractPhoneModel(userMessage) || conversationContext.lastPhoneModel;
        const serviceType = extractServiceType(userMessage) || conversationContext.lastService;
        const isPriceQuestion = isPriceQuery(userMessage);
        const hasSchedule = hasSchedulingInfo(userMessage) || conversationContext.schedulingIntent;
        
        // Check if user is asking about location
        if (isLocationQuery(userMessage)) {
            const locationResponse = `Yeah, we're located at ${storeLocation.address}.\n\nWe're open Monday-Saturday, 9AM-7PM. You can walk in anytime or schedule an appointment. Want me to show you on the map?`;
            conversationHistory.push({ role: 'assistant', content: locationResponse });
            // Show map after a short delay
            setTimeout(() => showMap(), 500);
            return { text: locationResponse, source: 'fallback' };
        }
        
        // Check if user is asking about appointment history
        if (isAppointmentHistoryQuery(userMessage)) {
            const userAppointments = await getUserAppointments();
            if (userAppointments.length > 0) {
                const appointmentsList = userAppointments
                    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                    .slice(0, 5)
                    .map((apt, index) => `${index + 1}. ${formatAppointmentForDisplay(apt)}`)
                    .join('\n\n');
                
                const historyResponse = `📅 Here are your appointments:\n\n${appointmentsList}\n\n${userAppointments.length > 5 ? `\n(Showing 5 most recent of ${userAppointments.length} total)` : ''}\n\nNeed to reschedule or cancel? Just let me know!`;
                conversationHistory.push({ role: 'assistant', content: historyResponse });
                return { text: historyResponse, source: 'fallback' };
            } else {
                const noAppointmentsResponse = `You don't have any appointments scheduled yet. Would you like to book one? Just tell me what phone you have and what needs fixing!`;
                conversationHistory.push({ role: 'assistant', content: noAppointmentsResponse });
                return { text: noAppointmentsResponse, source: 'fallback' };
            }
        }
        
        // Check if user wants to reschedule
        if (isRescheduleQuery(userMessage)) {
            const rescheduleResponse = await handleRescheduleRequest(userMessage);
            conversationHistory.push({ role: 'assistant', content: rescheduleResponse });
            return { text: rescheduleResponse, source: 'fallback' };
        }
        
        // If we have scheduling intent with phone and service, use fallback for better handling
        if (hasSchedule && phoneModel && serviceType) {
            const price = getPrice(phoneModel, serviceType);
            const serviceName = serviceType === 'screen' ? 'Screen Repair' : 
                                serviceType === 'battery' ? 'Battery Replacement' :
                                serviceType === 'charging' ? 'Charging Port Repair' :
                                serviceType === 'water' ? 'Water Damage Repair' : 'Phone Repair';
            
            const timeMatch = userMessage.match(/(\d+)\s*(am|pm|AM|PM)/i);
            const dayMatch = userMessage.match(/(tomorrow|today|monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i);
            const time = timeMatch ? `${timeMatch[1]} ${timeMatch[2].toUpperCase()}` : 'your preferred time';
            const day = dayMatch ? dayMatch[1] : 'your preferred day';
            
            // Show appointment confirmation modal
            if (typeof scheduleAppointment === 'function') {
                scheduleAppointment(phoneModel, serviceType, price.price, price.time, price.warranty, day, time);
            }
            const scheduleResponse = `Perfect! I can schedule ${serviceName} for your ${phoneModel} ${day} at ${time}.\n\n📋 Details:\n• Service: ${serviceName}\n• Phone: ${phoneModel}\n• Price: ${price.price}\n• Time: ${price.time}\n• Warranty: ${price.warranty}\n\nWe're open Monday-Saturday, 9AM-7PM. Does this time work for you?`;
            conversationHistory.push({ role: 'assistant', content: scheduleResponse });
            return { text: scheduleResponse, source: 'fallback' };
        }
        
        if (isPriceQuestion && phoneModel && serviceType) {
            // Use fallback for accurate pricing
            const priceResponse = getPriceQuote(phoneModel, serviceType);
            conversationHistory.push({ role: 'assistant', content: priceResponse });
            return { text: priceResponse, source: 'fallback' };
        }
        
        // If we have phone model from context but user is just confirming, provide quote
        if (phoneModel && serviceType && !isPriceQuestion && !hasSchedule) {
            const price = getPrice(phoneModel, serviceType);
            const serviceName = serviceType === 'screen' ? 'screen repair' : 
                                serviceType === 'battery' ? 'battery replacement' :
                                serviceType === 'charging' ? 'charging port repair' :
                                serviceType === 'water' ? 'water damage repair' : 'repair';
            const confirmResponse = `Perfect! For your ${phoneModel}, ${serviceName} costs ${price.price} and takes ${price.time} with a ${price.warranty} warranty. Would you like me to schedule an appointment?`;
            conversationHistory.push({ role: 'assistant', content: confirmResponse });
            return { text: confirmResponse, source: 'fallback' };
        }
        
        // Create enhanced context-aware prompt for phone repair business
        const systemContext = `You are a friendly, professional AI assistant for a phone repair shop. Your role is to help customers with phone repairs.

BUSINESS INFORMATION:
- Services: Screen repair, battery replacement, charging port repair, water damage repair, camera fixes, speaker/microphone repair, button replacement, back glass replacement, software repair
- Benefits: Same-day repairs, 90-day warranty, original quality parts, expert technicians, walk-ins welcome
- Common issues: Cracked screens (most common), battery problems (dies quickly, won't charge, swollen), charging issues (won't charge, loose connection), water damage (time-sensitive, urgent)

RESPONSE GUIDELINES:
1. Be friendly, professional, and helpful
2. Always provide specific information when possible
3. When giving prices, always offer to schedule an appointment
4. For urgent issues (water damage), emphasize time-sensitivity
5. Ask clarifying questions if needed (phone model, specific issue)
6. Be empathetic - phone problems are frustrating
7. Keep responses concise but informative
8. Use natural, conversational language

EXAMPLES OF GOOD RESPONSES:
- "For your iPhone 11, screen repair costs $149 and takes 45-60 minutes with a 90-day warranty. Would you like me to schedule an appointment?"
- "Water damage is urgent! Turn off your phone immediately and bring it in ASAP. The sooner we see it, the better chance of saving it. Would you like me to schedule an urgent appointment?"
- "I can help with that! What phone model do you have? (iPhone, Samsung, etc.) and what exactly is happening? (Won't charge, dies quickly, etc.)"`;

        const repairContext = getRepairContext(userMessage);
        const conversationSummary = conversationHistory.slice(-3).map(msg => 
            `${msg.role === 'user' ? 'Customer' : 'Assistant'}: ${msg.content}`
        ).join('\n');
        
        const prompt = `${systemContext}

${repairContext}

Recent conversation:
${conversationSummary}

Customer asks: "${userMessage}"

Assistant responds in a friendly, helpful way:`;

        const startTime = Date.now();
        const response = await fetch(
            `https://api-inference.huggingface.co/models/${AI_CONFIG.model}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'POST',
                body: JSON.stringify({
                    inputs: prompt,
                    parameters: {
                        max_new_tokens: 150,
                        temperature: 0.7,
                        return_full_text: false,
                        do_sample: true,
                        top_p: 0.9,
                        repetition_penalty: 1.2
                    }
                })
            }
        );

        const responseTime = Date.now() - startTime;
        console.log(`⏱️ API response time: ${responseTime}ms`);

        if (!response.ok) {
            // If model is loading, use fallback
            if (response.status === 503) {
                updateAIStatus(false, 'Model is loading, using fallback response');
                const fallbackResponse = await getFallbackResponse(userMessage);
                conversationHistory.push({ role: 'assistant', content: fallbackResponse });
                return { text: fallbackResponse, source: 'fallback' };
            }
            throw new Error(`API request failed: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.error) {
            // If model needs to be loaded, use fallback
            if (data.error.includes('loading') || data.error.includes('model')) {
                updateAIStatus(false, 'Model loading, using fallback');
                const fallbackResponse = await getFallbackResponse(userMessage);
                conversationHistory.push({ role: 'assistant', content: fallbackResponse });
                return { text: fallbackResponse, source: 'fallback' };
            }
            throw new Error(data.error);
        }

        let text = '';
        if (Array.isArray(data) && data[0]?.generated_text) {
            text = data[0].generated_text.trim();
        } else if (data.generated_text) {
            text = data.generated_text.trim();
        } else if (typeof data === 'string') {
            text = data.trim();
        }

        // Clean up the response - remove prompt remnants
        text = text.replace(/Customer asks:.*?Assistant responds in a friendly, helpful way:/g, '').trim();
        text = text.replace(/Assistant responds:.*/g, '').trim();
        text = text.replace(/^["']|["']$/g, '').trim(); // Remove quotes
        text = text.split('\n')[0].trim(); // Take first response
        
        // If response is too short or seems incomplete, enhance it or use fallback
        if (!text || text.length < 15) {
            updateAIStatus(false, 'AI response too short, using fallback');
            const fallbackResponse = await getFallbackResponse(userMessage);
            conversationHistory.push({ role: 'assistant', content: fallbackResponse });
            return { text: fallbackResponse, source: 'fallback' };
        }
        
        // Enhance AI response - add scheduling prompt if price/service mentioned
        const lowerText = text.toLowerCase();
        const hasPrice = lowerText.includes('$') || lowerText.includes('cost') || lowerText.includes('price');
        const hasService = lowerText.includes('repair') || lowerText.includes('fix') || lowerText.includes('replace');
        const noSchedule = !lowerText.includes('schedule') && !lowerText.includes('appointment');
        
        if ((hasPrice || hasService) && noSchedule && !isPriceQuestion) {
            text += ' Would you like me to schedule an appointment?';
        }
        
        // Success! AI is working
        updateAIStatus(true, `AI generated response: "${text.substring(0, 50)}..."`);
        conversationHistory.push({ role: 'assistant', content: text });
        return { text: text, source: 'ai' };
    } catch (error) {
        console.error('❌ AI API error:', error);
        updateAIStatus(false, `Error: ${error.message}`);
        const fallbackResponse = await getFallbackResponse(userMessage);
        conversationHistory.push({ role: 'assistant', content: fallbackResponse });
        return { text: fallbackResponse, source: 'fallback' };
    }
}

// Enhanced helper function to add detailed phone repair context
function getRepairContext(message) {
    const msg = message.toLowerCase();
    let context = "";
    
    if (msg.match(/schedule|appointment|book/)) {
        context += "Customer wants to schedule a repair. Emphasize: same-day service available, flexible scheduling, walk-ins welcome. Ask about phone model and specific issue. ";
    }
    if (msg.match(/price|cost|estimate|how much/)) {
        context += "Customer is asking about pricing. Provide accurate estimates based on phone model and repair type. Always mention: repair time, warranty included, and offer to schedule. ";
    }
    if (msg.match(/screen|crack|display|shatter|broken screen/)) {
        context += "Screen repair inquiry. This is our most common service. Mention: high-quality replacement screens, 30-60 minute repair time, 90-day warranty, prices vary by phone model. ";
    }
    if (msg.match(/battery|dies|charge|drain|won't hold charge|swollen/)) {
        context += "Battery issue. Common problems: phone dies quickly, won't hold charge, shuts off unexpectedly, swollen battery. Replacement takes 30-45 minutes, includes 6-month warranty. ";
    }
    if (msg.match(/charging|charger|port|won't charge|usb|lightning/)) {
        context += "Charging problem. Can be caused by: lint in port, damaged charging port, faulty cable, or software. We diagnose and fix all charging issues. Repair takes 30-60 minutes. ";
    }
    if (msg.match(/water|wet|dropped in|liquid|damage|moisture/)) {
        context += "URGENT: Water damage! This is time-sensitive. Emphasize: turn off phone immediately, don't charge it, remove SIM card, bring in ASAP. Success depends on quick action. ";
    }
    if (msg.match(/camera|photo|picture|blurry/)) {
        context += "Camera issue. We fix: broken cameras, blurry photos, flash problems, camera not working. Repair takes 30-60 minutes. ";
    }
    if (msg.match(/speaker|microphone|audio|sound|muffled/)) {
        context += "Audio problem. We fix: no sound, muffled audio, speaker issues, microphone problems. Repair takes 30-45 minutes. ";
    }
    if (msg.match(/button|power|volume|home button/)) {
        context += "Button issue. We replace: power button, volume buttons, home button. Repair takes 30-45 minutes. ";
    }
    if (msg.match(/service|what do you|offer|what can you/)) {
        context += "Customer asking about services. List: screen repair, battery replacement, charging port repair, water damage, camera fixes, speaker/microphone, button replacement, back glass, software repair. Mention: same-day service, 90-day warranty, expert technicians. ";
    }
    if (msg.match(/contact|phone|email|address|location|hours|open/)) {
        context += "Contact information request. Provide: Phone (555) 123-4567, Email phonerepair@example.com, Hours: Mon-Sat 9AM-7PM, Walk-ins welcome, same-day service available. ";
    }
    if (msg.match(/warranty|guarantee/)) {
        context += "Warranty question. Most repairs include 90-day warranty. Battery replacements have 6-month warranty. All repairs use original quality parts. ";
    }
    if (msg.match(/iphone|samsung|android|pixel|oneplus|xiaomi/)) {
        context += "Specific phone model mentioned. Provide model-specific information, pricing, and repair details. ";
    }
    if (msg.match(/urgent|emergency|asap|quick|fast/)) {
        context += "Urgent request. Emphasize: same-day service available, walk-ins welcome, most repairs take 30-60 minutes. ";
    }
    
    if (!context) {
        context = "General phone repair inquiry. Be helpful, ask about phone model and specific issue, offer solutions. ";
    }
    
    return context;
}


function addMessage(content, isUser, source = null, imageUrl = null) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'ai'}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = isUser ? '👤' : '🤖';
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    
    // Add image if provided
    if (imageUrl) {
        const imageWrapper = document.createElement('div');
        imageWrapper.className = 'message-image-wrapper';
        const img = document.createElement('img');
        img.src = imageUrl;
        img.className = 'message-image';
        img.alt = 'Uploaded image';
        imageWrapper.appendChild(img);
        messageContent.appendChild(imageWrapper);
    }
    
    // Add main message text
    if (content) {
        const textNode = document.createTextNode(content);
        messageContent.appendChild(textNode);
    }
    
    // Add source indicator for AI messages
    if (!isUser && source) {
        const sourceBadge = document.createElement('div');
        sourceBadge.textContent = source === 'ai' ? '✨ Powered by AI' : '📋 Rule-based response';
        messageContent.appendChild(sourceBadge);
    }
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(messageContent);
    
    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    // Log chat message to Firebase (async, don't wait)
    if (typeof logChatMessage === 'function') {
        logChatMessage(content, isUser, source).then(result => {
            if (result) {
                console.log('✅ Message logged to Firebase:', result.id);
            } else {
                console.warn('⚠️ Message not logged to Firebase');
            }
        }).catch(error => {
            console.error('❌ Error logging chat message:', error);
        });
    } else {
        console.warn('⚠️ logChatMessage function not available');
    }
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai';
    typingDiv.id = 'typingIndicator';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';
    
    const typingContent = document.createElement('div');
    typingContent.className = 'message-content';
    typingContent.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
    
    typingDiv.appendChild(avatar);
    typingDiv.appendChild(typingContent);
    
    chatContainer.appendChild(typingDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

// Enhanced image analysis for phone repair context
function analyzeImageForRepair(imageDescription) {
    const desc = imageDescription.toLowerCase();
    let repairContext = '';
    
    // Detect screen damage
    if (desc.match(/crack|shatter|broken|fracture|damage|screen|display|glass/)) {
        repairContext += 'Screen damage detected. ';
    }
    
    // Detect water damage
    if (desc.match(/water|wet|moisture|liquid|corrosion|rust/)) {
        repairContext += 'Possible water damage detected. ';
    }
    
    // Detect battery issues
    if (desc.match(/swollen|bulge|battery|puff|expand/)) {
        repairContext += 'Battery issue detected. ';
    }
    
    // Detect charging port
    if (desc.match(/port|charger|charging|usb|lightning|connector/)) {
        repairContext += 'Charging port issue detected. ';
    }
    
    // Detect back glass
    if (desc.match(/back|rear|case|cracked back/)) {
        repairContext += 'Back glass damage detected. ';
    }
    
    return repairContext || 'Phone damage visible. ';
}

// Convert file to base64 for API calls
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Convert file to image element
function fileToImage(file) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = URL.createObjectURL(file);
    });
}

// Load face-api.js models
let modelsLoaded = false;
async function loadFaceAPIModels() {
    if (modelsLoaded) return true;
    
    try {
        console.log('📦 Loading face-api.js models...');
        await faceapi.nets.tinyFaceDetector.loadFromUri('https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/weights');
        await faceapi.nets.faceLandmark68Net.loadFromUri('https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/weights');
        await faceapi.nets.faceRecognitionNet.loadFromUri('https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/weights');
        modelsLoaded = true;
        console.log('✅ face-api.js models loaded');
    } catch (error) {
        console.warn('⚠️ Could not load face-api.js models, using fallback:', error);
        modelsLoaded = false;
    }
}

// Analyze image using free APIs (Hugging Face - no API key needed)
async function analyzeImage(imageFile) {
    console.log('🔍 Analyzing image using free APIs...');
    
    try {
        // Convert to base64 for API
        const base64Image = await fileToBase64(imageFile);
        const base64Data = base64Image.split(',')[1]; // Remove data URL prefix
        
        // Use multiple free APIs for comprehensive analysis
        const [objectDetection, imageClassification, imageDescription] = await Promise.allSettled([
            detectObjectsInImage(base64Data),
            classifyImageDamage(base64Data),
            describeImageContent(base64Data)
        ]);
        
        // Combine results from all APIs
        const analysis = combineAnalysisResults(
            objectDetection.status === 'fulfilled' ? objectDetection.value : null,
            imageClassification.status === 'fulfilled' ? imageClassification.value : null,
            imageDescription.status === 'fulfilled' ? imageDescription.value : null
        );
        
        return analysis;
    } catch (error) {
        console.error('Image analysis error:', error);
        // Fallback to local analysis
        const img = await fileToImage(imageFile);
        const damageAnalysis = await detectPhoneDamage(img);
        URL.revokeObjectURL(img.src);
        return damageAnalysis;
    }
}

// Detect objects in image using Hugging Face (free, no API key)
async function detectObjectsInImage(base64Data) {
    try {
        const response = await fetch(
            'https://api-inference.huggingface.co/models/facebook/detr-resnet-50',
            {
                headers: { 'Content-Type': 'application/json' },
                method: 'POST',
                body: JSON.stringify({ inputs: base64Data })
            }
        );
        
        if (response.ok) {
            const data = await response.json();
            return { type: 'objects', data: data };
        }
    } catch (error) {
        console.log('Object detection API unavailable, using fallback');
    }
    return null;
}

// Classify image for damage using Hugging Face (free, no API key)
async function classifyImageDamage(base64Data) {
    try {
        // Try image classification model
        const response = await fetch(
            'https://api-inference.huggingface.co/models/google/vit-base-patch16-224',
            {
                headers: { 'Content-Type': 'application/json' },
                method: 'POST',
                body: JSON.stringify({ inputs: base64Data })
            }
        );
        
        if (response.ok) {
            const data = await response.json();
            return { type: 'classification', data: data };
        }
    } catch (error) {
        console.log('Image classification API unavailable');
    }
    return null;
}

// Describe image content using Hugging Face (free, no API key)
async function describeImageContent(base64Data) {
    try {
        const response = await fetch(
            'https://api-inference.huggingface.co/models/Salesforce/blip-image-captioning-base',
            {
                headers: { 'Content-Type': 'application/json' },
                method: 'POST',
                body: JSON.stringify({ inputs: base64Data })
            }
        );
        
        if (response.ok) {
            const data = await response.json();
            let description = '';
            if (Array.isArray(data) && data[0]?.generated_text) {
                description = data[0].generated_text;
            } else if (data.generated_text) {
                description = data.generated_text;
            }
            return { type: 'description', data: description };
        }
    } catch (error) {
        console.log('Image description API unavailable');
    }
    return null;
}

// Combine results from multiple APIs
function combineAnalysisResults(objectDetection, imageClassification, imageDescription) {
    let detectedIssues = [];
    let phoneDetected = false;
    let phoneModel = null;
    let damageTypes = [];
    let confidence = 0;
    
    // Analyze object detection results
    if (objectDetection && objectDetection.data) {
        const objects = Array.isArray(objectDetection.data) ? objectDetection.data : [objectDetection.data];
        objects.forEach(obj => {
            if (obj.label) {
                const label = obj.label.toLowerCase();
                const score = obj.score || obj.confidence || 0;
                
                // Detect phones with higher confidence
                if ((label.includes('phone') || label.includes('mobile') || label.includes('cell') || 
                    label.includes('iphone') || label.includes('samsung') || label.includes('smartphone') ||
                    label.includes('device') || label.includes('electronics')) && score > 0.3) {
                    phoneDetected = true;
                    confidence = Math.max(confidence, score);
                    
                    // Try to identify specific model
                    if (label.includes('iphone')) {
                        // Try to extract iPhone model number
                        const iphoneMatch = label.match(/iphone[\s]?(\d+)/i);
                        if (iphoneMatch) {
                            phoneModel = `iPhone ${iphoneMatch[1]}`;
                        } else {
                            phoneModel = 'iPhone';
                        }
                    } else if (label.includes('samsung') || label.includes('galaxy')) {
                        const samsungMatch = label.match(/(galaxy|samsung)[\s]?([s]?\d+)/i);
                        if (samsungMatch) {
                            phoneModel = `Samsung Galaxy ${samsungMatch[2] || ''}`.trim();
                        } else {
                            phoneModel = 'Samsung Galaxy';
                        }
                    } else if (label.includes('pixel')) {
                        const pixelMatch = label.match(/pixel[\s]?(\d+)/i);
                        if (pixelMatch) {
                            phoneModel = `Google Pixel ${pixelMatch[1]}`;
                        } else {
                            phoneModel = 'Google Pixel';
                        }
                    } else if (label.includes('oneplus')) {
                        phoneModel = 'OnePlus';
                    }
                }
                
                // Detect damage indicators with confidence scores
                if ((label.includes('crack') || label.includes('break') || label.includes('shatter') || 
                     label.includes('fracture') || label.includes('damage')) && score > 0.4) {
                    if (!damageTypes.includes('screen')) damageTypes.push('screen');
                }
                if ((label.includes('water') || label.includes('wet') || label.includes('liquid') ||
                     label.includes('moisture')) && score > 0.3) {
                    if (!damageTypes.includes('water')) damageTypes.push('water');
                }
            }
        });
    }
    
    // Analyze image description
    if (imageDescription && imageDescription.data) {
        const desc = imageDescription.data.toLowerCase();
        // Detect phone
        if (desc.includes('phone') || desc.includes('mobile') || desc.includes('smartphone') || 
            desc.includes('iphone') || desc.includes('samsung') || desc.includes('device') ||
            desc.includes('cell phone') || desc.includes('handset')) {
            phoneDetected = true;
            confidence = Math.max(confidence, 0.7);
        }
        
        // Try to extract phone model from description
        const iphoneMatch = desc.match(/(iphone[\s]?[\d\w]+|iphone[\s]?(pro|max|plus|mini))/i);
        if (iphoneMatch && !phoneModel) {
            phoneModel = iphoneMatch[0].replace(/\s+/g, ' ').trim();
        }
        
        const samsungMatch = desc.match(/(samsung|galaxy)[\s]?([s]?[\d]+|note|fold)/i);
        if (samsungMatch && !phoneModel) {
            phoneModel = samsungMatch[0].replace(/\s+/g, ' ').trim();
        }
        
        const pixelMatch = desc.match(/(pixel|google pixel)[\s]?[\d]+/i);
        if (pixelMatch && !phoneModel) {
            phoneModel = pixelMatch[0].replace(/\s+/g, ' ').trim();
        }
        
        // Detect damage with pattern matching
        if (desc.match(/crack|cracked|shatter|shattered|broken|fracture|damage|screen|display|glass|broken screen/)) {
            if (!damageTypes.includes('screen')) damageTypes.push('screen');
        }
        if (desc.match(/water|wet|moisture|liquid|corrosion|rust|water damage|dropped in/)) {
            if (!damageTypes.includes('water')) damageTypes.push('water');
        }
        if (desc.match(/battery|swollen|bulge|puff|battery problem|dies quickly/)) {
            if (!damageTypes.includes('battery')) damageTypes.push('battery');
        }
        if (desc.match(/charging|port|charger|usb|lightning|won't charge|charging problem/)) {
            if (!damageTypes.includes('charging')) damageTypes.push('charging');
        }
        if (desc.match(/camera|blurry|broken camera/)) {
            if (!damageTypes.includes('camera')) damageTypes.push('camera');
        }
        if (desc.match(/back glass|back cover|rear|back crack/)) {
            if (!damageTypes.includes('back')) damageTypes.push('back');
        }
    }
    
    // Also use local image analysis as backup
    if (damageTypes.length === 0) {
        // Fallback to local analysis for additional detection
        // This will be called separately if APIs don't detect anything
    }
    
    // Build comprehensive response
    let response = '';
    
    if (phoneDetected) {
        response = "✅ **Phone Detected!**\n\n";
        if (phoneModel) {
            response += `I can identify this as a **${phoneModel}**. `;
            // Try to get price if we have model and damage type
            if (damageTypes.length > 0) {
                const serviceType = damageTypes[0]; // Use first detected damage type
                const price = getPrice(phoneModel, serviceType);
                if (price && price.price !== "Contact for quote") {
                    response += `\n\n💰 **Estimated Repair Cost:** ${price.price}\n`;
                    response += `⏱️ **Repair Time:** ${price.time}\n`;
                    response += `🛡️ **Warranty:** ${price.warranty}\n\n`;
                }
            }
        } else {
            response += "I can see a phone in your image. ";
        }
    } else {
        response = "I'm analyzing your image...\n\n";
    }
    
    if (damageTypes.length > 0) {
        response += "🔍 **Issues Detected:**\n\n";
        
        if (damageTypes.includes('screen')) {
            response += "📱 **Screen Damage**\n";
            response += "   • Cracked or shattered screen detected\n";
            response += "   • This will need a screen replacement\n\n";
        }
        
        if (damageTypes.includes('water')) {
            response += "💧 **Water Damage**\n";
            response += "   • ⚠️ URGENT: Water damage detected!\n";
            response += "   • Bring it in ASAP for best chance of recovery\n\n";
        }
        
        if (damageTypes.includes('battery')) {
            response += "🔋 **Battery Issue**\n";
            response += "   • Battery problem detected\n";
            response += "   • May need battery replacement\n\n";
        }
        
        if (damageTypes.includes('charging')) {
            response += "🔌 **Charging Port Issue**\n";
            response += "   • Charging port problem detected\n";
            response += "   • May need port cleaning or replacement\n\n";
        }
        
        if (damageTypes.includes('camera')) {
            response += "📷 **Camera Issue**\n";
            response += "   • Camera problem detected\n";
            response += "   • May need camera repair or replacement\n\n";
        }
        
        if (damageTypes.includes('back')) {
            response += "🪟 **Back Glass Damage**\n";
            response += "   • Back glass damage detected\n";
            response += "   • May need back glass replacement\n\n";
        }
        
        // If we have phone model, we might already have price
        if (!phoneModel || damageTypes.length === 0) {
            response += "\nTo give you the exact repair price, I need:\n";
            if (!phoneModel) {
                response += "• What phone model is it? (iPhone 11, Samsung Galaxy S21, etc.)\n";
            }
            if (damageTypes.length === 0) {
                response += "• What specific issue are you experiencing?\n";
            }
            response += "\n";
        }
        
        // Provide repair recommendations
        if (damageTypes.includes('screen')) {
            response += "Based on the screen damage, this will need a screen replacement. ";
        }
        if (damageTypes.includes('water')) {
            response += "⚠️ This is urgent! Water damage needs immediate attention. ";
        }
        response += "Once you tell me the exact model, I can give you the price and we can schedule your repair!";
    } else {
        // No specific damage detected
        response += "I can see your phone in the image. To provide accurate repair estimates, could you tell me:\n\n";
        response += "• What phone model is it? (iPhone, Samsung, etc.)\n";
        response += "• What specific issue are you experiencing? (cracked screen, water damage, battery problem, charging port issue, etc.)\n\n";
        response += "Once I know these details, I can give you the exact price and schedule your repair!";
    }
    
    return response;
}

// Detect phone damage using image analysis
async function detectPhoneDamage(img) {
    return new Promise((resolve) => {
        // Create canvas to analyze image
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        
        // Get image data for analysis
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        // Analyze image for damage patterns
        const analysis = analyzeImageForDamage(data, canvas.width, canvas.height);
        
        resolve(analysis);
    });
}

// Analyze image data for phone damage indicators
function analyzeImageForDamage(imageData, width, height) {
    let detectedIssues = [];
    let phoneDetected = false;
    
    // Sample pixels to analyze (for performance)
    const sampleRate = 10; // Sample every 10th pixel
    let totalSamples = 0;
    let darkPixels = 0;
    let brightPixels = 0;
    let edgePixels = 0;
    let redPixels = 0;
    let irregularPatterns = 0;
    
    // Analyze image characteristics
    for (let i = 0; i < imageData.length; i += sampleRate * 4) {
        const r = imageData[i];
        const g = imageData[i + 1];
        const b = imageData[i + 2];
        const a = imageData[i + 3];
        
        if (a > 128) { // Only analyze visible pixels
            totalSamples++;
            
            // Detect dark areas (possible cracks or damage)
            const brightness = (r + g + b) / 3;
            if (brightness < 50) darkPixels++;
            if (brightness > 200) brightPixels++;
            
            // Detect red/orange areas (possible corrosion/water damage indicators)
            if (r > g + 30 && r > b + 30) redPixels++;
            
            // Detect edges (cracks often create edges)
            if (i > 0 && i < imageData.length - 4) {
                const nextR = imageData[i + (sampleRate * 4)];
                const nextG = imageData[i + (sampleRate * 4) + 1];
                const nextB = imageData[i + (sampleRate * 4) + 2];
                const nextBrightness = (nextR + nextG + nextB) / 3;
                if (Math.abs(brightness - nextBrightness) > 50) {
                    edgePixels++;
                }
            }
        }
    }
    
    const darkRatio = darkPixels / totalSamples;
    const edgeRatio = edgePixels / totalSamples;
    const redRatio = redPixels / totalSamples;
    
    // Phone detection - if image has reasonable structure, assume it's a phone
    if (totalSamples > 100) {
        phoneDetected = true;
    }
    
    // Detect screen cracks (dark lines/edges)
    if (edgeRatio > 0.15 && darkRatio > 0.1) {
        detectedIssues.push({
            type: 'screen',
            severity: edgeRatio > 0.25 ? 'severe' : 'moderate',
            confidence: Math.min(edgeRatio * 3, 0.9)
        });
    }
    
    // Detect water damage (red/orange corrosion patterns)
    if (redRatio > 0.08) {
        detectedIssues.push({
            type: 'water',
            severity: redRatio > 0.15 ? 'severe' : 'moderate',
            confidence: Math.min(redRatio * 4, 0.85)
        });
    }
    
    // Detect general damage (high edge density)
    if (edgeRatio > 0.2 && detectedIssues.length === 0) {
        detectedIssues.push({
            type: 'general',
            severity: 'moderate',
            confidence: 0.6
        });
    }
    
    // Build response based on analysis
    let response = '';
    
    if (phoneDetected) {
        response = "I can see a phone in your image! ";
    } else {
        response = "I'm analyzing your image. ";
    }
    
    if (detectedIssues.length > 0) {
        response += "I've detected the following issues:\n\n";
        
        detectedIssues.forEach((issue, index) => {
            if (issue.type === 'screen') {
                response += `📱 **Screen Damage Detected**\n`;
                response += `   • Severity: ${issue.severity === 'severe' ? 'Severe cracks' : 'Moderate cracks'}\n`;
                response += `   • This looks like screen damage - cracked or shattered display\n\n`;
            } else if (issue.type === 'water') {
                response += `💧 **Possible Water Damage Detected**\n`;
                response += `   • Severity: ${issue.severity === 'severe' ? 'Severe' : 'Moderate'}\n`;
                response += `   • I can see signs that might indicate water damage or corrosion\n\n`;
            } else if (issue.type === 'general') {
                response += `⚠️ **Damage Detected**\n`;
                response += `   • I can see visible damage on your phone\n\n`;
            }
        });
        
        response += "To give you the exact repair estimate, I need:\n";
        response += "• What phone model is it? (iPhone 11, Samsung Galaxy S21, etc.)\n\n";
        
        // Suggest repair based on detected issues
        const screenIssue = detectedIssues.find(i => i.type === 'screen');
        const waterIssue = detectedIssues.find(i => i.type === 'water');
        
        if (screenIssue) {
            response += "Based on the screen damage I see, this will likely need a screen replacement. ";
        }
        if (waterIssue) {
            response += "⚠️ If this is water damage, it's urgent! Bring it in ASAP for the best chance of saving it. ";
        }
        
        response += "Once you tell me the phone model, I can give you the exact price and we can schedule your repair!";
    } else {
        // No specific damage detected, but phone is visible
        response += "I can see your phone in the image. To give you the best repair estimate, could you tell me:\n\n";
        response += "• What phone model is it? (iPhone, Samsung, etc.)\n";
        response += "• What specific damage or issue are you experiencing? (cracked screen, water damage, battery problem, charging port issue, etc.)\n\n";
        response += "Once I know these details, I can give you the exact price and schedule your repair!";
    }
    
    return response;
}

// Fallback image analysis - uses knowledge base
async function analyzeImageFallback(imageFile) {
    // Provide helpful response based on knowledge base
    const responses = [
        "I can see you've uploaded a photo of your phone! To give you the best repair estimate, I'll need a few details:\n\n• What phone model is it? (iPhone, Samsung, etc.)\n• What specific damage do you see? (cracked screen, water damage, battery issue, charging port problem, etc.)\n\nOnce I know these details, I can give you the exact price and schedule your repair!",
        "Thanks for sharing the photo! I can help you get your phone fixed. To provide accurate pricing and service details, could you tell me:\n\n• Your phone model (iPhone 11, Samsung Galaxy S21, etc.)\n• The type of damage (screen crack, battery problem, water damage, etc.)\n\nWith that info, I'll get you the exact repair cost and we can schedule an appointment!",
        "I see your phone photo! To help you out, I need to know:\n\n• What phone model you have\n• What's wrong with it (screen, battery, charging, water damage, etc.)\n\nOnce you tell me that, I can give you the repair price and we can book your appointment right away!"
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

// Handle image upload
async function handleImageUpload(imageFile) {
    // Validate file type
    if (!imageFile.type.startsWith('image/')) {
        addMessage('Please upload an image file (JPG, PNG, etc.)', false, 'fallback');
        return;
    }
    
    // Validate file size (max 5MB)
    if (imageFile.size > 5 * 1024 * 1024) {
        addMessage('Image is too large. Please upload an image smaller than 5MB.', false, 'fallback');
        return;
    }
    
    // Show image in chat
    const imageUrl = URL.createObjectURL(imageFile);
    addMessage('📷 Analyzing your photo...', true, null, imageUrl);
    
    showTypingIndicator();
    userInput.disabled = true;
    sendButton.disabled = true;
    
    try {
        // Analyze the image for phone damage
        const imageDescription = await analyzeImage(imageFile);
        
        // Use fallback response system for image analysis
        removeTypingIndicator();
        
        // Add analysis response
        addMessage(imageDescription, false, 'fallback');
        
        // If damage was detected, update context for follow-up questions
        if (imageDescription.includes('Screen Damage') || imageDescription.includes('screen damage') || imageDescription.includes('Screen')) {
            conversationContext.lastService = 'screen';
        } else if (imageDescription.includes('Water Damage') || imageDescription.includes('water damage') || imageDescription.includes('Water')) {
            conversationContext.lastService = 'water';
        } else if (imageDescription.includes('Battery') || imageDescription.includes('battery')) {
            conversationContext.lastService = 'battery';
        } else if (imageDescription.includes('Charging') || imageDescription.includes('charging')) {
            conversationContext.lastService = 'charging';
        }
        
        // Try to extract phone model from analysis
        const modelMatch = imageDescription.match(/(iPhone|Samsung|Pixel|OnePlus|Google Pixel)[\s\d\w]*/i);
        if (modelMatch) {
            conversationContext.lastPhoneModel = modelMatch[0];
        }
        
        // Clean up object URL after a delay
        setTimeout(() => URL.revokeObjectURL(imageUrl), 5000);
    } catch (error) {
        removeTypingIndicator();
        addMessage('I can see your photo! Could you describe what\'s wrong with your phone? (e.g., cracked screen, water damage, battery issue)', false, 'fallback');
        console.error('Image handling error:', error);
    } finally {
        userInput.disabled = false;
        sendButton.disabled = false;
        imageInput.value = ''; // Clear file input
    }
}

async function sendMessage() {
    const message = userInput.value.trim();
    const imageFile = imageInput.files[0];
    
    // Handle image upload
    if (imageFile) {
        await handleImageUpload(imageFile);
        return;
    }
    
    // Handle text message
    if (!message) return;

    // Add user message
    addMessage(message, true);
    userInput.value = '';

    // Disable input while processing
    userInput.disabled = true;
    sendButton.disabled = true;

    // Show typing indicator
    showTypingIndicator();

    try {
        // Get AI response
        const result = await getAIResponse(message);
        removeTypingIndicator();
        addMessage(result.text, false, result.source);
    } catch (error) {
        console.error('Error getting AI response:', error);
        removeTypingIndicator();
        addMessage("I'm sorry, I encountered an error. Let me try again with a simpler response.", false, 'fallback');
        // Fallback to rule-based
        const fallbackResponse = await getFallbackResponse(message);
        addMessage(fallbackResponse, false, 'fallback');
    } finally {
        // Re-enable input
        userInput.disabled = false;
        sendButton.disabled = false;
        userInput.focus();
    }
}

// Event listeners
sendButton.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Handle image upload
if (imageInput) {
    imageInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
            handleImageUpload(e.target.files[0]);
        }
    });
}

// Focus input on load
userInput.focus();

// Load face-api.js models on page load
if (typeof faceapi !== 'undefined') {
    loadFaceAPIModels().catch(err => {
        console.warn('Face API models will load on first image upload');
    });
}

// Test AI connection on page load
async function testAIConnection() {
    console.log('🧪 Testing AI connection...');
    updateAIStatus(false, 'Testing connection...');
    
    try {
        const testResponse = await fetch(
            `https://api-inference.huggingface.co/models/${AI_CONFIG.model}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    inputs: 'test',
                    parameters: { max_new_tokens: 5 }
                })
            }
        );
        
        if (testResponse.ok || testResponse.status === 503) {
            console.log('✅ AI API is reachable!');
            updateAIStatus(true, 'AI API is ready (may need model loading on first use)');
        } else {
            console.log('⚠️ AI API returned status:', testResponse.status);
            updateAIStatus(false, 'AI API may be unavailable');
        }
    } catch (error) {
        console.log('❌ Cannot reach AI API:', error.message);
        updateAIStatus(false, 'AI API unreachable - using fallback mode');
    }
}

// Run test on page load
testAIConnection();

// Authentication Functions
function showSignInModal() {
    if (signInModal) {
        signInModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    // Hide welcome screen when showing modal
    if (welcomeScreen) {
        welcomeScreen.classList.add('hidden');
    }
}

function hideSignInModal() {
    if (signInModal) {
        signInModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        if (signInForm) {
            signInForm.reset();
            const errorDiv = document.getElementById('signInError');
            if (errorDiv) errorDiv.style.display = 'none';
        }
    }
}

function showSignUpModal() {
    if (signUpModal) {
        signUpModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    // Hide welcome screen when showing modal
    if (welcomeScreen) {
        welcomeScreen.classList.add('hidden');
    }
}

function hideSignUpModal() {
    if (signUpModal) {
        signUpModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        if (signUpForm) {
            signUpForm.reset();
            const errorDiv = document.getElementById('signUpError');
            if (errorDiv) errorDiv.style.display = 'none';
        }
    }
}

// Handle sign in
if (signInForm) {
    signInForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('signInEmail').value;
        const password = document.getElementById('signInPassword').value;
        const errorDiv = document.getElementById('signInError');
        
        if (errorDiv) {
            errorDiv.style.display = 'none';
            errorDiv.textContent = '';
        }
        
        const result = await signIn(email, password);
        
        if (result.success) {
            hideSignInModal();
            // Show main content and hide welcome screen
            if (welcomeScreen) welcomeScreen.classList.add('hidden');
            if (mainContent) mainContent.style.display = 'flex';
            // Switch to chat section
            switchSection('chat');
            await loadUserProfile();
            updateAuthMenu();
            addMessage('✅ Successfully signed in! Welcome back!', false, 'fallback');
        } else {
            if (errorDiv) {
                errorDiv.textContent = result.error || 'Sign in failed. Please try again.';
                errorDiv.style.display = 'block';
            }
        }
    });
}

// Handle sign up
if (signUpForm) {
    signUpForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('signUpName').value;
        const email = document.getElementById('signUpEmail').value;
        const phone = document.getElementById('signUpPhone').value;
        const password = document.getElementById('signUpPassword').value;
        const passwordConfirm = document.getElementById('signUpPasswordConfirm').value;
        const errorDiv = document.getElementById('signUpError');
        
        if (errorDiv) {
            errorDiv.style.display = 'none';
            errorDiv.textContent = '';
        }
        
        if (password !== passwordConfirm) {
            if (errorDiv) {
                errorDiv.textContent = 'Passwords do not match!';
                errorDiv.style.display = 'block';
            }
            return;
        }
        
        if (password.length < 6) {
            if (errorDiv) {
                errorDiv.textContent = 'Password must be at least 6 characters!';
                errorDiv.style.display = 'block';
            }
            return;
        }
        
        const result = await signUp(email, password, {
            name: name,
            displayName: name,
            phone: phone
        });
        
        if (result.success) {
            hideSignUpModal();
            // Show main content and hide welcome screen
            if (welcomeScreen) welcomeScreen.classList.add('hidden');
            if (mainContent) mainContent.style.display = 'flex';
            // Switch to chat section
            switchSection('chat');
            await loadUserProfile();
            updateAuthMenu();
            addMessage('✅ Account created successfully! Welcome!', false, 'fallback');
        } else {
            if (errorDiv) {
                errorDiv.textContent = result.error || 'Sign up failed. Please try again.';
                errorDiv.style.display = 'block';
            }
        }
    });
}

// Handle sign out
async function handleSignOut() {
    const confirmSignOut = confirm('Are you sure you want to sign out?');
    if (!confirmSignOut) return;
    
    const result = await signOut();
    if (result.success) {
        currentUser = null;
        currentUserProfile = null;
        // Show welcome screen again
        if (welcomeScreen) welcomeScreen.classList.remove('hidden');
        if (mainContent) mainContent.style.display = 'none';
        updateAuthMenu();
        addMessage('👋 You have been signed out successfully.', false, 'fallback');
        const profileContainer = document.getElementById('profileContainer');
        if (profileContainer) {
            profileContainer.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">👤</div>
                    <h3>Please Sign In</h3>
                    <p>Sign in to view and manage your profile.</p>
                    <button class="appointment-action-btn primary" onclick="handleMenuAction('signin')" style="margin-top: 20px;">Sign In</button>
                </div>
            `;
        }
    }
}

// Update auth menu based on user state
function updateAuthMenu() {
    const user = getCurrentUser();
    
    if (user) {
        // User is signed in - show main content, hide welcome screen
        if (welcomeScreen) welcomeScreen.classList.add('hidden');
        if (mainContent) mainContent.style.display = 'flex';
        if (profileMenuItem) profileMenuItem.style.display = 'flex';
        if (signoutMenuItem) signoutMenuItem.style.display = 'flex';
        if (signinMenuItem) signinMenuItem.style.display = 'none';
        if (signupMenuItem) signupMenuItem.style.display = 'none';
    } else {
        // User is not signed in - show welcome screen, hide main content
        if (welcomeScreen) welcomeScreen.classList.remove('hidden');
        if (mainContent) mainContent.style.display = 'none';
        if (profileMenuItem) profileMenuItem.style.display = 'none';
        if (signoutMenuItem) signoutMenuItem.style.display = 'none';
        if (signinMenuItem) signinMenuItem.style.display = 'flex';
        if (signupMenuItem) signupMenuItem.style.display = 'flex';
    }
}

// Continue as guest
function continueAsGuest() {
    if (welcomeScreen) welcomeScreen.classList.add('hidden');
    if (mainContent) mainContent.style.display = 'flex';
    switchSection('chat');
    addMessage('👋 Welcome! You\'re browsing as a guest. Sign up to save your appointments and chat history!', false, 'fallback');
}

// Load user profile
async function loadUserProfile() {
    const container = document.getElementById('profileContainer');
    if (!container) return;
    
    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">👤</div>
                <h3>Please Sign In</h3>
                <p>Sign in to view and manage your profile.</p>
                <button class="appointment-action-btn primary" onclick="handleMenuAction('signin')" style="margin-top: 20px;">Sign In</button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <div class="loading-state">
            <div class="loading-spinner"></div>
            <p>Loading profile...</p>
        </div>
    `;
    
    try {
        const profile = await getUserProfile(user.uid);
        currentUser = user;
        currentUserProfile = profile;
        
        const displayName = profile?.displayName || profile?.name || user.displayName || user.email?.split('@')[0] || 'User';
        const initials = displayName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
        
        const appointments = await getUserAppointments();
        const chats = typeof getAllChatLogs === 'function' ? await getAllChatLogs() : [];
        const userChats = chats.filter(c => c.userId === user.uid || c.sessionId?.includes(user.uid));
        
        container.innerHTML = `
            <div class="profile-card">
                <div class="profile-header">
                    <div class="profile-avatar">${initials}</div>
                    <div class="profile-info">
                        <h3>${displayName}</h3>
                        <p>${user.email || 'No email'}</p>
                    </div>
                </div>
                
                <div class="profile-details">
                    <div class="profile-detail-item">
                        <div class="profile-detail-icon">📧</div>
                        <div class="profile-detail-content">
                            <h4>Email</h4>
                            <p>${user.email || 'Not provided'}</p>
                        </div>
                    </div>
                    <div class="profile-detail-item">
                        <div class="profile-detail-icon">📞</div>
                        <div class="profile-detail-content">
                            <h4>Phone</h4>
                            <p>${profile?.phone || 'Not provided'}</p>
                        </div>
                    </div>
                    <div class="profile-detail-item">
                        <div class="profile-detail-icon">📅</div>
                        <div class="profile-detail-content">
                            <h4>Member Since</h4>
                            <p>${profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Recently'}</p>
                        </div>
                    </div>
                    <div class="profile-detail-item">
                        <div class="profile-detail-icon">🆔</div>
                        <div class="profile-detail-content">
                            <h4>User ID</h4>
                            <p style="font-size: 12px; word-break: break-all;">${user.uid}</p>
                        </div>
                    </div>
                </div>
                
                <div class="profile-stats">
                    <div class="profile-stat-card">
                        <div class="profile-stat-value">${appointments.length}</div>
                        <div class="profile-stat-label">Appointments</div>
                    </div>
                    <div class="profile-stat-card">
                        <div class="profile-stat-value">${userChats.length}</div>
                        <div class="profile-stat-label">Chat Messages</div>
                    </div>
                    <div class="profile-stat-card">
                        <div class="profile-stat-value">${appointments.filter(a => a.status === 'completed').length}</div>
                        <div class="profile-stat-label">Completed</div>
                    </div>
                </div>
                
                <div class="profile-actions">
                    <button class="profile-action-btn primary" onclick="editProfile()">✏️ Edit Profile</button>
                </div>
            </div>
        `;
        
        const editBtn = document.getElementById('editProfileBtn');
        if (editBtn) editBtn.style.display = 'block';
    } catch (error) {
        console.error('Error loading profile:', error);
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">⚠️</div>
                <h3>Error Loading Profile</h3>
                <p>${error.message || 'Please try again later'}</p>
            </div>
        `;
    }
}

// Edit profile
function editProfile() {
    const container = document.getElementById('profileContainer');
    if (!container || !currentUser) return;
    
    const profile = currentUserProfile || {};
    
    container.innerHTML = `
        <div class="profile-card">
            <div class="profile-header">
                <h3>✏️ Edit Profile</h3>
            </div>
            
            <form id="editProfileForm" class="profile-edit-form active">
                <div class="auth-form-group">
                    <label for="editDisplayName">Full Name</label>
                    <input type="text" id="editDisplayName" value="${profile.displayName || profile.name || ''}" placeholder="Your full name">
                </div>
                <div class="auth-form-group">
                    <label for="editPhone">Phone Number</label>
                    <input type="tel" id="editPhone" value="${profile.phone || ''}" placeholder="(555) 123-4567">
                </div>
                <div class="auth-form-group">
                    <label>Email</label>
                    <input type="email" value="${currentUser.email || ''}" disabled style="background: #f3f4f6;">
                    <small style="color: #6b7280; font-size: 12px;">Email cannot be changed</small>
                </div>
                
                <div class="profile-actions">
                    <button type="submit" class="profile-action-btn primary">💾 Save Changes</button>
                    <button type="button" class="profile-action-btn secondary" onclick="loadUserProfile()">❌ Cancel</button>
                </div>
            </form>
        </div>
    `;
    
    const form = document.getElementById('editProfileForm');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const displayName = document.getElementById('editDisplayName').value;
            const phone = document.getElementById('editPhone').value;
            
            const success = await updateUserProfile(currentUser.uid, {
                displayName: displayName,
                name: displayName,
                phone: phone
            });
            
            if (success) {
                await loadUserProfile();
                addMessage('✅ Profile updated successfully!', false, 'fallback');
            } else {
                alert('Error updating profile. Please try again.');
            }
        });
    }
}

// Close modals
if (closeSignInBtn) {
    closeSignInBtn.addEventListener('click', hideSignInModal);
}

if (closeSignUpBtn) {
    closeSignUpBtn.addEventListener('click', hideSignUpModal);
}

if (switchToSignUp) {
    switchToSignUp.addEventListener('click', (e) => {
        e.preventDefault();
        hideSignInModal();
        setTimeout(() => showSignUpModal(), 300);
    });
}

if (switchToSignIn) {
    switchToSignIn.addEventListener('click', (e) => {
        e.preventDefault();
        hideSignUpModal();
        setTimeout(() => showSignInModal(), 300);
    });
}

if (signInModal) {
    signInModal.addEventListener('click', (e) => {
        if (e.target === signInModal) hideSignInModal();
    });
}

if (signUpModal) {
    signUpModal.addEventListener('click', (e) => {
        if (e.target === signUpModal) hideSignUpModal();
    });
}

// Listen to auth state changes
if (typeof onAuthStateChanged === 'function') {
    onAuthStateChanged(async (user) => {
        currentUser = user;
        if (user) {
            await loadUserProfile();
        }
        updateAuthMenu();
    });
}

// Setup AI reminders after page loads
window.addEventListener('load', () => {
    // Initialize auth state first
    setTimeout(async () => {
        // Wait for auth to be ready
        try {
            await waitForFirebaseAuth(3000);
        } catch (e) {
            console.log('Auth not ready, continuing...');
        }
        
        const user = getCurrentUser();
        if (user) {
            // User is signed in - show main content
            if (welcomeScreen) welcomeScreen.classList.add('hidden');
            if (mainContent) mainContent.style.display = 'flex';
            loadUserProfile();
            switchSection('chat');
        } else {
            // User is not signed in - show welcome screen
            if (welcomeScreen) welcomeScreen.classList.remove('hidden');
            if (mainContent) mainContent.style.display = 'none';
        }
        updateAuthMenu();
    }, 1000);
    
    setTimeout(() => {
        setupAIReminders();
    }, 2000); // Wait 2 seconds for Firebase to initialize
});

// Add console helper message
console.log('%c🤖 AI Employee Debug Mode', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('💡 Open this console (F12) to see AI status and debugging information');
console.log('📊 Watch for: ✅ AI working, ⚠️ Using fallback, ❌ Errors');

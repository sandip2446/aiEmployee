# Seed Data Guide

This guide explains how to populate your Firebase database with sample user data for testing.

## What Gets Seeded

The seed script creates:

- **5 Sample Users** with profiles:
  - John Doe (john.doe@example.com)
  - Jane Smith (jane.smith@example.com)
  - Mike Johnson (mike.johnson@example.com)
  - Sarah Williams (sarah.williams@example.com)
  - David Brown (david.brown@example.com)

- **7 Sample Appointments** with various statuses:
  - Confirmed appointments
  - Pending appointments
  - Completed appointments
  - Different service types (screen repair, battery, charging port, water damage)

- **16 Sample Chat Messages** from different users:
  - Multiple conversation sessions
  - User and AI messages
  - Various phone repair inquiries

## How to Run

### Method 1: Browser Console (Recommended)

1. Open your application in a browser
2. Open the browser's Developer Console (F12 or Right-click → Inspect → Inspect)
3. Go to the Console tab
4. Type the following command and press Enter:

```javascript
seedDatabase()
```

5. Wait for the seeding to complete. You'll see progress messages in the console.

### Method 2: Direct Function Call

If you want to call it programmatically, you can add a button or call it from your code:

```javascript
// In your script
await seedDatabase();
```

## Expected Output

When you run `seedDatabase()`, you should see:

```
🌱 Starting to seed database...
👤 Seeding users...
✅ Created user: John Doe (john.doe@example.com)
✅ Created user: Jane Smith (jane.smith@example.com)
✅ Created user: Mike Johnson (mike.johnson@example.com)
✅ Created user: Sarah Williams (sarah.williams@example.com)
✅ Created user: David Brown (david.brown@example.com)
📅 Seeding appointments...
✅ Created appointment: Screen Repair for John Doe
✅ Created appointment: Battery Replacement for Jane Smith
... (more appointments)
💬 Seeding chat messages...
✅ Created 16 chat messages
✅ Database seeding completed!
📊 Summary:
   - 5 users
   - 7 appointments
   - 16 chat messages
```

## Sample Data Details

### Users
- All users have:
  - Unique user IDs (user_001, user_002, etc.)
  - Email addresses
  - Full names
  - Phone numbers
  - Creation dates

### Appointments
- Mix of statuses: pending, confirmed, completed
- Various phone models: iPhone 13 Pro, Samsung Galaxy S21, etc.
- Different services: Screen Repair, Battery Replacement, Charging Port, Water Damage
- Customer information included

### Chat Messages
- Linked to specific users
- Multiple conversation sessions per user
- Realistic repair inquiries and AI responses

## Important Notes

⚠️ **Warning**: Running this script will add data to your Firebase database. If you run it multiple times, it will create duplicate entries (unless you clear the database first).

### To Clear Data Before Seeding

If you want to start fresh, you can clear the database in Firebase Console:
1. Go to Firebase Console
2. Navigate to Realtime Database
3. Delete the `users`, `appointments`, and `chats` nodes
4. Then run the seed script

## Testing with Seeded Data

After seeding, you can:
- View appointments in the "My Appointments" section
- Check chat history in the "Chat History" section
- See user profiles in the business dashboard
- Test filtering and searching with real data

## Troubleshooting

If the script doesn't work:

1. **Check Firebase Connection**: Make sure Firebase is initialized
   - Look for "✅ Firebase initialized and ready" in console

2. **Check Database Rules**: Ensure your Firebase rules allow writes
   - Go to Firebase Console → Realtime Database → Rules
   - Make sure writes are allowed

3. **Check Console Errors**: Look for any error messages in the browser console

4. **Wait for Firebase**: The script waits up to 5 seconds for Firebase to initialize
   - If it times out, refresh the page and try again

## Customizing Seed Data

To customize the seed data, edit `seedData.js`:
- Modify the `sampleUsers` array to add/change users
- Modify the `sampleAppointments` array to add/change appointments
- Modify the `sampleChats` array to add/change chat messages

Then run `seedDatabase()` again.

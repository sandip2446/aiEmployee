# Firebase Realtime Database Setup Guide

## Setting Up Firebase Security Rules

### Option 1: Open Access (Development/Testing)
Use this for development and testing. **NOT recommended for production.**

**Copy this EXACT text into Firebase Console:**

```json
{
  "rules": {
    "chats": {
      ".read": true,
      ".write": true
    },
    "appointments": {
      ".read": true,
      ".write": true
    }
  }
}
```

**IMPORTANT:** Make sure there are NO trailing commas and the JSON is properly formatted. If you still get errors, try this simplified version:

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

### Option 2: Time-Based Access (Your Current Rules - Fixed)
Fixed version of your rules (removed trailing comma):

```json
{
  "rules": {
    ".read": "now < 1770613200000",
    ".write": "now < 1770613200000"
  }
}
```

**Note:** This timestamp (1770613200000) corresponds to **February 9, 2026**.

### Option 3: Recommended Production Rules
For production, use more secure rules:

```json
{
  "rules": {
    "chats": {
      ".read": true,
      ".write": true,
      "$chatId": {
        ".validate": "newData.hasChildren(['id', 'sessionId', 'message', 'isUser', 'timestamp'])"
      }
    },
    "appointments": {
      ".read": true,
      ".write": true,
      "$appointmentId": {
        ".validate": "newData.hasChildren(['id', 'sessionId', 'phoneModel', 'serviceType', 'status', 'createdAt'])"
      }
    }
  }
}
```

## How to Update Rules in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **aichat-fffcd**
3. Click on **Realtime Database** in the left sidebar
4. Click on the **Rules** tab
5. Copy and paste one of the rule sets above
6. Click **Publish** to save the rules

## Current Database Structure

```
/chats
  /{chatId}
    - id
    - sessionId
    - message
    - isUser
    - source
    - timestamp

/appointments
  /{appointmentId}
    - id
    - sessionId
    - phoneModel
    - serviceType
    - serviceName
    - price
    - repairTime
    - warranty
    - day
    - timeSlot
    - status
    - createdAt
    - customerInfo
```

## Important Notes

- **Development:** Use Option 1 for easy testing
- **Time-Limited:** Use Option 2 if you want access until a specific date
- **Production:** Use Option 3 for better security with validation
- Rules are enforced server-side by Firebase
- Changes take effect immediately after publishing

## Testing Rules

After updating rules, test them by:
1. Opening the chat interface
2. Sending a message
3. Checking the business dashboard to see if data appears
4. Check Firebase Console > Realtime Database to verify data is being saved

# Free Map Integration Setup (No API Key Required!)

## ✅ Already Set Up!

Your map is using **Leaflet.js with OpenStreetMap** - completely free, no API key needed!

## Update Store Location

1. **Open `script.js`**
2. **Find the `storeLocation` object** (around line 8-14)
3. **Update with your actual store information:**
   ```javascript
   const storeLocation = {
       address: "Your Actual Address, City, State ZIP",
       lat: 40.7128,  // Your latitude (get from Google Maps)
       lng: -74.0060, // Your longitude (get from Google Maps)
       name: "Your Store Name"
   };
   ```

4. **To get your coordinates:**
   - Go to Google Maps or OpenStreetMap
   - Search for your address
   - Right-click on the location marker
   - Click on the coordinates to copy them
   - Use the first number as `lat` and second as `lng`
   - Or use: https://www.latlong.net/ to find coordinates

5. **Update the address in `knowledgeBase.js`:**
   - Open `knowledgeBase.js`
   - Find the `location` array (around line 300)
   - Replace "123 Main Street, Your City, State 12345" with your actual address

## Features

- ✅ **100% Free** - No API key required
- ✅ **Interactive Map** - Shows your store location with a marker
- ✅ **Get Directions** - Button opens OpenStreetMap directions
- ✅ **Auto-Show** - Map automatically appears when users ask about location
- ✅ **Responsive** - Works on mobile and desktop
- ✅ **No Limits** - Unlimited usage, no billing

## How It Works

- User asks: "Where are you located?" or "What's your address?"
- AI responds with address and automatically shows the map
- User can click "Get Directions" to open OpenStreetMap with directions

## Technology Used

- **Leaflet.js** - Open-source JavaScript library for maps
- **OpenStreetMap** - Free, open-source map tiles
- **No API Key Required** - Works immediately!

## Testing

1. Ask the AI: "Where are you located?" or "What's your address?"
2. The map should automatically appear
3. Click "Get Directions" to test directions link

## Notes

- The map uses OpenStreetMap tiles which are completely free
- No usage limits or billing concerns
- Works offline in some cases (with cached tiles)
- Fully customizable - you can change map styles if needed

# Running a Local Web Server

## Why You Need a Web Server

ES modules (import/export) don't work with the `file://` protocol due to browser security restrictions. You need to serve your files through a web server.

## Quick Solutions

### Option 1: Python (Easiest - Works on Mac, Windows, Linux)

If you have Python installed:

**Python 3:**
```bash
cd /Users/sandipacharya/Downloads/aiEmployee
python3 -m http.server 8000
```

**Python 2:**
```bash
cd /Users/sandipacharya/Downloads/aiEmployee
python -m SimpleHTTPServer 8000
```

Then open: `http://localhost:8000`

### Option 2: Node.js (if you have it)

```bash
cd /Users/sandipacharya/Downloads/aiEmployee
npx http-server -p 8000
```

Then open: `http://localhost:8000`

### Option 3: PHP (if you have it)

```bash
cd /Users/sandipacharya/Downloads/aiEmployee
php -S localhost:8000
```

Then open: `http://localhost:8000`

### Option 4: VS Code Live Server Extension

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html` or `business.html`
3. Select "Open with Live Server"

### Option 5: Use the Legacy Version

The project now includes `firebase-config-legacy.js` which uses traditional script tags instead of ES modules. This should work even with `file://` protocol, but a web server is still recommended.

## Recommended: Use Python

The easiest way is Python's built-in server:

1. Open Terminal
2. Navigate to your project:
   ```bash
   cd /Users/sandipacharya/Downloads/aiEmployee
   ```
3. Start the server:
   ```bash
   python3 -m http.server 8000
   ```
4. Open your browser to:
   - `http://localhost:8000/index.html` (for the chat)
   - `http://localhost:8000/business.html` (for the dashboard)

## Troubleshooting

- **Port already in use?** Use a different port: `python3 -m http.server 8080`
- **Permission denied?** Make sure you're in the correct directory
- **Python not found?** Install Python from python.org

## Why This Happens

Browsers block ES modules from `file://` URLs for security reasons. Using a local web server (even `localhost`) allows modules to load properly.

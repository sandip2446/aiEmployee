# Netlify Deployment Guide

This guide will help you deploy your AI Phone Repair Assistant to Netlify.

## Quick Deploy Steps

### Method 1: Drag & Drop (Easiest)

1. Go to [Netlify](https://app.netlify.com/)
2. Sign up or log in
3. Drag and drop your project folder onto the Netlify dashboard
4. Wait for deployment to complete
5. Your site will be live!

### Method 2: Git Integration (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [Netlify](https://app.netlify.com/)
3. Click "Add new site" → "Import an existing project"
4. Connect your Git repository
5. Configure build settings:
   - **Build command:** (leave empty - no build needed)
   - **Publish directory:** `.` (current directory)
6. Click "Deploy site"

### Method 3: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

## Important Files for Netlify

The following files have been created/updated for Netlify compatibility:

1. **`netlify.toml`** - Netlify configuration file
   - Sets up redirects for SPA routing
   - Configures headers for CORS and security

2. **`_redirects`** - Fallback redirects file
   - Ensures all routes work correctly

3. **Updated HTML files** - Use legacy Firebase loading
   - More reliable on Netlify
   - Avoids ES6 module CORS issues

## Configuration Details

### Build Settings
- **No build command needed** - This is a static site
- **Publish directory:** `.` (root directory)

### Environment Variables
No environment variables needed - Firebase config is in the code.

### Firebase Configuration
The project uses Firebase Realtime Database. Make sure:
- Your Firebase project is set up correctly
- Firebase security rules allow reads/writes
- Database URL is correct in `firebase-config-legacy.js`

## Troubleshooting

### Issue: Firebase not loading
**Solution:** 
- Check browser console for errors
- Verify Firebase config in `firebase-config-legacy.js`
- Ensure Firebase security rules allow access

### Issue: 404 errors on routes
**Solution:**
- The `netlify.toml` and `_redirects` files should handle this
- Make sure both files are in the root directory
- Redeploy if you just added them

### Issue: CORS errors
**Solution:**
- The `netlify.toml` file includes CORS headers
- If issues persist, check Firebase CORS settings

### Issue: Module import errors
**Solution:**
- The project now uses legacy Firebase loading (no ES6 modules)
- This should work reliably on Netlify
- Check browser console for specific errors

## Post-Deployment Checklist

- [ ] Test the main page loads correctly
- [ ] Test Firebase connection (check console)
- [ ] Test user sign up/sign in
- [ ] Test chat functionality
- [ ] Test appointment booking
- [ ] Test business dashboard (if using)
- [ ] Verify all routes work (no 404s)

## Custom Domain (Optional)

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow Netlify's instructions to configure DNS

## Continuous Deployment

If you connected via Git:
- Every push to your main branch will auto-deploy
- You can set up branch previews for pull requests
- Configure build hooks for manual deployments

## Support

- [Netlify Docs](https://docs.netlify.com/)
- [Netlify Community](https://answers.netlify.com/)
- Check browser console for specific errors

## Notes

- The project uses **legacy Firebase loading** for better Netlify compatibility
- All static files are served directly (no build process)
- Firebase configuration is in the code (not environment variables)
- Make sure Firebase security rules allow your domain

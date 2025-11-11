# How to Access Your Website

## Quick Start Guide

### 1. Start Strapi CMS (Backend)

Open a terminal and run:

```bash
cd /Users/admin/dev/churchweb3/strapi
npm run develop
```

Wait for Strapi to start. You should see:
```
✔ Loading Strapi (XXXms)
Welcome back!
To access the server ⚡️, go to:
http://localhost:1337
```

**Strapi Admin Panel:** http://localhost:1337/admin

### 2. Configure API Permissions (One-Time Setup)

**IMPORTANT:** You must do this before the website will work!

1. Go to http://localhost:1337/admin
2. Log in with your admin credentials
3. Navigate to: **Settings** → **Users & Permissions Plugin** → **Roles** → **Public**
4. Enable these permissions:
   - ✅ `site-setting`: `find`
   - ✅ `page`: `find`, `findOne`
   - ✅ `leader`: `find`, `findOne`
   - ✅ `event`: `find`, `findOne`
   - ✅ `ministry`: `find`, `findOne`
   - ✅ `sermon`: `find`, `findOne`
5. Click **Save**

### 3. Verify Content is Published

1. In Strapi admin, go to **Content Manager**
2. Check each content type:
   - **Site Setting**: Should have 1 entry (make sure it's **Published**, not Draft)
   - **Pages**: Should have 12 entries (all should be **Published**)
   - **Leaders**: Should have 2 entries (all should be **Published**)
3. If any are drafts, click on them and click **Publish**

### 4. Start the Frontend Website

Open a **new terminal** (keep Strapi running) and run:

```bash
cd /Users/admin/dev/churchweb3
npm install
npm run dev
```

Wait for Next.js to start. You should see:
```
✓ Ready in X seconds
○ Local: http://localhost:3000
```

### 5. Access Your Website

**Your Church Website:** http://localhost:3000

Open this URL in your browser to see your website!

## Access Links Summary

- **Website (Frontend):** http://localhost:3000
- **Strapi Admin Panel:** http://localhost:1337/admin
- **Strapi API:** http://localhost:1337/api

## Troubleshooting

### Website shows errors or blank pages?

1. **Check Strapi is running** - Make sure you see "Strapi started successfully" in the terminal
2. **Check API permissions** - Follow step 2 above
3. **Check content is published** - Follow step 3 above
4. **Check frontend is running** - Make sure `npm run dev` is running and shows "Ready"

### API returns 404 errors?

This means API permissions aren't configured. Follow step 2 above.

### Can't see content on the website?

1. Make sure all content is **Published** (not Draft) in Strapi
2. Check browser console for errors (F12 → Console tab)
3. Verify Strapi API is accessible: http://localhost:1337/api/site-setting

## Next Steps

Once everything is working:
- Edit content in Strapi admin at http://localhost:1337/admin
- Changes will appear on your website at http://localhost:3000
- All major content can be managed through the CMS!


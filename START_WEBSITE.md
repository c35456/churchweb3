# 🚀 How to Access Your Church Website

## Quick Access

**Your Church Website:** http://localhost:3000

Open this URL in your browser!

## What's Running

1. **Strapi CMS (Backend)** - http://localhost:1337/admin
   - This manages all your content
   - Already started in the background

2. **Your Website (Frontend)** - http://localhost:3000
   - This is what visitors see
   - Starting now...

## ⚠️ Important: Configure API Permissions First!

Before the website will work properly, you need to:

1. Go to **http://localhost:1337/admin**
2. Log in (if prompted)
3. Navigate to: **Settings** → **Users & Permissions Plugin** → **Roles** → **Public**
4. Enable these permissions:
   - ✅ `site-setting`: `find`
   - ✅ `page`: `find`, `findOne`  
   - ✅ `leader`: `find`, `findOne`
   - ✅ `event`: `find`, `findOne`
   - ✅ `ministry`: `find`, `findOne`
   - ✅ `sermon`: `find`, `findOne`
5. Click **Save**

6. Then go to **Content Manager** and make sure all entries are **Published** (not Draft)

## If Website Shows Errors

1. Wait 30 seconds for Next.js to finish building
2. Refresh the page
3. Check that API permissions are configured (see above)
4. Check browser console (F12) for any errors

## To Stop the Servers

```bash
# Stop Strapi
pkill -f "strapi.*develop"

# Stop Next.js
pkill -f "next.*dev"
```

## To Restart Later

```bash
# Terminal 1 - Start Strapi
cd /Users/admin/dev/churchweb3/strapi
npm run develop

# Terminal 2 - Start Website
cd /Users/admin/dev/churchweb3
npm run dev
```

Then visit: **http://localhost:3000**


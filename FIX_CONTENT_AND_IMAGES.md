# 🔧 Fix Content & Images Issues

## Current Status

✅ Images copied to frontend: `public/uploads/`
✅ Images in Strapi: `strapi/public/uploads/`
⚠️  Content may not be published in Strapi
⚠️  API permissions may not be configured

## Step 1: Verify Content in Strapi

Run this command to check:
```bash
cd /Users/admin/dev/churchweb3/strapi
node scripts/verify-and-fix-content.js
```

## Step 2: Publish All Content

1. Go to **http://localhost:1337/admin**
2. Navigate to **Content Manager**
3. For each content type:
   - **Site Setting**: Click on it → Click **Publish** (top right)
   - **Pages**: Click on each page → Click **Publish** (should have 12 pages)
   - **Leaders**: Click on each leader → Click **Publish** (should have 2 leaders)

## Step 3: Configure API Permissions

**CRITICAL:** Without this, the website can't fetch content!

1. Go to **Settings** → **Users & Permissions Plugin** → **Roles** → **Public**
2. Enable these permissions:
   - ✅ `site-setting`: `find`
   - ✅ `page`: `find`, `findOne`
   - ✅ `leader`: `find`, `findOne`
   - ✅ `event`: `find`, `findOne`
   - ✅ `ministry`: `find`, `findOne`
   - ✅ `sermon`: `find`, `findOne`
3. Click **Save**

## Step 4: Verify Images Are Accessible

Images should be accessible at:
- Frontend: `http://localhost:3000/uploads/[filename]`
- Strapi: `http://localhost:1337/uploads/[filename]`

Test with:
```bash
curl http://localhost:3000/uploads/1761870400172-grace-community-church.svg
```

## Step 5: Check Content Import

If content is missing, the bootstrap script should have imported it. Check Strapi logs for:
- `🚀 Starting automatic data import...`
- `✅ Site Settings imported`
- `✅ 12 pages imported`
- `✅ 2 leaders imported`

If you don't see these, content may not have been imported. You can:
1. Check Content Manager to see if entries exist (even if draft)
2. Manually publish them
3. Or re-run the bootstrap by restarting Strapi (it only imports if no data exists)

## Step 6: Test the Website

After completing steps 1-3:
1. Refresh http://localhost:3000
2. Check browser console (F12) for any errors
3. Verify images are loading
4. Verify all pages have content

## Troubleshooting

### Images not showing?
- Check that files exist in `public/uploads/`
- Verify image paths in Strapi content match filenames
- Check browser console for 404 errors on images

### Content not showing?
- Verify API permissions are configured (Step 3)
- Verify content is Published, not Draft (Step 2)
- Check browser console for API errors
- Test API directly: `curl http://localhost:1337/api/site-setting`

### API returns 404?
- Content is not published OR
- API permissions not configured
- Follow Steps 2 and 3 above


# ✅ Complete Migration Checklist

## Current Status

✅ **Images**: Copied to both Strapi and frontend  
✅ **Bootstrap Script**: Created to auto-import content  
✅ **Frontend**: Updated to use Strapi API  
⚠️  **Content**: Needs to be published in Strapi  
⚠️  **API Permissions**: Need to be configured  

## Critical Steps to Complete Migration

### Step 1: Verify Content Import

The bootstrap script should have imported all content. Check Strapi logs for:
- `🚀 Starting automatic data import...`
- `✅ Site Settings imported`
- `✅ 12 pages imported` (including beliefs with Statement of Faith)
- `✅ 2 leaders imported`

**If you don't see these messages**, content wasn't imported. To re-import:
1. Delete the Strapi database: `rm -rf strapi/.tmp/data.db`
2. Restart Strapi: `cd strapi && npm run develop`
3. The bootstrap script will import everything fresh

### Step 2: Publish All Content in Strapi

**CRITICAL:** Content must be **Published**, not Draft!

1. Go to **http://localhost:1337/admin**
2. Navigate to **Content Manager**
3. For each content type:

   **Site Setting:**
   - Click on "Site Setting"
   - Click **Publish** button (top right)
   - Should show "Published" status

   **Pages (12 total):**
   - Click on "Pages" collection
   - You should see: about, beliefs, contact, events, give, groups, how-to-connect, leadership, ministries, privacy, sermons, visit
   - Click on each page → Click **Publish** (top right)
   - **Important:** Make sure "beliefs" page has the Statement of Faith content in the blocks

   **Leaders (2 total):**
   - Click on "Leaders" collection
   - Click on each leader → Click **Publish**

### Step 3: Configure API Permissions

**CRITICAL:** Without this, the website can't fetch content!

1. Go to **Settings** → **Users & Permissions Plugin** → **Roles** → **Public**
2. Enable these permissions (check the boxes):
   - ✅ `site-setting`: `find`
   - ✅ `page`: `find`, `findOne`
   - ✅ `leader`: `find`, `findOne`
   - ✅ `event`: `find`, `findOne`
   - ✅ `ministry`: `find`, `findOne`
   - ✅ `sermon`: `find`, `findOne`
3. Click **Save** (top right)

### Step 4: Verify Statement of Faith Content

The Statement of Faith should be in the "beliefs" page:

1. Go to **Content Manager** → **Pages**
2. Click on the "beliefs" page
3. Scroll to the "blocks" field (JSON field)
4. You should see a block with:
   - `"id": "statement-of-faith"`
   - `"type": "text"`
   - `"content": "<div class=\"statement-of-faith\">...` (very long HTML)

If this block is missing, the import didn't work properly.

### Step 5: Test the Website

After completing Steps 1-3:

1. Refresh **http://localhost:3000**
2. Navigate to **/beliefs** page
3. You should see:
   - "What We Believe" section (from site settings)
   - "Statement of Faith" intro (from site settings)
   - Full Statement of Faith accordion (from beliefs page blocks)

### Step 6: Verify All Images

Images should be accessible at:
- Frontend: `http://localhost:3000/uploads/[filename]`
- Strapi: `http://localhost:1337/uploads/[filename]`

Test with:
```bash
curl http://localhost:3000/uploads/1761870400172-grace-community-church.svg
```

## Troubleshooting

### Statement of Faith Not Showing?

1. Check that beliefs page exists in Strapi Content Manager
2. Check that it has a block with `id: "statement-of-faith"`
3. Check that the page is **Published** (not Draft)
4. Check API permissions are configured
5. Check browser console (F12) for errors

### Content Not Showing on Website?

1. **Check API permissions** - Most common issue!
2. **Check content is Published** - Not Draft!
3. **Check browser console** - Look for 404 errors
4. **Test API directly**: `curl http://localhost:1337/api/pages?filters[slug][$eq]=beliefs`

### Images Not Loading?

1. Verify files exist in `public/uploads/`
2. Check image paths in Strapi content match filenames
3. Check browser console for 404 errors on images

## Quick Verification Commands

```bash
# Check if Strapi API is accessible
curl http://localhost:1337/api/site-setting
curl http://localhost:1337/api/pages
curl http://localhost:1337/api/leaders

# Check if images exist
ls -la /Users/admin/dev/churchweb3/public/uploads/ | head -10
ls -la /Users/admin/dev/churchweb3/strapi/public/uploads/ | head -10
```

## What Should Be Migrated

### Site Settings
- ✅ All settings from `settings.json`
- ✅ Church info, colors, contact, social media
- ✅ Beliefs content (What We Believe, Statement of Faith intro)
- ✅ Sermons links
- ✅ Connect content
- ✅ Visit content

### Pages (12 total)
- ✅ about
- ✅ **beliefs** (with Statement of Faith HTML)
- ✅ contact
- ✅ events
- ✅ give
- ✅ groups
- ✅ how-to-connect
- ✅ leadership
- ✅ ministries
- ✅ privacy
- ✅ sermons
- ✅ visit

### Leaders (2 total)
- ✅ Pastor John Smith
- ✅ Pastor Jim Davis

### Images (22 files)
- ✅ All images from `churchwebsite2/public/uploads/`
- ✅ Copied to both Strapi and frontend

## Next Steps After Migration Complete

Once everything is working:
1. Test all pages on the website
2. Verify all images load correctly
3. Check Statement of Faith displays properly
4. Delete `churchwebsite2` folder: `rm -rf /Users/admin/dev/churchwebsite2`


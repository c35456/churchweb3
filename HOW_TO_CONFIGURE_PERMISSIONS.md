# How to Configure API Permissions in Strapi Admin

## Step-by-Step Visual Guide

### Step 1: Navigate to Permissions
1. Go to **http://localhost:1337/admin**
2. Click **Settings** (gear icon, bottom left)
3. Click **Users & Permissions Plugin** (under Plugins)
4. Click **Roles** (in the left sidebar)
5. Click **Public** (the public role)

### Step 2: Find Content Types in Permissions

On the Public role page, you'll see a **Permissions** section with checkboxes.

**Look for these sections (they may be collapsed/expandable):**

#### Option A: Under "Application" Section
- Expand **Application** (if collapsed)
- You should see:
  - **Site Setting** (or `site-setting`)
  - **Page** (or `page`)
  - **Leader** (or `leader`)
  - **Event** (or `event`)
  - **Ministry** (or `ministry`)
  - **Sermon** (or `sermon`)

#### Option B: Directly Listed
- They might be listed directly without an "Application" parent
- Look for content type names matching the above

### Step 3: Enable Permissions

For each content type, check these boxes:

#### Site Setting (single type):
- ✅ **find** (only this one)

#### Page, Leader, Event, Ministry, Sermon:
- ✅ **find**
- ✅ **findOne**

### Step 4: Save
- Click **Save** button (top right of the page)
- You should see a success message

## Troubleshooting

### If Content Types Don't Appear:

1. **Check Content-Type Builder:**
   - Go to **Content-Type Builder** (left sidebar)
   - Verify all content types exist:
     - Site Setting (single type)
     - Page
     - Leader
     - Event
     - Ministry
     - Sermon

2. **Restart Strapi:**
   - Sometimes content types need a restart to appear in permissions
   - Stop Strapi (Ctrl+C)
   - Start again: `cd strapi && npm run develop`

3. **Check Strapi Logs:**
   - Look for any errors about content types
   - The bootstrap script should show: `✅ API permissions configured`

## What You Should See

After configuring, when you refresh your website:
- ✅ No more 404 errors
- ✅ Content loads from Strapi
- ✅ Statement of Faith appears on beliefs page

## Quick Checklist

- [ ] Navigated to Settings → Users & Permissions → Roles → Public
- [ ] Found content types in Permissions section
- [ ] Checked `find` for Site Setting
- [ ] Checked `find` and `findOne` for Page, Leader, Event, Ministry, Sermon
- [ ] Clicked Save
- [ ] Refreshed website


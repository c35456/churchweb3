# Manual Permissions Setup Guide

## The Problem
Content types exist in Content-Type Builder but don't appear in Permissions UI, and the API returns 404s.

## Solution: Manual Configuration

### Step 1: Verify Content Types Are Saved
1. Go to **Content-Type Builder** (left sidebar)
2. For each content type (Site Setting, Page, Leader, etc.):
   - Click on it
   - Make sure it's saved (no unsaved changes indicator)
   - If there are unsaved changes, click **Save** at the top

### Step 2: Access Permissions
1. Go to **Settings** (gear icon, bottom left)
2. Click **Users & Permissions Plugin**
3. Click **Roles** (left sidebar)
4. Click **Public** role

### Step 3: Find Content Types in Permissions

**In Strapi v5, content types should appear under an "Application" section:**

1. Scroll down in the Permissions area
2. Look for a section called **"Application"** or **"Content Types"**
3. **Expand it** if it's collapsed (click the arrow/chevron)
4. Inside, you should see:
   - Site Setting
   - Page
   - Leader
   - Event
   - Ministry
   - Sermon

### Step 4: If Content Types Still Don't Appear

**Option A: Restart Strapi**
- Stop Strapi (Ctrl+C in terminal)
- Start again: `cd strapi && npm run develop`
- Wait for it to fully start
- Go back to Permissions and check again

**Option B: Check Content-Type Builder Again**
- Make sure each content type is saved
- Try clicking "Save" on each one even if it looks saved
- Then go back to Permissions

**Option C: Use API Directly**
If the UI doesn't work, we can try configuring via API script (see below)

### Step 5: Enable Permissions

Once you see the content types:

**For Site Setting:**
- ✅ Check **find** (only this one)

**For Page, Leader, Event, Ministry, Sermon:**
- ✅ Check **find**
- ✅ Check **findOne**

### Step 6: Save
- Click **Save** button (top right)
- You should see a success message

## Alternative: Use API Script

If the UI still doesn't show content types, we can create a script to configure permissions directly via API. Let me know if you want to try this approach.


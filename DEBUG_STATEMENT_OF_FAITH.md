# Debugging Statement of Faith Display Issue

## Problem
The beliefs page is published but the Statement of Faith is not showing.

## Quick Checks

### 1. Verify Content in Strapi Admin
1. Go to **http://localhost:1337/admin**
2. Navigate to **Content Manager** → **Pages**
3. Click on the **beliefs** page
4. Check the **blocks** field (JSON field)
5. You should see TWO blocks:
   - Block 1: `id: "intro"`, `type: "text"`
   - Block 2: `id: "statement-of-faith"`, `type: "text"` with very long HTML content

### 2. Check API Response
Run this command to see what the API returns:

```bash
curl "http://localhost:1337/api/pages?filters[slug][\$eq]=beliefs" | python3 -m json.tool
```

Look for:
- `blocks` array with 2 items
- One block with `id: "statement-of-faith"`
- That block should have a very long `content` field (thousands of characters)

### 3. Check Browser Console
1. Open **http://localhost:3000/beliefs**
2. Open browser DevTools (F12)
3. Go to **Console** tab
4. Look for errors
5. Go to **Network** tab
6. Find the request to `/api/pages?filters[slug][$eq]=beliefs`
7. Check the response - does it include the `statement-of-faith` block?

### 4. Verify PageBlocks Component
The `PageBlocks` component checks for `block.id === "statement-of-faith"` and renders `StatementOfFaithAccordion`.

Check that:
- The block has `id: "statement-of-faith"` (exact match, case-sensitive)
- The block has `type: "text"`
- The block has `content` with HTML

## Common Issues

### Issue 1: Block ID Mismatch
**Symptom:** Content exists but doesn't render as accordion

**Fix:** Make sure the block ID is exactly `"statement-of-faith"` (lowercase, with hyphens)

### Issue 2: Content Not Imported
**Symptom:** Only intro block shows, no Statement of Faith

**Fix:** 
1. Delete the beliefs page in Strapi
2. Restart Strapi (bootstrap script will re-import)
3. Or manually update the page with the correct blocks

### Issue 3: API Permissions
**Symptom:** API returns empty or 403 error

**Fix:**
1. Go to **Settings** → **Users & Permissions** → **Roles** → **Public**
2. Enable `page` → `find` and `findOne`
3. Save

### Issue 4: Page Not Published
**Symptom:** API returns empty array

**Fix:**
1. Go to **Content Manager** → **Pages** → **beliefs**
2. Click **Publish** button (top right)
3. Should show "Published" status

## Manual Fix Script

If content is missing, run this in Strapi:

```javascript
// In Strapi admin console or bootstrap
const fs = require('fs');
const path = require('path');

const beliefsPath = '/Users/admin/dev/churchwebsite2/content/pages/beliefs.json';
const beliefsData = JSON.parse(fs.readFileSync(beliefsPath, 'utf8'));

// Update beliefs page
await strapi.entityService.update('api::page.page', BELIEFS_PAGE_ID, {
  data: {
    blocks: beliefsData.blocks,
    publishedAt: new Date(),
  },
});
```

## Expected Result

When working correctly, you should see:
1. "What We Believe" section (from site settings)
2. "Statement of Faith" intro (from site settings)
3. **Statement of Faith Accordion** with 13 collapsible sections:
   - 1. The Scriptures
   - 2. The Triune God
   - 3. God's Sovereign Purposes
   - 4. Creation, Providence, and Man
   - 5. Man's Sin and Its Effects
   - 6. The Person of Jesus Christ
   - 7. The Saving Work of Jesus Christ
   - 8. The Person and Work of the Holy Spirit
   - 9. The Gospel and the Application of Salvation by the Holy Spirit
   - 10. The Empowering Ministry of the Spirit
   - 11. Life in Christ
   - 12. The Church of Christ
   - 13. The Last Things


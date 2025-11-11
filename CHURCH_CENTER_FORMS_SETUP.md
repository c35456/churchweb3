# Church Center Forms Integration - Complete ✅

The contact form is now integrated with PlanningCenter/Church Center Forms and is configurable in the CMS!

## What Was Done

1. ✅ **Added `contactFormUrl` field to Site Settings schema**
   - Field is now available in Strapi Admin → Site Settings
   - Can be edited directly in the CMS

2. ✅ **Updated ContactForm component**
   - Now embeds the Church Center form as an iframe
   - Shows a helpful message if URL is not configured
   - Clean, modern modal design

3. ✅ **Updated all components**
   - Footer passes `contactFormUrl` to ContactForm
   - ContactEmailButton accepts and passes `formUrl` prop
   - All pages (Contact, Visit, PageBlocks) now use the form URL from settings

4. ✅ **Bootstrap script updated**
   - Automatically sets default URL: `https://gcchurchpa.churchcenter.com/people/forms/1092103`
   - Ensures URL is set even if site settings already exist

## How to Use

### In Strapi Admin:
1. Go to **Content Manager** → **Site Settings**
2. Find the **Contact Form URL** field
3. Enter your Church Center form URL (already set to: `https://gcchurchpa.churchcenter.com/people/forms/1092103`)
4. Click **Save** and **Publish**

### The Form Will:
- ✅ Open in a modal when users click "Send Us A Message"
- ✅ Embed the Church Center form directly
- ✅ Submit to Planning Center People automatically
- ✅ Sync submissions to your Planning Center database

## Form URL

Your form URL is: **https://gcchurchpa.churchcenter.com/people/forms/1092103**

This is already set as the default in the bootstrap script, so it should work immediately after restarting Strapi!

## Benefits

✅ **No API keys needed** - Uses your existing PlanningCenter account  
✅ **Auto-syncs** - Submissions go directly to Planning Center People  
✅ **CMS configurable** - Change the form URL anytime in Strapi  
✅ **Integrated** - Works seamlessly with your existing PlanningCenter setup  

## Next Steps

1. **Restart Strapi** to apply the schema changes
2. **Verify the URL** in Strapi Admin → Site Settings
3. **Test the form** by clicking "Send Us A Message" on your website

That's it! The contact form is now fully integrated with Church Center Forms! 🎉


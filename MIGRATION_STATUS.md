# Migration Status & Setup Guide

## ✅ Completed Steps

1. **Strapi CMS Setup** - ✅ Complete
   - Strapi v5.30.1 installed and running
   - Content types created: Site Setting, Page, Leader, Event, Ministry, Sermon
   - Bootstrap script created to auto-import data

2. **Data Import** - ✅ Complete
   - Site Settings imported from `churchwebsite2/content/settings.json`
   - 12 Pages imported from `churchwebsite2/content/pages/*.json`
   - 2 Leaders extracted from leadership page
   - Images copied to `strapi/public/uploads/`

3. **Frontend Setup** - ⚠️ In Progress
   - Next.js app structure copied
   - Strapi API integration created (`src/lib/strapi.ts`)
   - Components and pages copied

## ⚠️ Required Actions

### 1. Configure API Permissions in Strapi

**CRITICAL:** The API is currently returning 404 errors because permissions aren't configured.

1. Go to http://localhost:1337/admin
2. Navigate to **Settings** → **Users & Permissions Plugin** → **Roles** → **Public**
3. Enable the following permissions:
   - `site-setting`: ✅ `find`
   - `page`: ✅ `find`, ✅ `findOne`
   - `leader`: ✅ `find`, ✅ `findOne`
   - `event`: ✅ `find`, ✅ `findOne`
   - `ministry`: ✅ `find`, ✅ `findOne`
   - `sermon`: ✅ `find`, ✅ `findOne`

### 2. Verify Content is Published

1. Go to **Content Manager** in Strapi admin
2. Check each content type:
   - **Site Setting**: Should have 1 entry (make sure it's published, not draft)
   - **Pages**: Should have 12 entries (all should be published)
   - **Leaders**: Should have 2 entries (all should be published)

3. If any entries are drafts, click on them and click **Publish**

### 3. Complete Frontend Setup

The frontend needs:
- All page components copied from `churchwebsite2`
- All components copied
- `package.json` and dependencies installed
- `.env.local` file with `NEXT_PUBLIC_STRAPI_URL=http://localhost:1337`

## 📋 Verification Checklist

Run these commands to verify:

```bash
# Check Strapi API (should return data, not 404)
curl http://localhost:1337/api/site-setting
curl http://localhost:1337/api/pages
curl http://localhost:1337/api/leaders

# Check frontend
cd /Users/admin/dev/churchweb3
npm install
npm run dev
```

## 🔗 Website Links

Once everything is configured:
- **Strapi Admin**: http://localhost:1337/admin
- **Frontend**: http://localhost:3000 (after running `npm run dev`)
- **Strapi API**: http://localhost:1337/api

## 📝 Content Migration Summary

### Site Settings
- ✅ Church name, tagline, service time
- ✅ Colors (primary, secondary, accent)
- ✅ Contact info (phone, email, office, location)
- ✅ Social media links
- ✅ Metadata (title, description, keywords)
- ✅ About text
- ✅ Beliefs content
- ✅ Sermons links
- ✅ Connect content
- ✅ Visit content

### Pages (12 total)
- ✅ about
- ✅ beliefs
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
- ✅ Pastor John Smith (Senior Pastor)
- ✅ Pastor Jim Davis (Associate Pastor)

## 🎯 Next Steps

1. **Configure API Permissions** (see above)
2. **Verify all content is published**
3. **Complete frontend setup**:
   ```bash
   cd /Users/admin/dev/churchweb3
   npm install
   npm run dev
   ```
4. **Test the website** at http://localhost:3000
5. **Upload images to Strapi Media Library** (if not already done)
6. **Link images** to content in Strapi admin

## 🗑️ Cleanup

Once everything is verified and working:
```bash
rm -rf /Users/admin/dev/churchwebsite2
```


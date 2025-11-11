# Decap CMS Setup Instructions

Decap CMS (formerly Netlify CMS) is now integrated into your site! This allows you to edit content through a web interface without touching code.

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Access the Admin Interface

Visit: `http://localhost:3000/admin`

## Authentication Setup

Decap CMS requires authentication to save changes. You have two options:

### Option A: Netlify (Recommended - Easiest)

If you deploy to Netlify:

1. **Enable Netlify Identity:**
   - Go to your Netlify site dashboard
   - Navigate to **Identity** → **Enable Identity service**
   - Enable **Git Gateway** (allows Decap CMS to commit to your repo)

2. **Invite Users:**
   - Go to **Identity** → **Invite users**
   - Send invites to content editors

3. **That's it!** The admin interface will work automatically.

### Option B: GitHub OAuth (For Local Development)

For local development without Netlify:

1. Create a GitHub OAuth App:
   - Go to GitHub Settings → Developer settings → OAuth Apps
   - Create new OAuth App
   - Set Authorization callback URL: `http://localhost:3000/admin`

2. Update `public/admin/config.yml`:
   ```yaml
   backend:
     name: github
     repo: your-username/your-repo-name
     branch: main
   ```

3. Add environment variables (create `.env.local`):
   ```
   GITHUB_CLIENT_ID=your_client_id
   GITHUB_CLIENT_SECRET=your_client_secret
   ```

## Content Structure

Your content is now stored in:

- `content/settings/site.json` - Site settings (colors, contact info, etc.)
- `content/homepage/index.json` - Homepage hero content
- `content/pages/*.md` - Individual pages (markdown files)
- `content/leaders/*.md` - Leadership profiles

## Using the CMS

1. **Edit Site Settings:**
   - Go to `/admin`
   - Click "Site Settings"
   - Edit fields and click "Save"

2. **Edit Homepage:**
   - Click "Homepage"
   - Update hero header, text, and upload images

3. **Edit Pages:**
   - Click "Pages"
   - Select a page or create new
   - Edit content using markdown

4. **Add Leaders:**
   - Click "Leaders"
   - Click "New Leader"
   - Fill in name, role, photo, and bio

## Image Uploads

Images are stored in `public/uploads/` and accessible at `/uploads/filename.jpg`

## Troubleshooting

**"Failed to load config" error:**
- Make sure `public/admin/config.yml` exists
- Check file permissions

**Authentication not working:**
- For Netlify: Ensure Identity and Git Gateway are enabled
- For GitHub: Check OAuth app settings and environment variables

**Changes not appearing:**
- Make sure you've committed and pushed changes to Git
- Rebuild your site if using static generation

## Next Steps

1. Set up authentication (choose Option A or B above)
2. Test editing content through the admin interface
3. Deploy to production (Netlify recommended for easiest setup)

For more help, see: https://decapcms.org/docs/



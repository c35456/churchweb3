# 🚀 Decap CMS Setup - Quick Start

## Step 1: Install Dependencies

Run this command in your terminal:

```bash
npm install
```

This will install `gray-matter` which is needed to parse markdown files.

## Step 2: Start Your Dev Server

```bash
npm run dev
```

## Step 3: Access the Admin Interface

Open your browser and go to:
**http://localhost:3000/admin**

## Step 4: Set Up Authentication

You need authentication to save changes. Choose one:

### Option A: Netlify (Easiest - Recommended)

If you're deploying to Netlify:

1. Push your code to GitHub
2. Connect repo to Netlify
3. In Netlify dashboard:
   - Go to **Identity** → Click **Enable Identity service**
   - Go to **Identity** → **Settings and usage** → Enable **Git Gateway**
4. Go to **Identity** → **Invite users** → Send invite to yourself
5. Check your email and accept the invite
6. Visit `/admin` on your site and log in!

### Option B: GitHub OAuth (For Local Development)

1. Create GitHub OAuth App:
   - GitHub → Settings → Developer settings → OAuth Apps → New OAuth App
   - Name: "Church Website CMS"
   - Homepage: `http://localhost:3000`
   - Callback: `http://localhost:3000/admin`
   - Copy Client ID and Secret

2. Create `.env.local` file:
   ```
   GITHUB_CLIENT_ID=your_client_id_here
   GITHUB_CLIENT_SECRET=your_client_secret_here
   ```

3. Update `public/admin/config.yml`:
   ```yaml
   backend:
     name: github
     repo: your-username/your-repo-name
     branch: main
   ```

## What You Can Edit

✅ **Site Settings** - Colors, contact info, footer links  
✅ **Homepage** - Hero images and text  
✅ **Pages** - All page content  
✅ **Leaders** - Leadership profiles  

## File Structure

```
content/
  settings/
    site.json          ← Site settings
  homepage/
    index.json         ← Homepage content
  pages/
    about.md           ← Individual pages
    beliefs.md
    ...
  leaders/             ← Leadership profiles (create via CMS)
```

## Troubleshooting

**"Failed to load config"**
- Make sure `public/admin/config.yml` exists
- Check browser console for errors

**"Authentication failed"**
- For Netlify: Make sure Identity and Git Gateway are enabled
- For GitHub: Check OAuth app settings and `.env.local` file

**Changes not saving**
- Make sure you're authenticated
- Check that Git Gateway is enabled (if using Netlify)
- Verify your repo permissions

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Start dev server: `npm run dev`
3. ✅ Visit `/admin` to access CMS
4. ⏳ Set up authentication (choose Option A or B above)
5. 🎉 Start editing content!

For detailed instructions, see `DECAP_CMS_SETUP.md`



# 🔐 How to Give Decap CMS Access to Netlify

This guide walks you through enabling Netlify Identity and Git Gateway so Decap CMS can authenticate and save changes to your repository.

## Prerequisites

- Your site must be deployed to Netlify
- Your code must be in a Git repository (GitHub, GitLab, or Bitbucket)
- Your Netlify site must be connected to your Git repository

---

## Step-by-Step Instructions

### Step 1: Enable Netlify Identity

1. Go to your [Netlify Dashboard](https://app.netlify.com)
2. Select your site
3. In the left sidebar, click **Identity**
4. Click the **Enable Identity** button
   - This enables user authentication for your site
   - Wait a few seconds for it to activate

### Step 2: Enable Git Gateway

1. Still in the **Identity** section, click **Settings and usage** (or look for a "Services" or "Git Gateway" section)
2. Scroll down to find **Git Gateway**
3. Click **Enable Git Gateway**
   - This allows Decap CMS to commit changes to your repository
   - It creates a service that acts as a bridge between Decap CMS and your Git repo

### Step 3: Invite Yourself (or Other Users)

1. In the **Identity** section, click **Invite users**
2. Enter your email address (or the email of users who should have access)
3. Click **Send invite**
4. Check your email and click the invite link
5. Set a password when prompted

### Step 4: Test the Admin Interface

1. Visit your site's admin page: `https://your-site.netlify.app/admin`
2. Click **Log in with Netlify Identity**
3. Enter your email and password
4. You should now be able to edit content!

---

## Visual Guide

### Where to Find Settings in Netlify Dashboard

```
Netlify Dashboard
├── Your Site
    ├── Identity ← Click here first
    │   ├── Enable Identity (button at top)
    │   ├── Settings and usage
    │   │   └── Git Gateway ← Enable this
    │   └── Invite users ← Add yourself here
```

---

## Troubleshooting

### "Git Gateway" option not showing?

- Make sure **Identity** is enabled first
- Refresh the page
- Make sure your site is connected to a Git repository
- Try disabling and re-enabling Identity

### "Failed to authenticate" error?

- Make sure you've accepted the email invite
- Make sure Git Gateway is enabled
- Try logging out and logging back in
- Clear your browser cache

### Changes not saving?

- Verify Git Gateway is enabled
- Check that your repository connection is working in Netlify
- Make sure you're logged in to the admin interface
- Check the browser console for errors

### Can't find "Settings and usage"?

- Look for a "Services" tab in the Identity section
- Some Netlify interfaces show Git Gateway directly in the Identity overview
- Try clicking "Enable Git Gateway" if you see a button for it

---

## What This Does

- **Netlify Identity**: Provides user authentication (login system)
- **Git Gateway**: Allows Decap CMS to commit changes to your Git repository without needing direct Git credentials

Together, they let you:
- Log in to `/admin` on your site
- Edit content through the Decap CMS interface
- Save changes that automatically commit to your Git repo
- Have changes trigger a new Netlify build

---

## Security Notes

- Only invite users you trust
- Users with access can edit all content through the CMS
- Consider using Netlify's role-based access if you need different permission levels

---

## Need More Help?

- [Netlify Identity Documentation](https://docs.netlify.com/visitor-access/identity/)
- [Git Gateway Documentation](https://docs.netlify.com/visitor-access/git-gateway/)
- [Decap CMS Documentation](https://decapcms.org/docs/)


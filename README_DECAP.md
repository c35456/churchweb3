# ✅ Decap CMS - Ready to Use!

## 🎯 Quick Start (3 Steps)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Dev Server
```bash
npm run dev
```

### 3. Access CMS
Open: **http://localhost:3000/admin**

---

## 📋 What's Been Set Up

✅ **Content Structure**
- `content/settings/site.json` - Site settings
- `content/homepage/index.json` - Homepage content  
- `content/pages/*.md` - All pages (markdown)
- `content/leaders/` - Leadership profiles

✅ **CMS Configuration**
- `public/admin/config.yml` - Decap CMS config
- `public/admin/index.html` - Admin interface

✅ **Code Updated**
- File reading utilities created
- Data fetching functions updated
- All pages now read from content files

---

## 🔐 Authentication Setup (Required)

You need authentication to save changes. **Choose ONE option:**

### 🌟 Option A: Netlify (Easiest)

**Best if:** You're deploying to Netlify

1. Push code to GitHub
2. Connect to Netlify
3. Enable **Identity** service
4. Enable **Git Gateway**
5. Invite yourself as a user
6. Done! Login at `/admin`

### 🔧 Option B: GitHub OAuth

**Best if:** You want to test locally first

1. Create GitHub OAuth App
2. Add credentials to `.env.local`
3. Update `config.yml` backend settings
4. Login at `/admin`

**See `SETUP_DECAP.md` for detailed steps**

---

## ✏️ What You Can Edit

Once authenticated, you can edit:

- **Site Settings** - Colors, contact info, social links, footer
- **Homepage** - Hero header, text, images
- **Pages** - All page content (markdown editor)
- **Leaders** - Add/edit leadership profiles

---

## 📁 Content File Locations

```
content/
├── settings/
│   └── site.json          ← Site configuration
├── homepage/
│   └── index.json         ← Homepage hero
├── pages/
│   ├── about.md
│   ├── beliefs.md
│   ├── visit.md
│   └── ... (all pages)
└── leaders/               ← Created via CMS
    └── (markdown files)
```

---

## 🚨 Important Notes

1. **Images** upload to `public/uploads/` and are accessible at `/uploads/filename.jpg`

2. **Changes are saved to Git** - Make sure you have a git repository initialized

3. **The old `data.ts` file is still there** but not used anymore - you can delete it later

4. **Content is version controlled** - All changes are tracked in Git

---

## 🐛 Troubleshooting

**"Failed to load config"**
- Check `public/admin/config.yml` exists
- Verify file permissions

**"Authentication failed"**  
- Netlify: Ensure Identity + Git Gateway enabled
- GitHub: Check OAuth app settings

**"Changes not appearing"**
- Make sure changes are committed to Git
- Rebuild site if using static generation

---

## 📚 Next Steps

1. ✅ Run `npm install`
2. ✅ Run `npm run dev`  
3. ✅ Visit `/admin`
4. ⏳ Set up authentication (see `SETUP_DECAP.md`)
5. 🎉 Start editing!

---

**Need help?** Check `SETUP_DECAP.md` or `DECAP_CMS_SETUP.md` for detailed instructions.



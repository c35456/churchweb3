# Easy Contact Form Setup with EmailJS

EmailJS is **much easier** than Resend! No backend API route needed - it works entirely from the frontend.

## Why EmailJS is Easier

✅ **No backend code** - Works directly from your React component  
✅ **No API routes** - No need for `/api/contact` route  
✅ **Free tier** - 200 emails/month free  
✅ **5-minute setup** - Just get 3 values from EmailJS dashboard  
✅ **No server restart** - Just add environment variables  

## Quick Setup (5 minutes)

### Step 1: Sign up for EmailJS

1. Go to **https://www.emailjs.com/**
2. Click "Sign Up" (it's free - 200 emails/month)
3. Create an account with your email
4. Verify your email address

### Step 2: Create Email Service

1. In EmailJS dashboard, go to **Email Services**
2. Click **"Add New Service"**
3. Choose **Gmail** (or any email provider you use)
4. Connect your email account
5. Copy the **Service ID** (looks like `service_xxxxx`)

### Step 3: Create Email Template

1. Go to **Email Templates**
2. Click **"Create New Template"**
3. Use this template:

```
Subject: {{subject}} - Message from {{from_name}}

From: {{from_name}} ({{from_email}})
Reply-To: {{reply_to}}

Message:
{{message}}
```

4. Save and copy the **Template ID** (looks like `template_xxxxx`)

### Step 4: Get Public Key

1. Go to **Account** → **General**
2. Copy your **Public Key** (looks like `xxxxxxxxxxxxx`)

### Step 5: Add to `.env.local`

Add these three lines to your `.env.local` file:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxx
```

Replace with your actual values from Steps 2-4.

### Step 6: Restart Your Server

```bash
npm run dev
```

**That's it!** The contact form will now work. No backend changes needed!

## Comparison

| Feature | Resend (Old) | EmailJS (New) |
|---------|-------------|---------------|
| Backend API route | ✅ Required | ❌ Not needed |
| Server-side code | ✅ Required | ❌ Not needed |
| Setup time | ~15 minutes | ~5 minutes |
| Free tier | 100 emails/day | 200 emails/month |
| Complexity | Medium | Easy |

## Current Status

✅ Contact form updated to use EmailJS  
✅ No backend API route needed  
⏳ Just add the 3 environment variables  

Once you add the environment variables, the contact form will work immediately!


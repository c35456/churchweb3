# How to Make the Contact Form Work

The contact form is already built and ready! You just need to configure email sending. Here's exactly what to do:

## Quick Setup (5 minutes)

### Step 1: Sign up for Resend (Free Email Service)

1. Go to **https://resend.com**
2. Click "Sign Up" (it's free - 100 emails/day)
3. Create an account with your email
4. Verify your email address

### Step 2: Get Your API Key

1. After logging in, go to **API Keys** in the left sidebar
2. Click **"Create API Key"**
3. Give it a name like "Church Website"
4. Copy the API key (starts with `re_`)

### Step 3: Add Environment Variables

Open your `.env.local` file and add these lines:

```bash
# Your existing Strapi URL (keep this)
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337

# Add these new lines for the contact form:
# The email address where contact form submissions will be sent
CONTACT_EMAIL=your-church-email@example.com

# Your Resend API key (from Step 2)
RESEND_API_KEY=re_your_api_key_here

# Optional: Custom "from" email (must verify domain in Resend first)
# If you skip this, it will use onboarding@resend.dev
RESEND_FROM_EMAIL=noreply@yourdomain.com
```

**Replace:**
- `your-church-email@example.com` with the actual email where you want to receive messages
- `re_your_api_key_here` with your actual Resend API key

### Step 4: Restart Your Server

After saving `.env.local`, restart your Next.js development server:

```bash
# Stop the server (Ctrl+C) and restart:
npm run dev
```

### Step 5: Test It!

1. Go to your website
2. Click "Send Us A Message" (in footer or contact page)
3. Fill out the form and submit
4. Check your email inbox - you should receive the message!

## How It Works

1. **User fills out form** → Submits via the contact form modal
2. **Form sends to API** → `/api/contact` route processes the request
3. **Resend sends email** → Email is delivered to your `CONTACT_EMAIL`
4. **You receive message** → Check your inbox!

## Troubleshooting

### Form shows error?
- Check that `RESEND_API_KEY` is set correctly in `.env.local`
- Make sure you restarted the server after adding variables
- Check the server console for error messages

### Email not arriving?
- Check your spam folder
- Verify `CONTACT_EMAIL` is correct
- Check Resend dashboard for delivery status
- Make sure your Resend account is verified

### Want to use your own domain?
1. In Resend dashboard, go to **Domains**
2. Add your domain (e.g., `yourchurch.org`)
3. Add the DNS records they provide
4. Wait for verification (usually a few minutes)
5. Set `RESEND_FROM_EMAIL=noreply@yourchurch.org` in `.env.local`

## Current Status

✅ Contact form UI - **Working**
✅ API route - **Ready**
✅ Email integration - **Needs Resend setup**
⏳ Environment variables - **Add to `.env.local`**

Once you add the environment variables and restart, the contact form will be fully functional!


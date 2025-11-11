# Contact Form Setup

The contact form is now functional and sends emails using the Resend API service.

## Environment Variables Required

Add these to your `.env.local` file:

```bash
# Required: The email address where contact form submissions should be sent
CONTACT_EMAIL=your-church-email@example.com

# Required: Your Resend API key (get one at https://resend.com)
RESEND_API_KEY=re_xxxxxxxxxxxxx

# Optional: The "from" email address (must be verified in Resend)
# Defaults to 'onboarding@resend.dev' if not set
RESEND_FROM_EMAIL=noreply@yourdomain.com
```

## Setup Steps

1. **Sign up for Resend** (if you haven't already):
   - Go to https://resend.com
   - Create a free account (100 emails/day free tier)
   - Get your API key from the dashboard

2. **Verify your domain** (optional but recommended):
   - Add your domain in Resend dashboard
   - Configure DNS records as instructed
   - This allows you to send from your own domain (e.g., `noreply@yourchurch.org`)

3. **Set environment variables**:
   - Add the variables above to your `.env.local` file
   - Restart your Next.js development server

4. **Test the form**:
   - Visit `/contact` or click "Send Us A Message" anywhere on the site
   - Fill out and submit the form
   - Check your email inbox for the submission

## Development Mode

If `RESEND_API_KEY` is not set, the form will still work but will:
- Log submissions to the server console
- Return a success message to the user
- Display a note that email service is not configured

This allows you to test the form UI without setting up Resend immediately.

## Email Addresses Removed

All email addresses have been removed from public display on the website. The contact form is now the only way for visitors to reach you via email, which helps reduce spam and keeps your email address private.


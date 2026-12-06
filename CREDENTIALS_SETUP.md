# PlayVerse Gaming Hub - Credentials Setup Guide

## 🎯 Overview

Before deploying PlayVerse to Vercel, you need to collect three credentials:
1. **GitHub Personal Access Token** (for error logging & contact form submissions via Gists)
2. **Google AdSense Client ID** (for monetization)
3. **GitHub Gist IDs** (for storing error logs and contact form submissions)

This guide walks you through obtaining each credential step-by-step.

---

## 1️⃣ GitHub Personal Access Token

### Why You Need It
Your PlayVerse app sends:
- **Error logs** → Stored in a private GitHub Gist
- **Contact form submissions** → Stored in a private GitHub Gist

The GitHub token gives permission to create and update these gists.

### Step 1: Create a GitHub Personal Access Token

1. Go to: **https://github.com/settings/tokens**
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Fill in the form:
   - **Token name**: `PlayVerse App` (or anything you like)
   - **Expiration**: Choose `90 days` or `No expiration` (for production, consider longer)
   - **Scopes**: Check ONLY the `gist` checkbox
     - ☑️ gist
     - ✖️ Leave all others unchecked
4. Click **"Generate token"**
5. **Copy the token immediately** ⚠️ You won't see it again after leaving this page!

Your token looks like: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

**Save this token safely** - you'll add it to Vercel in the next section.

---

## 2️⃣ Create Private GitHub Gists for Error Logging & Contact Submissions

### Create Gist for Error Logs

1. Go to: **https://gist.github.com**
2. Click **"+ Create new Gist"**
3. Fill in:
   - **Gist description**: `PlayVerse Gaming Hub - Error Logs`
   - **Filename**: `playverse-error-logs.md`
   - **Content**: 
     ```
     # PlayVerse Error Logs
     
     Errors from the production deployment will be logged here.
     ```
   - **Secret?** Select `✖️ No` (make it private, not secret)
4. Click **"Create public gist"** (note: despite the button, your selection above determines visibility)
5. The URL will be: `https://gist.github.com/YOUR_USERNAME/GIST_ID_HERE`
6. **Copy the GIST_ID** (the long alphanumeric string at the end)

**Example URL**: `https://gist.github.com/acsanjeevi/a1b2c3d4e5f6g7h8i9j0`  
**GIST_ID**: `a1b2c3d4e5f6g7h8i9j0`

### Create Gist for Contact Submissions

1. Go back to: **https://gist.github.com**
2. Click **"+ Create new Gist"**
3. Fill in:
   - **Gist description**: `PlayVerse Gaming Hub - Contact Submissions`
   - **Filename**: `playverse-contact-submissions.md`
   - **Content**: 
     ```
     # PlayVerse Contact Form Submissions
     
     Contact form submissions from users will be logged here.
     ```
   - **Secret?** Select `✖️ No` (make it private, not secret)
4. Click **"Create public gist"**
5. **Copy this GIST_ID** as well

---

## 3️⃣ Google AdSense Setup

### Why You Need It
Google AdSense allows you to display ads on your gaming site and earn revenue from ad impressions and clicks.

### Step 1: Create a Google AdSense Account (if you don't have one)

1. Go to: **https://adsense.google.com**
2. Click **"Sign in"** with your Google Account
   - If you don't have a Google Account, create one first at **https://accounts.google.com**
3. Follow the sign-up wizard:
   - Provide your website URL (e.g., `playvercegaming.com` or your Vercel URL)
   - Accept Terms of Service
   - Wait for approval email (usually within 24 hours)

### Step 2: Get Your Publisher ID

Once your account is created/approved:

1. Go to: **https://adsense.google.com**
2. Sign in
3. Look for **"Publisher ID"** (also called "Client ID")
   - It looks like: `ca-pub-xxxxxxxxxxxxxxxx`
   - Usually displayed on the dashboard
4. **Copy your Publisher ID**

**Note**: Even if your account is not yet approved for ads, you can still:
- Use the placeholder ID in development
- Get a real ID once approved
- Ads won't show in development mode anyway

### Finding Your Publisher ID in AdSense Dashboard

**After Sign-In:**
- Settings → Account Information
- Look for "Publisher ID" or "Client ID"
- It's a long code starting with `ca-pub-`

---

## 4️⃣ Collect Your Credentials

Create a secure document or notepad with your credentials:

```
=== PlayVerse Deployment Credentials ===
Created on: [TODAY'S DATE]

GITHUB_TOKEN:
ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

NEXT_PUBLIC_ADSENSE_CLIENT_ID:
ca-pub-xxxxxxxxxxxxxxxx

ERROR_LOGS_GIST_ID:
a1b2c3d4e5f6g7h8i9j0

CONTACT_SUBMISSIONS_GIST_ID:
x9y8z7w6v5u4t3s2r1q0

GitHub Username:
acsanjeevi
```

**Security Tips:**
- ✅ Save this in a secure location (password manager recommended)
- ✅ Never share these credentials
- ✅ Never commit them to Git
- ✅ Treat GitHub token like a password
- ✅ GitHub token is only needed during Vercel setup (once added, Vercel stores it)

---

## 5️⃣ Troubleshooting

### "I can't find my Publisher ID in AdSense"
- Wait 24 hours for account verification
- Use placeholder `ca-pub-0000000000000000` for now
- Get real ID after account approval

### "I lost my GitHub token"
- Go to **https://github.com/settings/tokens**
- Delete the old token
- Create a new one and repeat Step 1

### "I need to revoke/regenerate my token"
- Go to **https://github.com/settings/tokens**
- Find your PlayVerse token
- Click **"Delete"** to revoke it
- Create a new one

### "I created my Gists but can't find the Gist ID"
- Go to **https://gist.github.com**
- Click on your gist
- The URL is: `https://gist.github.com/YOUR_USERNAME/GIST_ID`
- Copy everything after the last `/`

---

## ✅ Ready for Deployment?

Once you have:
- ✅ GitHub Personal Access Token (GITHUB_TOKEN)
- ✅ Google AdSense Publisher ID (NEXT_PUBLIC_ADSENSE_CLIENT_ID)
- ✅ Error Logs Gist ID
- ✅ Contact Submissions Gist ID

You're ready to proceed with **VERCEL_DEPLOYMENT_STEPS.md**!

**Next Step:** Follow the [Vercel Deployment Steps](./VERCEL_DEPLOYMENT_STEPS.md) guide to deploy your app to production.

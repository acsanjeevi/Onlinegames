# Google Analytics Setup Guide - VortexGames

**Version:** 1.0  
**Last Updated:** December 11, 2024  
**Status:** Integration Code Ready

## Overview

Google Analytics 4 (GA4) has been integrated into VortexGames. This guide explains how to set up your Google Analytics account and configure tracking.

## Table of Contents
1. [Create Google Analytics Account](#create-google-analytics-account)
2. [Set Up GA4 Property](#set-up-ga4-property)
3. [Get Your Tracking ID](#get-your-tracking-id)
4. [Configure Environment Variables](#configure-environment-variables)
5. [Verify Tracking](#verify-tracking)
6. [Event Tracking](#event-tracking)
7. [Dashboard Configuration](#dashboard-configuration)
8. [Troubleshooting](#troubleshooting)

## Create Google Analytics Account

### Step 1: Go to Google Analytics

1. Navigate to: https://analytics.google.com
2. Sign in with your Google Account
   - Use the same account as your Google AdSense
   - Create a new Google Account if needed

### Step 2: Create New Account

1. Click "Start measuring" or "Create account"
2. Enter Account Name: `VortexGames`
3. Toggle data collection and use settings as needed
4. Click "Next"

### Step 3: Create GA4 Property

1. Property Name: `VortexGames` or `VortexGames - Main`
2. Time zone: Select your timezone (IST for India)
3. Currency: INR (Indian Rupee) or USD
4. Click "Next"

### Step 4: Business Information

1. Business Type: Select "Media & Entertainment" or "Games"
2. Industry Category: "Gaming"
3. Business objectives: 
   - [x] Understand audience behavior
   - [x] Track user engagement
   - [x] Measure performance
4. Click "Create"

### Step 5: Accept Terms

1. Read and accept Google Analytics Terms of Service
2. Accept data processing terms
3. Click "I accept"

## Set Up GA4 Property

After creating your account, Google will guide you through property setup:

### Data Stream Configuration

1. **Platform:** Select "Web"
2. **Website URL:** https://games.sanjeeviaandi.in
3. **Stream Name:** VortexGames Web
4. Click "Create stream"

### Copy Your Measurement ID

Google will now show you:
- **Measurement ID:** G-XXXXXXXXXX (This is your Tracking ID)
- **Stream ID:** 123456789
- **Firebase ID:** (optional)

**Save this Measurement ID** - you'll need it in the next step.

## Get Your Tracking ID

Your tracking ID is in the format: `G-XXXXXXXXXX`

### Where to Find It

1. In Google Analytics Dashboard:
   - Admin → Data Streams
   - Select your web stream
   - Measurement ID is displayed at the top

2. In Google Tag Manager:
   - Admin → Measurement ID
   - Copy the full ID

**Example:** `G-ABC1234567`

### Verify Installation

Google Analytics will show:
- Status: "No data yet" (initially)
- Wait 24-48 hours for data to appear
- Status changes to "Collecting data" once traffic is tracked

## Configure Environment Variables

### For Local Development

1. Open or create `.env.local` in your project root:
   ```bash
   cd /path/to/vortexgames
   ```

2. Add your Measurement ID:
   ```env
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

3. Replace `G-XXXXXXXXXX` with your actual Measurement ID
   - Example: `NEXT_PUBLIC_GA_ID=G-ABC1234567`

4. Save the file

5. Restart your development server:
   ```bash
   npm run dev
   ```

### For Production (Deployment)

**On Netlify:**
1. Go to Site Settings → Build & Deploy → Environment
2. Add environment variable:
   - **Key:** `NEXT_PUBLIC_GA_ID`
   - **Value:** `G-XXXXXXXXXX` (your actual ID)
3. Redeploy your site

**On Vercel:**
1. Go to Project Settings → Environment Variables
2. Add environment variable:
   - **Name:** `NEXT_PUBLIC_GA_ID`
   - **Value:** `G-XXXXXXXXXX`
   - **Environments:** Production
3. Redeploy your site

**On Other Platforms:**
Refer to your hosting provider's documentation for environment variables.

## Verify Tracking

### Check in Real Time

1. Go to Google Analytics Dashboard
2. Navigate to Real-time → Overview
3. Visit your website: https://games.sanjeeviaandi.in
4. Check if Real-time data shows:
   - 1+ Active users
   - Page views updating
   - User events appearing

**Timeline:** Data appears within 1-2 seconds in Real-time view

### Wait for Historical Data

1. Go to Home → Dashboard
2. Check Reports:
   - Acquisition → Overview (Traffic sources)
   - Engagement → Overview (User behavior)
   - Monetization → Overview (Will be empty until AdSense linked)

**Timeline:** 24-48 hours for full historical data

## Event Tracking

The VortexGames platform automatically tracks the following events:

### Automatic Events
- **Page Views:** Tracked automatically
- **Session Duration:** Automatically calculated
- **User ID:** Set per user session

### Custom Events Configured

**Gaming Events:**
```
game_play
  - game_name: (e.g., "puzzle_master")
  - game_difficulty: (normal, hard, expert)

game_complete
  - game_name: (e.g., "puzzle_master")
  - score: (numeric)
  - time_taken_seconds: (numeric)
```

**User Events:**
```
sign_up
  - method: (email, google, facebook)

login
  - (no parameters)

profile_view
  - user_id: (user identifier)
```

**Team Events:**
```
team_create
  - team_name: (team name)
  - member_count: (number)
```

**Leaderboard Events:**
```
leaderboard_view
  - leaderboard_type: (global, friends, team)
```

**Engagement Events:**
```
language_change
  - language: (en, ta, hi, kn, ml, te)

settings_change
  - setting_name: (setting key)
  - new_value: (setting value)

search
  - search_term: (search query)
  - results_count: (number of results)
```

**Error Events:**
```
error_occurred
  - error_message: (error description)
  - severity: (low, medium, high, critical)
```

### How to Trigger Custom Events

Events are automatically tracked using the functions in `lib/analytics.ts`:

```typescript
import { 
  trackGamePlay, 
  trackGameComplete,
  trackUserRegistration 
} from "@/lib/analytics";

// When game starts
trackGamePlay("puzzle_master", "normal");

// When game completes
trackGameComplete("puzzle_master", 2500, 180);

// When user registers
trackUserRegistration("email");
```

## Dashboard Configuration

### Create Custom Dashboard

1. Go to Google Analytics Dashboard
2. Click "New dashboard" or "Create custom dashboard"
3. Name: `VortexGames Monetization`
4. Add the following widgets:

**Widget 1: Key Metrics**
- Users (unique)
- Sessions
- Session duration

**Widget 2: Top Pages**
- Page path
- Views
- Avg engagement time

**Widget 3: User Acquisition**
- Source/Medium
- Users
- Sessions

**Widget 4: Engagement Overview**
- Event name
- Event count
- Users

**Widget 5: Conversion Tracking** (After linking AdSense)
- RPM (Revenue per 1,000 impressions)
- Earnings
- Impressions

### Set Up Goals/Conversions

1. Admin → Conversions
2. Create new conversion event:
   - **Event name:** `game_play`
   - Save

3. Create another for:
   - `team_create`
   - `sign_up`

### Create Audiences

1. Admin → Audiences
2. Create audience for:
   - **Frequent Players:** Sessions > 10 per month
   - **Engaged Users:** Avg session duration > 5 minutes
   - **Team Creators:** Triggered `team_create` event

## Troubleshooting

### "No data yet" in Real-time

**Problem:** Google Analytics shows "No data yet"

**Solution:**
1. Verify environment variable is set correctly
2. Check browser console for errors (F12)
3. Verify HTTPS is working (not just HTTP)
4. Clear browser cache
5. Wait 1-2 minutes and refresh
6. Check if ad blockers are interfering
7. Try in incognito/private mode

### "0 users" in Dashboard

**Problem:** Dashboard shows 0 users even after visiting site

**Solution:**
1. Wait 24 hours (data takes time to populate)
2. Generate more traffic to your site
3. Use Real-time view to verify tracking works
4. Check if traffic is from blocked IP ranges
5. Verify Measurement ID matches in Google Analytics
6. Check if Analytics script loaded (browser console)

### Events Not Tracking

**Problem:** Custom events not appearing in Analytics

**Solution:**
1. Verify event functions are being called
2. Check browser console for JS errors
3. Verify NEXT_PUBLIC_GA_ID is set
4. Wait 24 hours for event data to appear
5. Use Real-time view to see events immediately
6. Check if `gtag` object exists (window.gtag)

### Incorrect Tracking ID

**Problem:** Tracking shows data for different property

**Solution:**
1. Verify correct Measurement ID in environment variables
2. Go to Google Analytics → Admin → Data Streams
3. Copy correct ID again (G-XXXXXXXXXX format)
4. Update .env.local or deployment environment
5. Redeploy your site
6. Wait 24 hours for new data stream

## Linked Accounts

### Link Google AdSense to Google Analytics

After AdSense approval, link it for revenue tracking:

1. Google Analytics Dashboard
2. Admin → Linked accounts
3. Click "Google AdSense"
4. Click "Link"
5. Select your AdSense account
6. Authorize access
7. Click "Link"

**After Linking:**
- Revenue data appears in Analytics
- Create custom reports with earnings
- Track RPM and performance

## Support

- **Google Analytics Help:** https://support.google.com/analytics
- **GA4 Documentation:** https://support.google.com/analytics/topic/2919640
- **Property Settings:** https://support.google.com/analytics/answer/10089681
- **Data Collection:** https://support.google.com/analytics/answer/9306384

## Quick Reference

| Item | Value | Location |
|------|-------|----------|
| Measurement ID | G-XXXXXXXXXX | Google Analytics → Admin → Data Streams |
| Environment Variable | NEXT_PUBLIC_GA_ID | .env.local or deployment platform |
| Tracking Status | Collecting data | Google Analytics → Home |
| Real-time Delay | 1-2 seconds | Google Analytics → Real-time |
| Historical Data Delay | 24-48 hours | Google Analytics → Dashboard |
| Event Delay | 1-2 seconds (Real-time) | Google Analytics → Real-time |

---

**Status:** Ready to Configure  
**Next Step:** Create Google Analytics account and add tracking ID to environment variables

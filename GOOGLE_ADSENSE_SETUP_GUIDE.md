# Google AdSense Setup Guide - VortexGames

**Version:** 1.0  
**Last Updated:** December 11, 2024  
**Status:** Ready for Implementation

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Application Process](#application-process)
3. [Requirements Checklist](#requirements-checklist)
4. [Implementation Timeline](#implementation-timeline)
5. [After Approval](#after-approval)
6. [Troubleshooting](#troubleshooting)

## Prerequisites

Before applying for Google AdSense, ensure the following are completed:

### ✅ Already Completed
- [x] Valid domain name: games.sanjeeviaandi.in
- [x] HTTPS enabled (required)
- [x] Original, valuable content (12 games + game mechanics)
- [x] Privacy Policy page (fully compliant)
- [x] Terms of Service page (comprehensive)
- [x] About/Contact page (with contact information)
- [x] robots.txt file (crawler-friendly)
- [x] sitemap.xml file (all routes indexed)

### ⚠️ Items to Verify
1. **Age of Domain:** Domain must be at least 6 months old
   - Current: Check domain registration date
   - If less than 6 months: Wait until age requirement is met

2. **Traffic Requirements:** Minimum traffic before approval
   - Google typically requires some organic traffic
   - Estimated: 100-500 unique visits/day recommended
   - Current: Monitor analytics dashboard

3. **Country Compliance:** AdSense program availability
   - Supported: 100+ countries
   - Check if India is supported (YES - India is fully supported)

## Application Process

### Step 1: Prepare Your Account

1. Create a Google Account (if you don't have one)
   - Go to: https://accounts.google.com
   - Use a professional email address
   - Verify email and set up two-factor authentication

2. Ensure you have access to:
   - Domain admin/hosting panel (to verify domain)
   - Email associated with your AdSense account
   - Your site's analytics and traffic data

### Step 2: Navigate to Google AdSense

1. Go to: https://www.google.com/adsense
2. Click "Get Started" or "Sign up"
3. Sign in with your Google Account

### Step 3: Enter Your Website Details

1. **Website URL:** https://games.sanjeeviaandi.in
   - Use HTTPS (not HTTP)
   - Include language: en (or primary language)
   - Remove trailing slashes and www if not applicable

2. **Language:** English
   - Select your site's primary content language

3. **Category:** Gaming / Games
   - Choose most relevant category
   - Secondary: Entertainment or Casual Games

4. **Email:** your-email@example.com
   - Use the same email as Google Account
   - Ensure it's actively monitored

### Step 4: Review and Accept Terms

1. Read Google AdSense Terms & Conditions
   - Understand monetization policies
   - Review content policies
   - Agree to program requirements

2. Enable or disable personalized ads
   - Recommended: Enable for better earnings
   - Transparent to users via privacy policy

3. Accept the terms and proceed

### Step 5: Verify Your Domain

Google may require domain verification. Use one of these methods:

**Method 1: Google Search Console (Recommended)**
```
1. Go to Google Search Console: https://search.google.com/search-console
2. Add property for your domain
3. Verify ownership (through DNS, HTML file, or other methods)
4. Submit sitemap.xml to Google
5. Return to AdSense and confirm verification
```

**Method 2: Meta Tag Verification**
```
1. Google AdSense provides a meta tag: <meta name="google-site-verification" content="xxxxx">
2. Add this to: app/layout.tsx in the <head> section
3. Deploy changes to your site
4. Return to AdSense and confirm verification
```

**Method 3: DNS TXT Record**
```
1. Go to your domain registrar/host control panel
2. Navigate to DNS settings
3. Add the TXT record provided by Google
4. Wait for DNS propagation (up to 48 hours)
5. Return to AdSense and confirm verification
```

### Step 6: Create Ad Units

After approval, create ad units:

1. Go to AdSense Dashboard
2. Navigate to: Ads → Ad units
3. Click: New ad unit
4. Configure:
   - **Name:** Top Banner, Sidebar, Bottom Banner, etc.
   - **Type:** Display ads (Responsive recommended)
   - **Size:** Auto-responsive or specific size
5. Copy the ad code (provided by Google)
6. Implement using the AdContainer components

## Requirements Checklist

### Content Quality
- [x] Original, unique content (games + descriptions)
- [x] Regular updates and maintenance
- [x] No plagiarized or duplicate content
- [x] Professional presentation
- [x] Clear navigation and structure

### Technical Requirements
- [x] HTTPS/SSL certificate installed
- [x] Valid robots.txt file
- [x] Valid sitemap.xml file
- [x] Mobile-friendly design
- [x] No broken links or 404 errors
- [x] Fast page load times (< 3 seconds)

### Legal Requirements
- [x] Privacy Policy (comprehensive, up-to-date)
- [x] Terms of Service (clear and complete)
- [x] About/Contact page (with contact information)
- [x] Proper copyright notices
- [x] Clear disclosure of ads and monetization

### Content Policy Compliance
- [x] No adult content
- [x] No gambling or betting content
- [x] No weapons or violence promotion
- [x] No hate speech or discrimination
- [x] No click fraud or artificial traffic
- [x] No keyword stuffing or black-hat SEO

### User Experience
- [x] Responsive design (mobile, tablet, desktop)
- [x] Clear user interface
- [x] No excessive pop-ups or redirects
- [x] No auto-playing audio/video
- [x] Fast loading times
- [x] Easy navigation

## Implementation Timeline

### Pre-Application Phase (Before Submission)
- **Week 1:** Prepare all documentation
  - Verify all legal pages are live
  - Test mobile responsiveness
  - Verify domain age requirement
  
- **Week 2:** SEO Optimization
  - Submit sitemap to Google Search Console
  - Monitor crawl status
  - Fix any indexing issues
  
- **Week 3:** Generate Traffic
  - Promote your site through social media
  - Build organic traffic
  - Monitor analytics

- **Week 4:** Final Review
  - Audit all pages for compliance
  - Test ad placements
  - Verify legal pages are accessible

### Application Phase
- **Day 1:** Submit AdSense Application
- **Day 1-7:** Google reviews application
  - Review content quality
  - Verify compliance with policies
  - Check site structure

- **Day 7-14:** Decision
  - **Approval:** Activate AdSense and configure ads
  - **Rejection:** Review feedback and reapply after fixes

### Post-Approval Phase (1-6 weeks after approval)
- **Week 1:** Ad Implementation
  - Add ad code to pages
  - Test ad rendering
  - Verify earnings tracking
  
- **Week 2-6:** Optimization
  - Monitor performance
  - Adjust ad placements
  - Optimize for user experience

## After Approval

### Implementation Steps

1. **Copy Ad Code from AdSense Dashboard**
   ```html
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-xxxxxxxxxxxxxxxx"
     crossorigin="anonymous"></script>
   <!-- Ad Unit Name -->
   <ins class="adsbygoogle"
        style="display:block"
        data-ad-client="ca-pub-xxxxxxxxxxxxxxxx"
        data-ad-slot="1234567890"
        data-ad-format="auto"
        data-full-width-responsive="true"></ins>
   <script>
        (adsbygoogle = window.adsbygoogle || []).push({});
   </script>
   ```

2. **Place Ad Units Using Existing Components**
   ```tsx
   import { AdContainer, BannerAdContainer } from "@/components/ads/AdContainer";
   
   export default function Page() {
     return (
       <div>
         <BannerAdContainer className="mt-4 mb-4" />
         {/* Page content */}
         <AdContainer placement="BOTTOM_BANNER" className="mt-8" />
       </div>
     );
   }
   ```

3. **Monitor AdSense Dashboard**
   - Impressions: Ads shown
   - Clicks: User clicks on ads
   - CTR: Click-through rate
   - RPM: Revenue per 1,000 impressions
   - Earnings: Total revenue

### Best Practices

**Ad Placement Strategy**
- Above the fold (top of page): 1 banner ad
- Sidebar: 1 square ad (300x250)
- Below content: 1 banner ad
- Between sections: 1 responsive ad

**Optimization Tips**
- Use responsive ads for better coverage
- Place ads near high-traffic areas
- Avoid too many ads (< 3 per page recommended)
- Monitor user experience and engagement
- Test different placements and sizes

**Avoid These**
- Too many ads (reduces user experience)
- Misleading ad placements
- Encouraging ad clicks
- Clicking your own ads
- Invalid traffic generation
- Altering ad appearance

## Troubleshooting

### "Insufficient Traffic" Rejection

**Problem:** Application rejected due to low traffic

**Solution:**
1. Build more organic traffic (3-6 months recommended)
2. Promote your site on social media
3. Optimize for SEO (target keyword phrases)
4. Create more valuable content (new games/features)
5. Encourage social sharing
6. Reapply after traffic increases

### "Website Policy Violations" Rejection

**Problem:** Site doesn't meet AdSense policies

**Solution:**
1. Review Google AdSense policies carefully
2. Remove any prohibited content
3. Verify privacy policy is compliant
4. Check for broken links or errors
5. Ensure HTTPS is working
6. Test mobile responsiveness
7. Reapply after fixes

### "Domain Not Verified" Error

**Problem:** Google can't verify domain ownership

**Solution:**
1. Use Google Search Console for verification
2. Add meta tag to layout.tsx <head>
3. Add DNS TXT record (if DNS verification)
4. Wait 24-48 hours for propagation
5. Clear browser cache and retry
6. Contact Google AdSense support if persists

### "Ads Not Showing"

**Problem:** Ad code is implemented but no ads appear

**Solution:**
1. Verify AdSense account is active
2. Confirm ad unit is active in dashboard
3. Wait 1-2 hours for ads to appear (delay common)
4. Check browser console for errors
5. Disable ad blockers
6. Verify HTTPS is working
7. Check traffic source (banned traffic won't show ads)

## Support Resources

- **Google AdSense Help:** https://support.google.com/adsense
- **Policy Center:** https://support.google.com/adsense/answer/48182
- **AdSense Community:** https://support.google.com/adsense/community
- **Email Support:** Use AdSense dashboard for support tickets

## Timeline Summary

| Phase | Duration | Action |
|-------|----------|--------|
| Pre-Application | 2-4 weeks | Prepare and review all requirements |
| Application Review | 1-2 weeks | Google reviews your submission |
| Approval/Rejection | Decision Day | Receive acceptance or feedback |
| Implementation | 1-2 weeks | Add ads and test |
| Optimization | Ongoing | Monitor and improve performance |

---

**Status:** Ready to Apply  
**Estimated Timeline:** 4-8 weeks from submission to approval  
**Next Step:** Create Google Analytics account and submit application

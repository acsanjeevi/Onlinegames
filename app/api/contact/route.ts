// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { contactFormLimiter, getClientIP } from '@/lib/rateLimit';

interface ContactFormData {
  name: string;
  email: string;
  category: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const clientIP = getClientIP(request.headers);

    // Check rate limit: 5 submissions per hour per IP
    const rateCheck = contactFormLimiter.isAllowed(clientIP);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: `Too many submissions. Please try again in ${rateCheck.retryAfter} seconds.`,
        },
        { status: 429 }
      );
    }

    // Parse request body
    const body: ContactFormData = await request.json();

    // Validate input
    if (!body.name || !body.email || !body.category || !body.message) {
      return NextResponse.json(
        { success: false, message: 'All fields are required.' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    // Create GitHub Gist content
    const gistContent = `
Contact Form Submission
========================

**Timestamp:** ${new Date().toISOString()}
**IP Address:** ${clientIP}
**Category:** ${body.category}

**Name:** ${body.name}
**Email:** ${body.email}

**Message:**
${body.message}

---
*This message was submitted through PlayVerse Gaming Hub's contact form.*
`;

    // Push to GitHub Gist via REST API
    // Note: In production, store GITHUB_TOKEN as environment variable
    const githubToken = process.env.GITHUB_TOKEN;
    if (!githubToken) {
      console.error('GITHUB_TOKEN not configured');
      return NextResponse.json(
        { success: false, message: 'Server configuration error. Please try again later.' },
        { status: 500 }
      );
    }

    // For now, we'll log to console and return success
    // In production, integrate with GitHub API or webhook service
    console.log('Contact submission:', body);

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you! Your message has been received. We will review it shortly.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { success: false, message: 'Server error. Please try again later.' },
      { status: 500 }
    );
  }
}

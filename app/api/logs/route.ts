// app/api/logs/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getClientIP } from '@/lib/rateLimit';

export async function POST(request: NextRequest) {
  try {
    const clientIP = getClientIP(request.headers);
    const logData = await request.json();

    // Add additional context
    const enrichedLog = {
      ...logData,
      ip: clientIP,
      timestamp: new Date().toISOString(),
      url: request.headers.get('referer'),
      userAgent: request.headers.get('user-agent'),
    };

    // Log to console (for local development)
    console.log('📋 LOG:', JSON.stringify(enrichedLog, null, 2));

    // In production, you can:
    // 1. Send to GitHub Gist via API
    // 2. Send to external logging service (Sentry, LogRocket, etc.)
    // 3. Store in database

    // Example GitHub Gist integration:
    // const gistContent = JSON.stringify(enrichedLog, null, 2);
    // await createOrUpdateGist('errors-and-logs', gistContent);

    return NextResponse.json(
      {
        success: true,
        message: 'Log received.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Logging error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to log' },
      { status: 500 }
    );
  }
}

// Helper function to create/update GitHub Gist (optional)
// This would require GITHUB_TOKEN and GitHub API integration
async function createOrUpdateGist(filename: string, content: string): Promise<void> {
  const githubToken = process.env.GITHUB_TOKEN;
  if (!githubToken) {
    console.warn('GITHUB_TOKEN not configured for Gist logging');
    return;
  }

  try {
    // Find existing gist or create new one
    // This is a simplified example - production would need full implementation
    console.log(`Would save to GitHub Gist: ${filename}`);
  } catch (error) {
    console.error('Failed to sync with GitHub:', error);
  }
}

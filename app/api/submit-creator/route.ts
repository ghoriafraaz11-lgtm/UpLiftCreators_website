import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/db/supabase';
import { CreatorApplicationSchema, CreatorApplicationInput } from '@/lib/db/schema';
import {
  sendCreatorConfirmationEmail,
  sendAdminCreatorNotification,
} from '@/lib/emails/templates';

// Simple rate limiting using in-memory store (for production, use Redis or similar)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  record.count++;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown';

    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    
    // Validate input
    const validatedData: CreatorApplicationInput = CreatorApplicationSchema.parse(body);

    // Check honeypot field for spam protection
    if (validatedData.honeypot && validatedData.honeypot.length > 0) {
      // Silently reject spam submissions
      return NextResponse.json(
        { success: true, message: 'Application submitted successfully' },
        { status: 200 }
      );
    }

    // Insert into Supabase
    const { data, error } = await supabaseAdmin
      .from('creator_applications')
      .insert({
        channel_name: validatedData.channelName,
        platform: validatedData.platform,
        niche: validatedData.niche,
        subscriber_follower_count: validatedData.followerCount,
        email: validatedData.email,
        content_description: validatedData.contentDescription,
        status: 'pending',
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to submit application. Please try again.' },
        { status: 500 }
      );
    }

    // Send confirmation email to creator
    try {
      await sendCreatorConfirmationEmail(
        validatedData.email,
        validatedData.channelName
      );
    } catch (emailError) {
      console.error('Error sending confirmation email:', emailError);
      // Don't fail the request if email fails
    }

    // Send notification to admin
    try {
      await sendAdminCreatorNotification({
        channelName: validatedData.channelName,
        platform: validatedData.platform,
        niche: validatedData.niche,
        followerCount: validatedData.followerCount,
        email: validatedData.email,
        contentDescription: validatedData.contentDescription,
      });
    } catch (emailError) {
      console.error('Error sending admin notification:', emailError);
      // Don't fail the request if email fails
    }

    return NextResponse.json(
      { success: true, message: 'Application submitted successfully' },
      { status: 200 }
    );

  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid input data', details: error },
        { status: 400 }
      );
    }

    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}

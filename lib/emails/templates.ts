import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const adminEmail = process.env.ADMIN_EMAIL || 'hello@upliftcreators.com';

// Creator confirmation email
export async function sendCreatorConfirmationEmail(
  email: string,
  channelName: string
) {
  try {
    await resend.emails.send({
      from: 'UpLift Creators <hello@upliftcreators.com>',
      to: email,
      subject: 'Thanks for applying to UpLift Creators!',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Thanks for applying to UpLift Creators</title>
          </head>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: #0a0a0a; padding: 30px; border-radius: 10px; color: white;">
              <h1 style="margin: 0 0 20px 0;">Thanks for applying, ${channelName}团队!</h1>
              <p style="margin: 0 0 20px 0;">We've received your application and we're excited to learn more about your content.</p>
              <p style="margin: 0 0 20px 0;">Our team will review your application and get back to you within 3-5 business days. We look for creators with engaged audiences and authentic content that aligns with brand values.</p>
              <p style="margin: 0 0 20px 0;">In the meantime, keep creating great content!</p>
              <p style="margin: 0;">Best,<br>The UpLift Creators Team</p>
            </div>
          </body>
        </html>
      `,
    });
  } catch (error) {
    console.error('Error sending creator confirmation email:', error);
    throw error;
  }
}

// Brand confirmation email
export async function sendBrandConfirmationEmail(
  email: string,
  companyName: string
) {
  try {
    await resend.emails.send({
      from: 'UpLift Creators <hello@upliftcreators.com>',
      to: email,
      subject: `Thanks for reaching out, ${companyName}!`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Thanks for reaching out</title>
          </head>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: #0a0a0a; padding: 30px; border-radius: 10px; color: white;">
              <h1 style="margin: 0 0 20px 0;">Thanks for reaching out, ${companyName}!</h1>
              <p style="margin: 0 0 20px 0;">We've received your inquiry and we're excited to help you find the right creators for your campaign.</p>
              <p style="margin: 0 0 20px 0;">Our team will review your campaign goals and get back to you within 2-3 business days with creator recommendations that match your needs.</p>
              <p style="margin: 0 0 20px 0;">We specialize in connecting brands with creators in tech/tutorial and editing niches with highly engaged audiences.</p>
              <p style="margin: 0;">Best,<br>The UpLift Creators Team</p>
            </div>
          </body>
        </html>
      `,
    });
  } catch (error) {
    console.error('Error sending brand confirmation email:', error);
    throw error;
  }
}

// Admin notification for new creator application
export async function sendAdminCreatorNotification(data: {
  channelName: string;
  platform: string;
  niche: string;
  followerCount: string;
  email: string;
  contentDescription: string;
}) {
  try {
    await resend.emails.send({
      from: 'UpLift Creators <noreply@upliftcreators.com>',
      to: adminEmail,
      subject: `New Creator Application: ${data.channelName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>New Creator Application</title>
          </head>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: #f5f5f5; padding: 30px; border-radius: 10px;">
              <h1 style="margin: 0 0 20px 0; color: #6366f1;">New Creator Application</h1>
              
              <h2 style="margin: 20px 0 10px 0; color: #333;">Channel Information</h2>
              <ul style="margin: 0; padding-left: 20px;">
                <li><strong>Channel Name:</strong> ${data.channelName}</li>
                <li><strong>Platform:</strong> ${data.platform}</li>
                <li><strong>Niche:</strong> ${data.niche}</li>
                <li><strong>Subscriber/Follower Count:</strong> ${data.followerCount}</li>
                <li><strong>Email:</strong> ${data.email}</li>
              </ul>
              
              <h2 style="margin: 20px 0 10px 0; color: #333;">Content Description</h2>
              <p style="margin: 0; background: white; padding: 15px; border-radius: 5px;">${data.contentDescription}</p>
              
              <p style="margin: 20px 0 0 0; color: #666;">Review this application in your admin dashboard.</p>
            </div>
          </body>
        </html>
      `,
    });
  } catch (error) {
    console.error('Error sending admin creator notification:', error);
    throw error;
  }
}

// Admin notification for new brand inquiry
export async function sendAdminBrandNotification(data: {
  companyName: string;
  industry: string;
  email: string;
  campaignGoals: string;
}) {
  try {
    await resend.emails.send({
      from: 'UpLift Creators <noreply@upliftcreators.com>',
      to: adminEmail,
      subject: `New Brand Inquiry: ${data.companyName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>New Brand Inquiry</title>
          </head>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: #f5f5f5; padding: 30px; border-radius: 10px;">
              <h1 style="margin: 0 0 20px 0; color: #6366f1;">New Brand Inquiry</h1>
              
              <h2 style="margin: 20px 0 10px 0; color: #333;">Company Information</h2>
              <ul style="margin: 0; padding-left: 20px;">
                <li><strong>Company Name:</strong> ${data.companyName}</li>
                <li><strong>Industry:</strong> ${data.industry}</li>
                <li><strong>Email:</strong> ${data.email}</li>
              </ul>
              
              <h2 style="margin: 20px 0 10px 0; color: #333;">Campaign Goals</h2>
              <p style="margin: 0; background: white; padding: 15px; border-radius: 5px;">${data.campaignGoals}</p>
              
              <p style="margin: 20px 0 0 0; color: #666;">Review this inquiry in your admin dashboard.</p>
            </div>
          </body>
        </html>
      `,
    });
  } catch (error) {
    console.error('Error sending admin brand notification:', error);
    throw error;
  }
}

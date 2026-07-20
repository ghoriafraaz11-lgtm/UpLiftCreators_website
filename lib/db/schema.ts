// Database schema types for Supabase
// These should match your Supabase table structure

export interface CreatorApplication {
  id: string;
  channel_name: string;
  platform: 'youtube' | 'instagram' | 'both';
  niche: string;
  subscriber_follower_count: string;
  email: string;
  content_description: string;
  status: 'pending' | 'contacted' | 'rejected';
  created_at: string;
  updated_at: string;
}

export interface BrandApplication {
  id: string;
  company_name: string;
  industry: string;
  email: string;
  campaign_goals: string;
  status: 'pending' | 'contacted' | 'rejected';
  created_at: string;
  updated_at: string;
}

export type Application = CreatorApplication | BrandApplication;

// Zod validation schemas
import { z } from 'zod';

export const CreatorApplicationSchema = z.object({
  channelName: z.string().min(2, 'Channel name must be at least 2 characters'),
  platform: z.enum(['youtube', 'instagram', 'both'], {
    message: 'Please select a platform',
  }),
  niche: z.string().min(2, 'Niche must be at least 2 characters'),
  followerCount: z.string().min(1, 'Subscriber/Follower count is required'),
  email: z.string().email('Invalid email address'),
  contentDescription: z.string().min(10, 'Please tell us more about your content (at least 10 characters)'),
  honeypot: z.string().optional(), // For spam protection
});

export const BrandApplicationSchema = z.object({
  companyName: z.string().min(2, 'Company name must be at least 2 characters'),
  industry: z.string().min(2, 'Industry must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  campaignGoals: z.string().min(10, 'Please tell us more about your campaign goals (at least 10 characters)'),
  honeypot: z.string().optional(), // For spam protection
});

export type CreatorApplicationInput = z.infer<typeof CreatorApplicationSchema>;
export type BrandApplicationInput = z.infer<typeof BrandApplicationSchema>;

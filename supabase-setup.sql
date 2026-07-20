-- ============================================
-- UpLift Creators Database Setup
-- Run this in Supabase SQL Editor:
-- https://supabase.com/dashboard/project/hffivjqanzpqguxcaayl/sql
-- ============================================

-- Creator applications table
CREATE TABLE creator_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  channel_name TEXT NOT NULL,
  platform TEXT NOT NULL CHECK (platform IN ('youtube', 'instagram', 'both')),
  niche TEXT NOT NULL,
  subscriber_follower_count TEXT NOT NULL,
  email TEXT NOT NULL,
  content_description TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Brand applications table
CREATE TABLE brand_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  company_name TEXT NOT NULL,
  industry TEXT NOT NULL,
  email TEXT NOT NULL,
  campaign_goals TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_creator_applications_status ON creator_applications(status);
CREATE INDEX idx_creator_applications_created_at ON creator_applications(created_at DESC);
CREATE INDEX idx_brand_applications_status ON brand_applications(status);
CREATE INDEX idx_brand_applications_created_at ON brand_applications(created_at DESC);

-- Enable RLS (Row Level Security) for production security
ALTER TABLE creator_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_applications ENABLE ROW LEVEL SECURITY;

-- Create policy to allow service role to manage all data
CREATE POLICY "Service role can manage creator_applications" 
ON creator_applications FOR ALL 
USING (auth.role() = 'service_role');

CREATE POLICY "Service role can manage brand_applications" 
ON brand_applications FOR ALL 
USING (auth.role() = 'service_role');

-- Optional: Create policy to allow anon key to insert data (for form submissions)
CREATE POLICY "Allow anon to insert creator_applications" 
ON creator_applications FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Allow anon to insert brand_applications" 
ON brand_applications FOR INSERT 
WITH CHECK (true);

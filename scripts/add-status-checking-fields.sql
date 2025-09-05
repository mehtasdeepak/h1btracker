-- Add status checking fields to cases table
-- Execute this in your Supabase SQL Editor

-- Add last_checked_at field to track when we last checked USCIS
ALTER TABLE cases ADD COLUMN IF NOT EXISTS last_checked_at TIMESTAMP WITH TIME ZONE;

-- Add index for efficient querying of cases that need status checks
CREATE INDEX IF NOT EXISTS idx_cases_last_checked ON cases(last_checked_at);

-- Update existing cases to have a default last_checked_at value
UPDATE cases 
SET last_checked_at = created_at 
WHERE last_checked_at IS NULL;
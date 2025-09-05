-- USCIS Analytics Tables
-- Execute this in your Supabase SQL Editor

-- Create processing_statistics table to store USCIS public data
CREATE TABLE IF NOT EXISTS processing_statistics (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    form_type VARCHAR(10) NOT NULL,
    service_center VARCHAR(3) NOT NULL,
    fiscal_year INTEGER NOT NULL,
    fiscal_quarter INTEGER NOT NULL,
    
    -- Case volumes
    total_cases_received INTEGER DEFAULT 0,
    total_cases_completed INTEGER DEFAULT 0,
    cases_approved INTEGER DEFAULT 0,
    cases_denied INTEGER DEFAULT 0,
    cases_rfe_issued INTEGER DEFAULT 0,
    cases_pending INTEGER DEFAULT 0,
    
    -- Processing times (in days)
    median_processing_time INTEGER,
    min_processing_time INTEGER,
    max_processing_time INTEGER,
    avg_processing_time INTEGER,
    
    -- Additional metrics
    approval_rate DECIMAL(5,2), -- Percentage
    rfe_rate DECIMAL(5,2), -- Percentage
    denial_rate DECIMAL(5,2), -- Percentage
    
    -- Data source and tracking
    data_source VARCHAR(50) DEFAULT 'USCIS',
    data_date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT unique_stats_record UNIQUE (form_type, service_center, fiscal_year, fiscal_quarter),
    CONSTRAINT valid_form_type CHECK (form_type IN ('I-129', 'I-140', 'I-485', 'I-765', 'I-131')),
    CONSTRAINT valid_service_center CHECK (service_center IN ('MSC', 'EAC', 'NBC', 'WAC', 'TSC', 'VSC', 'CSC', 'NSC', 'PSC', 'YSC', 'IOE', 'LIN', 'SRC')),
    CONSTRAINT valid_rates CHECK (
        approval_rate >= 0 AND approval_rate <= 100 AND
        rfe_rate >= 0 AND rfe_rate <= 100 AND
        denial_rate >= 0 AND denial_rate <= 100
    )
);

-- Create processing_times table for historical processing time data
CREATE TABLE IF NOT EXISTS processing_times (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    form_type VARCHAR(10) NOT NULL,
    service_center VARCHAR(3) NOT NULL,
    case_type VARCHAR(50),
    
    -- Time ranges
    time_range_start DATE NOT NULL,
    time_range_end DATE NOT NULL,
    
    -- Processing time metrics (in days)
    processing_time_50th_percentile INTEGER, -- Median
    processing_time_80th_percentile INTEGER,
    processing_time_93rd_percentile INTEGER,
    
    -- Data tracking
    data_source VARCHAR(50) DEFAULT 'USCIS',
    extracted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT unique_processing_time UNIQUE (form_type, service_center, case_type, time_range_start, time_range_end),
    CONSTRAINT valid_time_range CHECK (time_range_end >= time_range_start)
);

-- Create case_trends table for trend analysis
CREATE TABLE IF NOT EXISTS case_trends (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    form_type VARCHAR(10) NOT NULL,
    service_center VARCHAR(3) NOT NULL,
    trend_date DATE NOT NULL,
    
    -- Daily/Weekly metrics
    cases_received_count INTEGER DEFAULT 0,
    cases_approved_count INTEGER DEFAULT 0,
    cases_denied_count INTEGER DEFAULT 0,
    cases_rfe_count INTEGER DEFAULT 0,
    
    -- Trend indicators
    processing_speed_trend VARCHAR(20), -- 'FASTER', 'SLOWER', 'STABLE'
    approval_rate_trend VARCHAR(20), -- 'INCREASING', 'DECREASING', 'STABLE'
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT unique_trend_record UNIQUE (form_type, service_center, trend_date)
);

-- Create indexes for efficient querying
CREATE INDEX IF NOT EXISTS idx_processing_stats_form_center ON processing_statistics(form_type, service_center);
CREATE INDEX IF NOT EXISTS idx_processing_stats_fiscal_year ON processing_statistics(fiscal_year, fiscal_quarter);
CREATE INDEX IF NOT EXISTS idx_processing_times_form_center ON processing_times(form_type, service_center);
CREATE INDEX IF NOT EXISTS idx_processing_times_date_range ON processing_times(time_range_start, time_range_end);
CREATE INDEX IF NOT EXISTS idx_case_trends_date ON case_trends(trend_date DESC);
CREATE INDEX IF NOT EXISTS idx_case_trends_form_center ON case_trends(form_type, service_center);

-- Enable Row Level Security
ALTER TABLE processing_statistics ENABLE ROW LEVEL SECURITY;
ALTER TABLE processing_times ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_trends ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (these tables are read-only for all authenticated users)
CREATE POLICY "Processing statistics are publicly readable" ON processing_statistics
    FOR SELECT USING (true);

CREATE POLICY "Processing times are publicly readable" ON processing_times
    FOR SELECT USING (true);

CREATE POLICY "Case trends are publicly readable" ON case_trends
    FOR SELECT USING (true);

-- Insert sample data for current fiscal year (FY 2024)
INSERT INTO processing_statistics (
    form_type, service_center, fiscal_year, fiscal_quarter,
    total_cases_received, total_cases_completed, cases_approved, cases_denied, cases_rfe_issued, cases_pending,
    median_processing_time, approval_rate, rfe_rate, denial_rate, data_date
) VALUES 
-- I-129 (H1B) Statistics
('I-129', 'MSC', 2024, 1, 45000, 38000, 32000, 4000, 8000, 7000, 180, 84.21, 21.05, 10.53, '2024-03-31'),
('I-129', 'EAC', 2024, 1, 52000, 44000, 37500, 5000, 9500, 8000, 165, 85.23, 21.59, 11.36, '2024-03-31'),
('I-129', 'WAC', 2024, 1, 38000, 32000, 27000, 3500, 6500, 6000, 195, 84.38, 20.31, 10.94, '2024-03-31'),
('I-129', 'TSC', 2024, 1, 41000, 35000, 29500, 4000, 7500, 6000, 175, 84.29, 21.43, 11.43, '2024-03-31'),

-- I-140 (Green Card Petition) Statistics  
('I-140', 'MSC', 2024, 1, 28000, 24000, 22000, 1500, 4500, 4000, 120, 91.67, 18.75, 6.25, '2024-03-31'),
('I-140', 'TSC', 2024, 1, 32000, 28000, 26000, 1800, 5200, 4000, 110, 92.86, 18.57, 6.43, '2024-03-31'),
('I-140', 'NSC', 2024, 1, 25000, 22000, 20500, 1200, 3800, 3000, 125, 93.18, 17.27, 5.45, '2024-03-31'),

-- I-485 (Green Card Application) Statistics
('I-485', 'MSC', 2024, 1, 18000, 15000, 13500, 1200, 2800, 3000, 240, 90.00, 18.67, 8.00, '2024-03-31'),
('I-485', 'NBC', 2024, 1, 22000, 18500, 16800, 1400, 3200, 3500, 220, 90.81, 17.30, 7.57, '2024-03-31'),
('I-485', 'TSC', 2024, 1, 16000, 13500, 12200, 1100, 2400, 2500, 260, 90.37, 17.78, 8.15, '2024-03-31');

-- Insert processing times data
INSERT INTO processing_times (
    form_type, service_center, case_type, time_range_start, time_range_end,
    processing_time_50th_percentile, processing_time_80th_percentile, processing_time_93rd_percentile
) VALUES
-- H1B Processing Times
('I-129', 'MSC', 'H1B_INITIAL', '2024-01-01', '2024-03-31', 180, 240, 300),
('I-129', 'MSC', 'H1B_RENEWAL', '2024-01-01', '2024-03-31', 150, 210, 270),
('I-129', 'EAC', 'H1B_INITIAL', '2024-01-01', '2024-03-31', 165, 220, 285),
('I-129', 'EAC', 'H1B_RENEWAL', '2024-01-01', '2024-03-31', 140, 200, 260),
('I-129', 'WAC', 'H1B_INITIAL', '2024-01-01', '2024-03-31', 195, 260, 320),
('I-129', 'WAC', 'H1B_RENEWAL', '2024-01-01', '2024-03-31', 170, 230, 290),
('I-129', 'TSC', 'H1B_INITIAL', '2024-01-01', '2024-03-31', 175, 235, 295),
('I-129', 'TSC', 'H1B_RENEWAL', '2024-01-01', '2024-03-31', 155, 215, 275),

-- I-140 Processing Times
('I-140', 'MSC', 'EB1', '2024-01-01', '2024-03-31', 90, 150, 210),
('I-140', 'MSC', 'EB2', '2024-01-01', '2024-03-31', 120, 180, 240),
('I-140', 'MSC', 'EB3', '2024-01-01', '2024-03-31', 135, 195, 255),
('I-140', 'TSC', 'EB1', '2024-01-01', '2024-03-31', 85, 145, 205),
('I-140', 'TSC', 'EB2', '2024-01-01', '2024-03-31', 110, 170, 230),
('I-140', 'TSC', 'EB3', '2024-01-01', '2024-03-31', 125, 185, 245),
('I-140', 'NSC', 'EB1', '2024-01-01', '2024-03-31', 95, 155, 215),
('I-140', 'NSC', 'EB2', '2024-01-01', '2024-03-31', 125, 185, 245),
('I-140', 'NSC', 'EB3', '2024-01-01', '2024-03-31', 140, 200, 260),

-- I-485 Processing Times
('I-485', 'MSC', 'EMPLOYMENT', '2024-01-01', '2024-03-31', 240, 360, 480),
('I-485', 'NBC', 'EMPLOYMENT', '2024-01-01', '2024-03-31', 220, 340, 460),
('I-485', 'TSC', 'EMPLOYMENT', '2024-01-01', '2024-03-31', 260, 380, 500);

-- Create updated_at trigger for processing_statistics
CREATE TRIGGER handle_updated_at_processing_statistics
    BEFORE UPDATE ON processing_statistics
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
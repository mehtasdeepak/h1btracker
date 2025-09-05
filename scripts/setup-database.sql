-- VisaTracker Database Schema Setup
-- Execute this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    phone VARCHAR(20),
    subscription_plan VARCHAR(20) DEFAULT 'free',
    subscription_status VARCHAR(20) DEFAULT 'active',
    stripe_customer_id VARCHAR(255),
    notification_preferences JSONB DEFAULT '{"email": true, "sms": false}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create cases table
CREATE TABLE IF NOT EXISTS cases (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    receipt_number VARCHAR(13) NOT NULL UNIQUE,
    form_type VARCHAR(10) NOT NULL,
    case_type VARCHAR(50),
    service_center VARCHAR(3) NOT NULL,
    current_status VARCHAR(100),
    priority_date DATE,
    filed_date DATE,
    received_date DATE,
    is_premium BOOLEAN DEFAULT FALSE,
    attorney_representation BOOLEAN DEFAULT FALSE,
    case_description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT valid_receipt_format CHECK (
        receipt_number ~ '^(MSC|EAC|NBC|WAC|LIN|SRC)[0-9]{10}$'
    ),
    CONSTRAINT valid_form_type CHECK (
        form_type IN ('I-129', 'I-485')
    ),
    CONSTRAINT valid_service_center CHECK (
        service_center IN ('MSC', 'EAC', 'NBC', 'WAC', 'LIN', 'SRC')
    )
);

-- Create case_history table
CREATE TABLE IF NOT EXISTS case_history (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    case_id UUID REFERENCES cases(id) ON DELETE CASCADE,
    status VARCHAR(100) NOT NULL,
    status_date DATE NOT NULL,
    description TEXT,
    source VARCHAR(50) DEFAULT 'USCIS',
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create predictions table
CREATE TABLE IF NOT EXISTS predictions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    case_id UUID REFERENCES cases(id) ON DELETE CASCADE,
    prediction_type VARCHAR(50) NOT NULL,
    predicted_date DATE,
    confidence_score DECIMAL(3,2),
    probability_percentage INTEGER,
    queue_position INTEGER,
    total_queue_size INTEGER,
    model_version VARCHAR(20),
    input_parameters JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE,
    
    CONSTRAINT valid_confidence CHECK (confidence_score BETWEEN 0.00 AND 1.00),
    CONSTRAINT valid_probability CHECK (probability_percentage BETWEEN 0 AND 100),
    CONSTRAINT valid_prediction_type CHECK (
        prediction_type IN ('TIMELINE', 'APPROVAL_ODDS', 'QUEUE_POSITION')
    )
);

-- Create neighbor_cases table
CREATE TABLE IF NOT EXISTS neighbor_cases (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    receipt_number VARCHAR(13) NOT NULL,
    form_type VARCHAR(10) NOT NULL,
    case_type VARCHAR(50),
    service_center VARCHAR(3) NOT NULL,
    current_status VARCHAR(100),
    filed_date DATE,
    received_date DATE,
    status_history JSONB,
    is_premium BOOLEAN DEFAULT FALSE,
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_anonymized BOOLEAN DEFAULT TRUE,
    data_source VARCHAR(50),
    
    CONSTRAINT valid_neighbor_receipt_format CHECK (
        receipt_number ~ '^(MSC|EAC|NBC|WAC|LIN|SRC)[0-9]{10}$'
    )
);

-- Create subscriptions table
CREATE TABLE IF NOT EXISTS subscriptions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    stripe_subscription_id VARCHAR(255) UNIQUE,
    stripe_customer_id VARCHAR(255),
    plan_type VARCHAR(20) NOT NULL,
    status VARCHAR(20) NOT NULL,
    current_period_start TIMESTAMP WITH TIME ZONE,
    current_period_end TIMESTAMP WITH TIME ZONE,
    cancelled_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT valid_plan_type CHECK (plan_type IN ('free', 'pro')),
    CONSTRAINT valid_subscription_status CHECK (
        status IN ('active', 'cancelled', 'expired', 'past_due')
    )
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    case_id UUID REFERENCES cases(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    delivery_method VARCHAR(20) DEFAULT 'email',
    sent_at TIMESTAMP WITH TIME ZONE,
    read_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT valid_notification_type CHECK (
        type IN ('STATUS_CHANGE', 'PREDICTION_UPDATE', 'SYSTEM_ALERT')
    ),
    CONSTRAINT valid_notification_status CHECK (
        status IN ('pending', 'sent', 'failed', 'read')
    )
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_cases_user_id ON cases(user_id);
CREATE INDEX IF NOT EXISTS idx_cases_receipt_number ON cases(receipt_number);
CREATE INDEX IF NOT EXISTS idx_cases_service_center ON cases(service_center);
CREATE INDEX IF NOT EXISTS idx_case_history_case_id ON case_history(case_id);
CREATE INDEX IF NOT EXISTS idx_case_history_status_date ON case_history(status_date DESC);
CREATE INDEX IF NOT EXISTS idx_predictions_case_id ON predictions(case_id);
CREATE INDEX IF NOT EXISTS idx_neighbor_cases_service_center ON neighbor_cases(service_center);
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);

-- Enable Row Level Security
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE neighbor_cases ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view their own profile" ON user_profiles
    FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can manage their own cases" ON cases
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view case history for their cases" ON case_history
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM cases 
            WHERE cases.id = case_history.case_id 
            AND cases.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can view predictions for their cases" ON predictions
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM cases 
            WHERE cases.id = predictions.case_id 
            AND cases.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can view their own subscriptions" ON subscriptions
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own notifications" ON notifications
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Neighbor cases are publicly readable" ON neighbor_cases
    FOR SELECT USING (is_anonymized = true);

-- Create function to handle user profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.user_profiles (id, email, full_name)
    VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user signup
CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER handle_updated_at_user_profiles
    BEFORE UPDATE ON user_profiles
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at_cases
    BEFORE UPDATE ON cases
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at_subscriptions
    BEFORE UPDATE ON subscriptions
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
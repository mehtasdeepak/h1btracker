-- Update database constraints to support I-140 and additional service centers
-- Run this after the initial database setup

-- Drop existing constraints
ALTER TABLE cases DROP CONSTRAINT IF EXISTS valid_form_type;
ALTER TABLE cases DROP CONSTRAINT IF EXISTS valid_service_center;
ALTER TABLE cases DROP CONSTRAINT IF EXISTS valid_receipt_format;

-- Add updated constraints with I-140 and IOE support
ALTER TABLE cases ADD CONSTRAINT valid_form_type CHECK (
    form_type IN ('I-129', 'I-140', 'I-485')
);

ALTER TABLE cases ADD CONSTRAINT valid_service_center CHECK (
    service_center IN ('MSC', 'EAC', 'NBC', 'WAC', 'LIN', 'SRC', 'TSC', 'VSC', 'CSC', 'IOE', 'YSC', 'PSC', 'NSC')
);

ALTER TABLE cases ADD CONSTRAINT valid_receipt_format CHECK (
    receipt_number ~ '^(MSC|EAC|NBC|WAC|LIN|SRC|TSC|VSC|CSC|IOE|YSC|PSC|NSC)[0-9]{10}$'
);

-- Update neighbor_cases table constraints as well
ALTER TABLE neighbor_cases DROP CONSTRAINT IF EXISTS neighbor_valid_form_type;
ALTER TABLE neighbor_cases ADD CONSTRAINT neighbor_valid_form_type CHECK (
    form_type IN ('I-129', 'I-140', 'I-485')
);
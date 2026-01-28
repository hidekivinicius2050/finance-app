-- Database Schema for Personal Finance System (Portuguese)

-- Set up UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: Categories
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    color TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Table: Tags
CREATE TABLE tags (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    color TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Table: Transactions
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
    title TEXT NOT NULL,
    amount NUMERIC(15, 2) NOT NULL,
    category TEXT, -- Store direct category name for simplicity or link to category_id
    date TIMESTAMP WITH TIME ZONE NOT NULL,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Table: Transaction Tags (Many-to-Many)
CREATE TABLE transaction_tags (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    transaction_id UUID REFERENCES transactions(id) ON DELETE CASCADE,
    tag_name TEXT NOT NULL, -- Storing tag name for consistency with existing UI logic
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Table: Loans
CREATE TABLE loans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type TEXT NOT NULL CHECK (type IN ('lent', 'borrowed')),
    person_name TEXT NOT NULL,
    principal_amount NUMERIC(15, 2) NOT NULL,
    interest_rate NUMERIC(5, 2) DEFAULT 0,
    interest_type TEXT CHECK (interest_type IN ('none', 'simple', 'compound')),
    interest_period TEXT CHECK (interest_period IN ('weekly', 'monthly', 'yearly')),
    due_date DATE,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paid', 'overdue')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Table: Loan Payments
CREATE TABLE loan_payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    loan_id UUID REFERENCES loans(id) ON DELETE CASCADE,
    amount NUMERIC(15, 2) NOT NULL,
    payment_type TEXT CHECK (payment_type IN ('juros', 'parcial', 'total')),
    payment_date TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Row Level Security (RLS) - Basic Example
-- For a personal app, we might disable RLS or use Auth ID.
-- Assuming single user for now or basic anon access for testing.
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE transaction_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE loans ENABLE ROW LEVEL SECURITY;
ALTER TABLE loan_payments ENABLE ROW LEVEL SECURITY;

-- Creating policies for anon access (Adjust for production with Auth)
CREATE POLICY "Allow anon select" ON categories FOR SELECT USING (true);
CREATE POLICY "Allow anon insert" ON categories FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anon delete" ON categories FOR DELETE USING (true);

CREATE POLICY "Allow anon select" ON tags FOR SELECT USING (true);
CREATE POLICY "Allow anon insert" ON tags FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anon delete" ON tags FOR DELETE USING (true);

CREATE POLICY "Allow anon select" ON transactions FOR SELECT USING (true);
CREATE POLICY "Allow anon insert" ON transactions FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anon update" ON transactions FOR UPDATE USING (true);
CREATE POLICY "Allow anon delete" ON transactions FOR DELETE USING (true);

CREATE POLICY "Allow anon select" ON transaction_tags FOR SELECT USING (true);
CREATE POLICY "Allow anon insert" ON transaction_tags FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anon delete" ON transaction_tags FOR DELETE USING (true);

CREATE POLICY "Allow anon select" ON loans FOR SELECT USING (true);
CREATE POLICY "Allow anon insert" ON loans FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anon update" ON loans FOR UPDATE USING (true);
CREATE POLICY "Allow anon delete" ON loans FOR DELETE USING (true);

CREATE POLICY "Allow anon select" ON loan_payments FOR SELECT USING (true);
CREATE POLICY "Allow anon insert" ON loan_payments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anon delete" ON loan_payments FOR DELETE USING (true);

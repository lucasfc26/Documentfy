-- Migration: 006 - Create payments table
-- Description: Creates the payments table for tracking contract payments

CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id UUID NOT NULL REFERENCES public.contracts(id) ON DELETE CASCADE,
  amount DECIMAL(12, 2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('paid', 'partial', 'late', 'pending')),
  due_date DATE,
  paid_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_payments_contract_id ON public.payments(contract_id);
CREATE INDEX idx_payments_status ON public.payments(status);
CREATE INDEX idx_payments_due_date ON public.payments(due_date);
CREATE INDEX idx_payments_created_at ON public.payments(created_at DESC);

-- Enable RLS
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view payments for their contracts
CREATE POLICY "Users can view payments for their contracts"
  ON public.payments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.contracts
      WHERE contracts.id = payments.contract_id
      AND contracts.user_id = auth.uid()
    )
  );

-- Policy: Users can insert payments for their contracts
CREATE POLICY "Users can insert payments for their contracts"
  ON public.payments FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.contracts
      WHERE contracts.id = contract_id
      AND contracts.user_id = auth.uid()
    )
  );

-- Policy: Users can update payments for their contracts
CREATE POLICY "Users can update payments for their contracts"
  ON public.payments FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.contracts
      WHERE contracts.id = contract_id
      AND contracts.user_id = auth.uid()
    )
  );

-- Policy: Users can delete payments for their contracts
CREATE POLICY "Users can delete payments for their contracts"
  ON public.payments FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.contracts
      WHERE contracts.id = contract_id
      AND contracts.user_id = auth.uid()
    )
  );

-- Migration: 005 - Create signatures table
-- Description: Creates the signatures table for storing contract signatures

CREATE TABLE public.signatures (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id UUID NOT NULL REFERENCES public.contracts(id) ON DELETE CASCADE,
  signer_type TEXT NOT NULL CHECK (signer_type IN ('contractor', 'client')),
  signer_name TEXT NOT NULL,
  signature_image_url TEXT NOT NULL,
  signed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_signatures_contract_id ON public.signatures(contract_id);
CREATE INDEX idx_signatures_signer_type ON public.signatures(signer_type);
CREATE INDEX idx_signatures_signed_at ON public.signatures(signed_at DESC);

-- Enable RLS
ALTER TABLE public.signatures ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view signatures for their contracts
CREATE POLICY "Users can view signatures for their contracts"
  ON public.signatures FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.contracts
      WHERE contracts.id = signatures.contract_id
      AND contracts.user_id = auth.uid()
    )
  );

-- Policy: Users can insert signatures for their contracts
CREATE POLICY "Users can insert signatures for their contracts"
  ON public.signatures FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.contracts
      WHERE contracts.id = contract_id
      AND contracts.user_id = auth.uid()
    )
  );

-- Policy: Users can delete signatures for their contracts
CREATE POLICY "Users can delete signatures for their contracts"
  ON public.signatures FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.contracts
      WHERE contracts.id = contract_id
      AND contracts.user_id = auth.uid()
    )
  );

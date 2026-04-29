-- Migration: 003 - Create contract_versions table
-- Description: Creates the contract_versions table for version control of contracts

CREATE TABLE public.contract_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id UUID NOT NULL,
  version_number INTEGER NOT NULL,
  content TEXT NOT NULL,
  change_description TEXT,
  created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT fk_contract_versions_contract FOREIGN KEY (contract_id) 
    REFERENCES public.contracts(id) ON DELETE CASCADE,
  UNIQUE(contract_id, version_number)
);

-- Create indexes
CREATE INDEX idx_contract_versions_contract_id ON public.contract_versions(contract_id);
CREATE INDEX idx_contract_versions_created_by ON public.contract_versions(created_by);

-- Enable RLS
ALTER TABLE public.contract_versions ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view versions of contracts they own
CREATE POLICY "Users can view their contract versions"
  ON public.contract_versions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.contracts
      WHERE contracts.id = contract_versions.contract_id
      AND contracts.user_id = auth.uid()
    )
  );

-- Criar tabela de documentos gerados
CREATE TABLE IF NOT EXISTS generated_documents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  template_id UUID NOT NULL REFERENCES contract_templates(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  filename TEXT NOT NULL,
  file_path TEXT NOT NULL UNIQUE,
  file_url TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para performance
CREATE INDEX idx_generated_documents_user_id ON generated_documents(user_id);
CREATE INDEX idx_generated_documents_template_id ON generated_documents(template_id);
CREATE INDEX idx_generated_documents_created_at ON generated_documents(created_at);

-- RLS (Row Level Security)
ALTER TABLE generated_documents ENABLE ROW LEVEL SECURITY;

-- Política: Usuários podem ver seus próprios documentos
CREATE POLICY "Users can view their own documents"
  ON generated_documents
  FOR SELECT
  USING (auth.uid() = user_id);

-- Política: Usuários podem criar documentos
CREATE POLICY "Users can create documents"
  ON generated_documents
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Política: Usuários podem deletar seus próprios documentos
CREATE POLICY "Users can delete their own documents"
  ON generated_documents
  FOR DELETE
  USING (auth.uid() = user_id);

-- Comentários
COMMENT ON TABLE generated_documents IS 'Armazena metadados de documentos PDF gerados a partir de templates';
COMMENT ON COLUMN generated_documents.metadata IS 'Dados utilizados para gerar o documento';

/**
 * Tipos relacionados a Templates e Documentos
 */

export interface Template {
  id: string;
  user_id: string;
  title: string;
  content: string;
  variables: string[];
  created_at: string;
  updated_at: string;
  description?: string;
  category?: string;
  tags?: string[];
}

export interface TemplateData {
  [key: string]: string | number | boolean | null | undefined;
}

export interface TemplateRenderResult {
  success: boolean;
  html?: string;
  error?: string;
  missingVariables?: string[];
}

export interface DocumentGenerationRequest {
  templateId: string;
  data: TemplateData;
  filename?: string;
  metadata?: DocumentMetadata;
}

export interface DocumentGenerationResult {
  success: boolean;
  html?: string;
  pdfBlob?: Blob;
  url?: string;
  error?: string;
  timestamp?: string;
}

export interface DocumentMetadata {
  id?: string;
  templateId: string;
  templateTitle?: string;
  filename: string;
  generatedAt: string;
  dataUsed: TemplateData;
  variables: string[];
  contentHash?: string;
  userId?: string;
}

export interface DocumentHistory {
  id: string;
  template_id: string;
  template_title: string;
  generated_at: string;
  filename: string;
  data_used: TemplateData;
  variables: string[];
  pdf_url?: string;
  created_at: string;
}

export interface TemplateValidationError {
  field: string;
  message: string;
  variables?: string[];
}

export interface TemplateValidationResult {
  isValid: boolean;
  errors: TemplateValidationError[];
}

/**
 * Estados possíveis de um template
 */
export enum TemplateStatus {
  DRAFT = "draft",
  ACTIVE = "active",
  ARCHIVED = "archived",
  DELETED = "deleted",
}

/**
 * Categorias de templates
 */
export enum TemplateCategory {
  CONTRACT = "contrato",
  SERVICE_AGREEMENT = "acordo_servico",
  INVOICE = "fatura",
  NDA = "nda",
  PROPOSAL = "proposta",
  OTHER = "outro",
}

/**
 * Resultado da renderização com variáveis mapeadas
 */
export interface TemplateRenderWithMapping {
  html: string;
  usedVariables: Map<string, string | number | boolean | null | undefined>;
  missingVariables: string[];
  timestamp: string;
}

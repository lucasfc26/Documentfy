export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      clients: {
        Row: {
          id: string
          user_id: string
          name: string
          email: string | null
          phone: string | null
          company: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          email?: string | null
          phone?: string | null
          company?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          email?: string | null
          phone?: string | null
          company?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      contracts: {
        Row: {
          id: string
          user_id: string
          client_id: string
          template_id: string | null
          title: string
          description: string | null
          content: string
          value: number
          status: 'pending' | 'active' | 'finalized' | 'cancelled' | 'revision'
          start_date: string | null
          end_date: string | null
          tags: string[] | null
          public_hash: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          client_id: string
          template_id?: string | null
          title: string
          description?: string | null
          content: string
          value: number
          status?: 'pending' | 'active' | 'finalized' | 'cancelled' | 'revision'
          start_date?: string | null
          end_date?: string | null
          tags?: string[] | null
          public_hash: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          client_id?: string
          template_id?: string | null
          title?: string
          description?: string | null
          content?: string
          value?: number
          status?: 'pending' | 'active' | 'finalized' | 'cancelled' | 'revision'
          start_date?: string | null
          end_date?: string | null
          tags?: string[] | null
          public_hash?: string
          created_at?: string
          updated_at?: string
        }
      }
      contract_templates: {
        Row: {
          id: string
          user_id: string
          title: string
          content: string
          variables: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          content: string
          variables: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          content?: string
          variables?: string[]
          created_at?: string
          updated_at?: string
        }
      }
      signatures: {
        Row: {
          id: string
          contract_id: string
          signer_type: 'contractor' | 'client'
          signer_name: string
          signature_image_url: string
          signed_at: string
        }
        Insert: {
          id?: string
          contract_id: string
          signer_type: 'contractor' | 'client'
          signer_name: string
          signature_image_url: string
          signed_at?: string
        }
        Update: {
          id?: string
          contract_id?: string
          signer_type?: 'contractor' | 'client'
          signer_name?: string
          signature_image_url?: string
          signed_at?: string
        }
      }
      payments: {
        Row: {
          id: string
          contract_id: string
          amount: number
          status: 'paid' | 'partial' | 'late' | 'pending'
          due_date: string | null
          paid_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          contract_id: string
          amount: number
          status?: 'paid' | 'partial' | 'late' | 'pending'
          due_date?: string | null
          paid_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          contract_id?: string
          amount?: number
          status?: 'paid' | 'partial' | 'late' | 'pending'
          due_date?: string | null
          paid_at?: string | null
          created_at?: string
        }
      }
      events: {
        Row: {
          id: string
          user_id: string
          contract_id: string | null
          title: string
          description: string | null
          event_type: 'meeting' | 'deadline' | 'start' | 'other'
          start_at: string
          end_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          contract_id?: string | null
          title: string
          description?: string | null
          event_type?: 'meeting' | 'deadline' | 'start' | 'other'
          start_at: string
          end_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          contract_id?: string | null
          title?: string
          description?: string | null
          event_type?: 'meeting' | 'deadline' | 'start' | 'other'
          start_at?: string
          end_at?: string | null
          created_at?: string
        }
      }
    }
  }
}

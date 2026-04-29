import { Database } from './database';

export type Client = Database['public']['Tables']['clients']['Row'];
export type Contract = Database['public']['Tables']['contracts']['Row'];
export type ContractTemplate = Database['public']['Tables']['contract_templates']['Row'];
export type Signature = Database['public']['Tables']['signatures']['Row'];
export type Payment = Database['public']['Tables']['payments']['Row'];
export type Event = Database['public']['Tables']['events']['Row'];

export type ContractStatus = Contract['status'];
export type PaymentStatus = Payment['status'];

export interface UserProfile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  default_signature_url: string | null;
  currency: string;
  date_format: string;
}

export interface DashboardStats {
  activeContracts: number;
  finalizedContracts: number;
  pendingContracts: number;
  monthlyRevenue: number;
  totalRevenue: number;
  revenueGrowth: number;
}

import { supabase } from "@/lib/supabase";
import { Contract, Client, ContractTemplate, Payment, Event } from "@/types";

export const contractService = {
  async getContracts() {
    const { data, error } = await supabase
      .from("contracts")
      .select(
        `
        *,
        client:clients(name, email),
        payments(*)
      `,
      )
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async createContract(contract: any) {
    const { data, error } = await supabase
      .from("contracts")
      .insert(contract)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateContract(id: string, updates: any) {
    const { data, error } = await supabase
      .from("contracts")
      // @ts-ignore - Type issue with Supabase update
      .update(updates as any)
      .match({ id })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteContract(id: string) {
    const { error } = await supabase.from("contracts").delete().match({ id });

    if (error) throw error;
  },

  async getContractByHash(hash: string) {
    const { data, error } = await supabase
      .from("contracts")
      .select(
        `
        *,
        client:clients(name, email),
        signatures(*)
      `,
      )
      .match({ public_hash: hash })
      .single();

    if (error) throw error;
    return data;
  },

  async saveSignature(signature: any) {
    const { data, error } = await supabase
      .from("signatures")
      .insert(signature)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};

export const clientService = {
  async getClients() {
    const { data, error } = await supabase
      .from("clients")
      .select("*")
      .order("name");

    if (error) throw error;
    return data;
  },

  async createClient(client: any) {
    const { data, error } = await supabase
      .from("clients")
      .insert(client)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};

export const templateService = {
  async getTemplates() {
    // Get current user session
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();
    if (sessionError || !session?.user) {
      console.error("[TEMPLATE] No active session:", sessionError?.message);
      throw new Error("Sessão expirada. Faça login novamente.");
    }

    const { data, error } = await supabase
      .from("contract_templates")
      .select("*")
      .eq("user_id", session.user.id)
      .order("updated_at", { ascending: false });

    if (error) {
      console.error("[TEMPLATE] Error fetching templates:", error.message);
      throw error;
    }
    return data;
  },

  async getTemplateById(id: string) {
    const { data, error } = await supabase
      .from("contract_templates")
      .select("*")
      .match({ id })
      .single();

    if (error) throw error;
    return data;
  },

  async createTemplate(template: any) {
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();
    if (sessionError || !session?.user) {
      console.error("[TEMPLATE] No active session:", sessionError?.message);
      throw new Error("Usuário não autenticado. Faça login novamente.");
    }

    console.log("[TEMPLATE] Creating template for user:", session.user.id);

    const { data, error } = await supabase
      .from("contract_templates")
      .insert({
        ...template,
        user_id: session.user.id,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.error("[TEMPLATE] Error creating template:", error.message);
      throw error;
    }
    return data;
  },

  async updateTemplate(id: string, updates: any) {
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();
    if (sessionError || !session?.user) {
      console.error("[TEMPLATE] No active session:", sessionError?.message);
      throw new Error("Usuário não autenticado. Faça login novamente.");
    }

    console.log("[TEMPLATE] Updating template:", id);

    const { data, error } = await supabase
      .from("contract_templates")
      // @ts-ignore
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      } as any)
      .match({ id, user_id: session.user.id })
      .select()
      .single();

    if (error) {
      console.error("[TEMPLATE] Error updating template:", error.message);
      throw error;
    }
    return data;
  },

  async deleteTemplate(id: string) {
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();
    if (sessionError || !session?.user) {
      console.error("[TEMPLATE] No active session:", sessionError?.message);
      throw new Error("Usuário não autenticado. Faça login novamente.");
    }

    console.log("[TEMPLATE] Deleting template:", id);

    const { error } = await supabase
      .from("contract_templates")
      .delete()
      .match({ id, user_id: session.user.id });

    if (error) {
      console.error("[TEMPLATE] Error deleting template:", error.message);
      throw error;
    }
  },

  async duplicateTemplate(id: string, newTitle?: string) {
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();
    if (sessionError || !session?.user) {
      console.error("[TEMPLATE] No active session:", sessionError?.message);
      throw new Error("Usuário não autenticado. Faça login novamente.");
    }

    const template = await this.getTemplateById(id);
    if (!template) throw new Error("Template não encontrado");

    console.log("[TEMPLATE] Duplicating template:", id);

    const { data, error } = await supabase
      .from("contract_templates")
      .insert({
        user_id: session.user.id,
        title: newTitle || `${template.title} (Cópia)`,
        content: template.content,
        variables: template.variables,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      } as any)
      .select()
      .single();

    if (error) {
      console.error("[TEMPLATE] Error duplicating template:", error.message);
      throw error;
    }
    return data;
  },
};

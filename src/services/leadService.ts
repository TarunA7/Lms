import { supabase } from '@/integrations/supabase/client';

export type LeadSource = 'website' | 'facebook_ads' | 'google_ads' | 'referral' | 'events' | 'other';
export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'lost' | 'won';

export interface Lead {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  company?: string;
  city?: string;
  state?: string;
  source: LeadSource;
  status: LeadStatus;
  score: number;
  lead_value?: number;
  last_activity_at?: string;
  is_qualified: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateLeadData {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  company?: string;
  city?: string;
  state?: string;
  source: LeadSource;
  status?: LeadStatus;
  score?: number;
  lead_value?: number;
  last_activity_at?: string;
  is_qualified?: boolean;
}

export interface UpdateLeadData extends Partial<CreateLeadData> {}

export interface LeadFilters {
  email?: string;
  company?: string;
  city?: string;
  status?: LeadStatus[];
  source?: LeadSource[];
  score_min?: number;
  score_max?: number;
  lead_value_min?: number;
  lead_value_max?: number;
  created_after?: string;
  created_before?: string;
  last_activity_after?: string;
  last_activity_before?: string;
  is_qualified?: boolean;
}

export interface PaginatedLeadsResponse {
  data: Lead[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export const leadService = {
  async getLeads(
    page = 1,
    limit = 20,
    filters: LeadFilters = {}
  ): Promise<PaginatedLeadsResponse> {
    let query = supabase
      .from('leads')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false });

    // Apply filters
    if (filters.email) {
      query = query.ilike('email', `%${filters.email}%`);
    }
    if (filters.company) {
      query = query.ilike('company', `%${filters.company}%`);
    }
    if (filters.city) {
      query = query.ilike('city', `%${filters.city}%`);
    }
    if (filters.status && filters.status.length > 0) {
      query = query.in('status', filters.status);
    }
    if (filters.source && filters.source.length > 0) {
      query = query.in('source', filters.source);
    }
    if (filters.score_min !== undefined) {
      query = query.gte('score', filters.score_min);
    }
    if (filters.score_max !== undefined) {
      query = query.lte('score', filters.score_max);
    }
    if (filters.lead_value_min !== undefined) {
      query = query.gte('lead_value', filters.lead_value_min);
    }
    if (filters.lead_value_max !== undefined) {
      query = query.lte('lead_value', filters.lead_value_max);
    }
    if (filters.created_after) {
      query = query.gte('created_at', filters.created_after);
    }
    if (filters.created_before) {
      query = query.lte('created_at', filters.created_before);
    }
    if (filters.last_activity_after) {
      query = query.gte('last_activity_at', filters.last_activity_after);
    }
    if (filters.last_activity_before) {
      query = query.lte('last_activity_at', filters.last_activity_before);
    }
    if (filters.is_qualified !== undefined) {
      query = query.eq('is_qualified', filters.is_qualified);
    }

    // Apply pagination
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);

    const { data, count, error } = await query;

    if (error) {
      throw new Error(`Failed to fetch leads: ${error.message}`);
    }

    const total = count || 0;
    const totalPages = Math.ceil(total / limit);

    return {
      data: (data || []) as Lead[],
      page,
      limit,
      total,
      totalPages,
    };
  },

  async getLead(id: string): Promise<Lead> {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(`Failed to fetch lead: ${error.message}`);
    }

    return data as Lead;
  },

  async createLead(leadData: CreateLeadData): Promise<Lead> {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User must be authenticated to create leads');
    }

    const { data, error } = await supabase
      .from('leads')
      .insert([{ ...leadData, user_id: user.id }])
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create lead: ${error.message}`);
    }

    return data as Lead;
  },

  async updateLead(id: string, leadData: UpdateLeadData): Promise<Lead> {
    const { data, error } = await supabase
      .from('leads')
      .update(leadData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to update lead: ${error.message}`);
    }

    return data as Lead;
  },

  async deleteLead(id: string): Promise<void> {
    const { error } = await supabase
      .from('leads')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(`Failed to delete lead: ${error.message}`);
    }
  },
};
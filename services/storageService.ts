import { Lead } from '../types';

const STORAGE_KEY = 'hometown_leads';

export const getLeads = (): Lead[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveLead = (lead: Omit<Lead, 'id' | 'createdAt' | 'status'>): Lead => {
  const leads = getLeads();
  const newLead: Lead = {
    ...lead,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    status: 'new',
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([newLead, ...leads]));
  return newLead;
};

export const updateLeadStatus = (id: string, status: Lead['status']): void => {
  const leads = getLeads();
  const updated = leads.map(l => l.id === id ? { ...l, status } : l);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const deleteLead = (id: string): void => {
  const leads = getLeads();
  const filtered = leads.filter(l => l.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const saveLeadAnalysis = (id: string, analysis: string): void => {
  const leads = getLeads();
  const updated = leads.map(l => l.id === id ? { ...l, aiAnalysis: analysis } : l);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

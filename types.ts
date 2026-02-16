import React from 'react';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  fromLocation: string;
  toLocation: string;
  moveDate: string;
  itemsList: string;
  status: 'new' | 'contacted' | 'completed';
  createdAt: number;
  aiAnalysis?: string; // Analysis result from Gemini
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}
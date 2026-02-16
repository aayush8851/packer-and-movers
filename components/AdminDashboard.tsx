import React, { useEffect, useState } from 'react';
import { getLeads, updateLeadStatus, deleteLead, saveLeadAnalysis } from '../services/storageService';
import { analyzeInventory } from '../services/geminiService';
import { Lead } from '../types';
import { Trash2, Phone, MapPin, Package, CheckCircle, Clock, Sparkles, Loader2, LogOut } from 'lucide-react';

interface AdminDashboardProps {
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);

  useEffect(() => {
    refreshLeads();
  }, []);

  const refreshLeads = () => {
    setLeads(getLeads());
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this lead?')) {
      deleteLead(id);
      refreshLeads();
    }
  };

  const handleStatusChange = (id: string, newStatus: Lead['status']) => {
    updateLeadStatus(id, newStatus);
    refreshLeads();
  };

  const handleAnalyze = async (lead: Lead) => {
    setAnalyzingId(lead.id);
    const result = await analyzeInventory(lead.itemsList, lead.fromLocation, lead.toLocation);
    saveLeadAnalysis(lead.id, result);
    setAnalyzingId(null);
    refreshLeads();
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow-sm">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-500">Manage your moving inquiries</p>
          </div>
          <button 
            onClick={onLogout}
            className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium px-4 py-2 rounded-lg hover:bg-red-50 transition"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>

        {leads.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
            <Package className="h-16 w-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-slate-600">No inquiries yet</h3>
            <p className="text-slate-400">Waiting for customers to fill the form.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {leads.map((lead) => (
              <div key={lead.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 flex items-center">
                        {lead.name}
                        {lead.status === 'new' && (
                          <span className="ml-3 px-2 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 rounded-full uppercase tracking-wide">New</span>
                        )}
                        {lead.status === 'completed' && (
                          <span className="ml-3 px-2 py-0.5 text-xs font-bold bg-green-100 text-green-700 rounded-full uppercase tracking-wide">Done</span>
                        )}
                      </h3>
                      <div className="flex items-center text-slate-500 mt-1 space-x-4">
                        <span className="flex items-center text-sm"><Phone className="h-4 w-4 mr-1" /> {lead.phone}</span>
                        <span className="flex items-center text-sm"><Clock className="h-4 w-4 mr-1" /> {new Date(lead.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 mt-4 md:mt-0">
                      <select 
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value as Lead['status'])}
                        className="text-sm border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="completed">Completed</option>
                      </select>
                      <button
                        onClick={() => handleDelete(lead.id)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                        title="Delete Lead"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-lg">
                    <div className="space-y-3">
                      <div className="flex items-start">
                        <MapPin className="h-5 w-5 text-blue-500 mt-0.5 mr-2 shrink-0" />
                        <div>
                          <p className="text-xs text-slate-500 font-semibold uppercase">Route</p>
                          <p className="text-slate-800 font-medium">{lead.fromLocation} <span className="text-slate-400 mx-1">→</span> {lead.toLocation}</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <Clock className="h-5 w-5 text-orange-500 mt-0.5 mr-2 shrink-0" />
                        <div>
                          <p className="text-xs text-slate-500 font-semibold uppercase">Move Date</p>
                          <p className="text-slate-800">{new Date(lead.moveDate).toDateString()}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-xs text-slate-500 font-semibold uppercase mb-1">Items List</p>
                      <p className="text-slate-700 bg-white p-3 rounded border border-slate-200 text-sm whitespace-pre-wrap">{lead.itemsList}</p>
                    </div>
                  </div>

                  {/* AI Analysis Section */}
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    {lead.aiAnalysis ? (
                      <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <Sparkles className="h-5 w-5 text-indigo-600 mr-2" />
                          <h4 className="font-bold text-indigo-900 text-sm">AI Move Analysis</h4>
                        </div>
                        <div className="text-sm text-indigo-800 whitespace-pre-line leading-relaxed">
                          {lead.aiAnalysis}
                        </div>
                        <button 
                          onClick={() => handleAnalyze(lead)}
                          className="mt-3 text-xs font-semibold text-indigo-600 hover:text-indigo-800 hover:underline"
                        >
                          Re-analyze
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleAnalyze(lead)}
                        disabled={analyzingId === lead.id}
                        className="flex items-center space-x-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg transition disabled:opacity-70"
                      >
                        {analyzingId === lead.id ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Analyzing...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4" />
                            <span>Analyze with AI</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

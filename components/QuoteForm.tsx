import React, { useState } from 'react';
import { saveLead } from '../services/storageService';
import { Truck, MapPin, Calendar, Package } from 'lucide-react';

interface QuoteFormProps {
  onSuccess: () => void;
}

const QuoteForm: React.FC<QuoteFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    fromLocation: '',
    toLocation: '',
    moveDate: '',
    itemsList: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate network delay for better UX
    setTimeout(() => {
      saveLead(formData);
      setLoading(false);
      onSuccess();
      setFormData({
        name: '',
        phone: '',
        fromLocation: '',
        toLocation: '',
        moveDate: '',
        itemsList: ''
      });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
      <div className="mb-6 text-center">
        <h3 className="text-2xl font-bold text-slate-800">Get a Free Quote</h3>
        <p className="text-slate-500 mt-2">Fill the details below and we will contact you shortly.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
            <input
              required
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone / WhatsApp</label>
            <input
              required
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="7827241982"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <label className="block text-sm font-medium text-slate-700 mb-1">Moving From</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
              <input
                required
                name="fromLocation"
                type="text"
                value={formData.fromLocation}
                onChange={handleChange}
                placeholder="Current City/Area"
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>
          </div>
          <div className="relative">
            <label className="block text-sm font-medium text-slate-700 mb-1">Moving To</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
              <input
                required
                name="toLocation"
                type="text"
                value={formData.toLocation}
                onChange={handleChange}
                placeholder="Destination City/Area"
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Moving Date</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
            <input
              required
              name="moveDate"
              type="date"
              value={formData.moveDate}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Items List (Brief)</label>
          <div className="relative">
            <Package className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <textarea
              required
              name="itemsList"
              value={formData.itemsList}
              onChange={handleChange}
              rows={3}
              placeholder="e.g. 1 Bed, 1 Sofa, 10 Cartons, Fridge, Washing Machine..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02] flex items-center justify-center space-x-2 shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span>Sending...</span>
          ) : (
            <>
              <Truck className="h-5 w-5" />
              <span>Submit Request</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default QuoteForm;

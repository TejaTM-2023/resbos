import React, { useState, useEffect } from 'react';
import { INVENTORY_DATA } from '../constants';
import { predictInventoryNeeds } from '../services/geminiService';
import { AlertTriangle, CheckCircle, BrainCircuit } from 'lucide-react';

export const Inventory: React.FC = () => {
  const [prediction, setPrediction] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    const result = await predictInventoryNeeds(INVENTORY_DATA);
    setPrediction(result);
    setLoading(false);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
           <h2 className="text-2xl font-bold text-slate-900">Inventory Status</h2>
           <p className="text-slate-500">Real-time stock tracking and AI-powered procurement.</p>
        </div>
        
        <button 
          onClick={handlePredict}
          disabled={loading}
          className="flex items-center space-x-2 bg-violet-600 hover:bg-violet-700 text-white px-5 py-2.5 rounded-lg shadow-md transition-all disabled:opacity-70"
        >
          {loading ? (
             <span className="animate-spin mr-2">⟳</span>
          ) : (
            <BrainCircuit size={18} />
          )}
          <span>{loading ? 'Predicting...' : 'AI Stock Forecast'}</span>
        </button>
      </div>

      {prediction && (
        <div className="bg-violet-50 border border-violet-100 rounded-xl p-5 flex items-start space-x-4 animate-fade-in">
          <div className="p-2 bg-violet-100 rounded-lg text-violet-600 shrink-0">
            <BrainCircuit size={24} />
          </div>
          <div>
            <h4 className="font-bold text-violet-900 mb-1">AI Procurement Advice</h4>
            <p className="text-violet-800 leading-relaxed">{prediction}</p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Item Name</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Category</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-sm">In Stock</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Status</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Last Updated</th>
              <th className="px-6 py-4 text-right font-semibold text-slate-600 text-sm">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {INVENTORY_DATA.map((item) => {
              const isLow = item.quantity <= item.threshold;
              return (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{item.name}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-semibold">{item.category}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-700">
                    {item.quantity} <span className="text-slate-400 text-xs">{item.unit}</span>
                  </td>
                  <td className="px-6 py-4">
                    {isLow ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        <AlertTriangle size={12} className="mr-1" /> Low Stock
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <CheckCircle size={12} className="mr-1" /> Healthy
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-sm">{item.lastUpdated}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-brand-600 hover:text-brand-800 font-medium text-sm">Update</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

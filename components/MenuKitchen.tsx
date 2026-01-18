import React, { useState } from 'react';
import { MENU_ITEMS, CATEGORIES } from '../constants';
import { Search, Plus, Minus, Power, AlertTriangle, UtensilsCrossed, Edit } from 'lucide-react';

interface KitchenItemState {
  id: string;
  stock: number; // Daily portions available
  isAvailable: boolean;
}

export const MenuKitchen: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Initialize local state for stock management (simulating a database fetch)
  const [itemStates, setItemStates] = useState<Record<string, KitchenItemState>>(() => {
    const states: Record<string, KitchenItemState> = {};
    MENU_ITEMS.forEach(item => {
      states[item.id] = {
        id: item.id,
        stock: Math.floor(Math.random() * 50) + 10, // Mock initial stock
        isAvailable: true
      };
    });
    return states;
  });

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const updateStock = (id: string, delta: number) => {
    setItemStates(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        stock: Math.max(0, prev[id].stock + delta)
      }
    }));
  };

  const toggleAvailability = (id: string) => {
    setItemStates(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        isAvailable: !prev[id].isAvailable
      }
    }));
  };

  return (
    <div className="p-8 max-w-7xl mx-auto h-[calc(100vh-64px)] flex flex-col">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
           <h2 className="text-2xl font-bold text-slate-900">Menu & Kitchen Operations</h2>
           <p className="text-slate-500">Manage daily stock limits and item availability.</p>
        </div>
        
        <div className="flex space-x-3 w-full md:w-auto">
            <button className="flex items-center px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20">
                <Plus size={18} className="mr-2" /> Add New Item
            </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search menu items..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
        <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all border ${
                  activeCategory === cat 
                    ? 'bg-brand-50 text-brand-700 border-brand-200' 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300'
                }`}
              >
                {cat}
              </button>
            ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 overflow-y-auto pb-20 pr-2">
        {filteredItems.map(item => {
            const state = itemStates[item.id];
            const isLowStock = state.stock < 10 && state.isAvailable;
            
            return (
                <div key={item.id} className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden group ${
                    !state.isAvailable ? 'border-slate-200 opacity-75 grayscale' : 
                    isLowStock ? 'border-orange-200 shadow-orange-100 shadow-md' : 'border-slate-200 hover:shadow-md hover:border-brand-300'
                }`}>
                    {/* Image Area */}
                    <div className="h-40 w-full relative bg-slate-100">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        <div className="absolute top-3 right-3 flex space-x-2">
                             <button className="p-2 bg-white/90 backdrop-blur rounded-full text-slate-600 hover:text-brand-600 shadow-sm transition-colors">
                                <Edit size={14} />
                             </button>
                        </div>
                        {/* Status Badge */}
                        <div className="absolute bottom-3 left-3">
                             <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                                 !state.isAvailable ? 'bg-slate-800 text-white' :
                                 isLowStock ? 'bg-orange-500 text-white' :
                                 'bg-emerald-500 text-white'
                             }`}>
                                 {!state.isAvailable ? 'UNAVAILABLE' : isLowStock ? 'LOW STOCK' : 'AVAILABLE'}
                             </span>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="font-bold text-slate-900 text-lg leading-tight">{item.name}</h3>
                                <p className="text-slate-500 text-sm">{item.category}</p>
                            </div>
                            <div className={`w-3 h-3 rounded-full mt-1.5 ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} title={item.isVeg ? 'Veg' : 'Non-Veg'}></div>
                        </div>

                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                            <div className="flex items-center space-x-3">
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Live Stock</span>
                                    <div className="flex items-center space-x-2 mt-1">
                                        <button 
                                            onClick={() => updateStock(item.id, -1)}
                                            disabled={!state.isAvailable || state.stock <= 0}
                                            className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 disabled:opacity-50 transition-colors"
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className={`font-bold text-lg w-8 text-center ${state.stock < 5 ? 'text-red-500' : 'text-slate-800'}`}>
                                            {state.stock}
                                        </span>
                                        <button 
                                            onClick={() => updateStock(item.id, 1)}
                                            disabled={!state.isAvailable}
                                            className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 disabled:opacity-50 transition-colors"
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => toggleAvailability(item.id)}
                                className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all ${
                                    state.isAvailable 
                                    ? 'bg-emerald-50 text-emerald-600 hover:bg-red-50 hover:text-red-600' 
                                    : 'bg-slate-100 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600'
                                }`}
                                title="Toggle Availability"
                            >
                                <Power size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            );
        })}
      </div>
    </div>
  );
};

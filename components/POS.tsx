import React, { useState, useMemo } from 'react';
import { MENU_ITEMS, CATEGORIES } from '../constants';
import { MenuItem, CartItem, PaymentMethod } from '../types';
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, Smartphone, Printer, Clock, RotateCcw, X, Hash } from 'lucide-react';

interface HeldOrder {
  id: string;
  items: CartItem[];
  timestamp: Date;
  total: number;
  tableId: string;
}

export const POS: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showPayment, setShowPayment] = useState(false);
  const [tableId, setTableId] = useState('01'); // Default table
  
  // Held Orders State
  const [heldOrders, setHeldOrders] = useState<HeldOrder[]>([]);
  const [showHeldList, setShowHeldList] = useState(false);

  // Filter Items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Cart Logic
  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(i => i.quantity > 0));
  };

  const totals = useMemo(() => {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05; // 5% GST
    const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    return { subtotal, tax, total: subtotal + tax, itemCount };
  }, [cart]);

  // Hold Order Logic
  const handleHoldOrder = () => {
    if (cart.length === 0) return;
    
    const newOrder: HeldOrder = {
      id: Date.now().toString(),
      items: [...cart],
      timestamp: new Date(),
      total: totals.total,
      tableId: `Table ${tableId}` 
    };

    setHeldOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setTableId('01'); // Reset to default
  };

  const handleRecallOrder = (order: HeldOrder) => {
    // Optional: Check if current cart has items and prompt user (skipping for this demo)
    setCart(order.items);
    // Extract table number from string "Table 05" -> "05"
    const tId = order.tableId.replace('Table ', '');
    setTableId(tId);
    setHeldOrders(prev => prev.filter(o => o.id !== order.id));
    setShowHeldList(false);
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden relative">
      
      {/* Held Orders Modal Overlay */}
      {showHeldList && (
        <div className="absolute inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-lg text-slate-800 flex items-center">
                <Clock size={20} className="mr-2 text-brand-600" />
                Held Orders
              </h3>
              <button 
                onClick={() => setShowHeldList(false)} 
                className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>
            <div className="overflow-y-auto p-4 space-y-3 bg-slate-50/50">
              {heldOrders.length === 0 ? (
                <div className="text-center py-12 flex flex-col items-center">
                   <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-3">
                     <Clock size={32} className="text-slate-300" />
                   </div>
                   <p className="text-slate-500 font-medium">No held orders found</p>
                </div>
              ) : (
                heldOrders.map(order => (
                  <div key={order.id} className="border border-slate-200 rounded-xl p-4 hover:border-brand-300 transition-all bg-white shadow-sm hover:shadow-md flex justify-between items-center group">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-bold text-slate-800">{order.tableId}</span>
                        <span className="text-xs font-medium px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full">
                          {order.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 font-medium">
                        {order.items.reduce((acc, i) => acc + i.quantity, 0)} items • <span className="text-slate-900 font-bold">₹{order.total.toFixed(2)}</span>
                      </p>
                    </div>
                    <button 
                      onClick={() => handleRecallOrder(order)}
                      className="px-4 py-2 bg-brand-50 text-brand-600 font-semibold rounded-lg hover:bg-brand-600 hover:text-white transition-all flex items-center text-sm shadow-sm"
                    >
                      <RotateCcw size={16} className="mr-2" />
                      Resume
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Left: Menu & Categories */}
      <div className="flex-1 flex flex-col border-r border-slate-200 bg-slate-50">
        {/* Search & Categories */}
        <div className="p-4 bg-white border-b border-slate-200 shadow-sm z-10">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search menu items or codes..."
              className="w-full pl-10 pr-4 py-3 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-brand-500 outline-none text-slate-800 placeholder-slate-500 font-medium transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all border ${
                  activeCategory === cat 
                    ? 'bg-brand-600 text-white border-brand-600 shadow-lg shadow-brand-500/20' 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300 hover:text-brand-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredItems.map(item => (
              <div 
                key={item.id}
                onClick={() => addToCart(item)}
                className="bg-white rounded-2xl p-3 shadow-sm border border-slate-100 cursor-pointer hover:shadow-md hover:border-brand-400 transition-all group flex flex-col h-full"
              >
                <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-slate-100">
                   <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                   <div className={`absolute top-2 right-2 w-3 h-3 rounded-full border border-white shadow-sm ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`}></div>
                </div>
                <h3 className="font-bold text-slate-800 leading-tight mb-1">{item.name}</h3>
                <div className="mt-auto pt-2 flex items-center justify-between">
                  <span className="text-slate-500 text-sm font-medium">₹{item.price}</span>
                  <div className="w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus size={18} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Cart */}
      <div className="w-96 bg-white flex flex-col shadow-xl z-20 h-full relative">
        {/* Cart Header */}
        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white shrink-0">
          <h2 className="font-bold text-lg text-slate-800">Current Order</h2>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setShowHeldList(true)}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                heldOrders.length > 0 
                  ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' 
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              <Clock size={14} />
              <span>{heldOrders.length} Held</span>
            </button>
            <div className="flex items-center bg-brand-50 text-brand-700 px-3 py-1.5 rounded-lg border border-brand-100">
               <span className="text-xs font-bold uppercase tracking-wide mr-1">Table</span>
               <input 
                 type="text" 
                 className="bg-transparent w-8 text-xs font-bold uppercase tracking-wide outline-none text-center border-b border-brand-300 focus:border-brand-600"
                 value={tableId}
                 onChange={(e) => setTableId(e.target.value)}
                 maxLength={3}
               />
            </div>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <Plus size={24} className="opacity-50" />
              </div>
              <p className="font-medium">Start adding items</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex items-center justify-between group">
                <div className="flex-1">
                  <div className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-2 ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <p className="font-semibold text-slate-800">{item.name}</p>
                  </div>
                  <p className="text-xs text-slate-400 pl-4">₹{item.price} x {item.quantity}</p>
                </div>
                <div className="flex items-center space-x-3">
                   <div className="flex items-center bg-slate-50 rounded-lg border border-slate-200">
                     <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-white rounded-md text-slate-500 transition-colors">
                       <Minus size={14} />
                     </button>
                     <span className="w-6 text-center text-sm font-bold text-slate-700">{item.quantity}</span>
                     <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-white rounded-md text-slate-500 transition-colors">
                       <Plus size={14} />
                     </button>
                   </div>
                   <p className="font-bold text-slate-800 w-12 text-right">₹{item.price * item.quantity}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Summary & Actions */}
        <div className="p-5 bg-slate-50 border-t border-slate-200 shrink-0">
          <div className="space-y-2 mb-6">
            <div className="flex justify-between text-slate-500 text-sm">
              <span>Items</span>
              <span>{totals.itemCount}</span>
            </div>
            <div className="flex justify-between text-slate-500 text-sm">
              <span>Subtotal</span>
              <span>₹{totals.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-500 text-sm">
              <span>GST (5%)</span>
              <span>₹{totals.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-900 font-bold text-xl pt-2 border-t border-slate-200">
              <span>Total</span>
              <span>₹{totals.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-3">
             <button 
               onClick={handleHoldOrder}
               disabled={cart.length === 0}
               className="flex items-center justify-center py-3 border border-slate-200 rounded-xl font-semibold text-slate-600 hover:bg-white hover:border-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
             >
               Hold
             </button>
             <button onClick={() => setCart([])} className="flex items-center justify-center py-3 border border-red-200 bg-red-50 rounded-xl font-semibold text-red-600 hover:bg-red-100 transition-colors">
               <Trash2 size={18} />
             </button>
          </div>

          <button 
            disabled={cart.length === 0}
            className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-brand-500/30 transition-all flex items-center justify-center"
          >
            <span>Charge ₹{totals.total.toFixed(2)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
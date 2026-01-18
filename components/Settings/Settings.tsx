import React, { useState } from 'react';
import { 
  Building2, Users, Receipt, UtensilsCrossed, BarChart3, 
  BrainCircuit, CreditCard, Shield, Sliders, Upload, Save,
  Plus
} from 'lucide-react';

const SettingsSection = ({ title, description, children }: any) => (
  <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-6 shadow-sm">
    <div className="mb-6 border-b border-slate-100 pb-4">
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-500">{description}</p>
    </div>
    {children}
  </div>
);

const Toggle = ({ label, description, checked, onChange }: any) => (
  <div className="flex items-center justify-between py-4">
    <div>
      <p className="font-medium text-slate-800">{label}</p>
      <p className="text-sm text-slate-500">{description}</p>
    </div>
    <button 
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${checked ? 'bg-brand-600' : 'bg-slate-300'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  </div>
);

export const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');

  // Mock states for demonstration
  const [aiConfig, setAiConfig] = useState({
    salesForecasting: true,
    autoStock: false,
    chatbot: true,
    fraudDetection: true
  });

  const [generalConfig, setGeneralConfig] = useState({
    name: 'Spicy Spoon Restaurant',
    email: 'contact@spicyspoon.com',
    phone: '+91 98765 00000',
    currency: 'INR',
    taxId: 'GSTIN12345ABCDE'
  });

  const renderContent = () => {
    switch(activeTab) {
      case 'general':
        return (
          <div className="space-y-6 animate-fade-in">
            <SettingsSection title="Business Profile" description="Manage your restaurant's identity and basic information.">
              <div className="flex items-start space-x-6">
                <div className="w-24 h-24 rounded-xl bg-slate-100 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-50 hover:border-brand-400 hover:text-brand-500 transition-all">
                  <Upload size={24} className="mb-1" />
                  <span className="text-xs font-semibold">Upload Logo</span>
                </div>
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">Business Name</label>
                    <input type="text" value={generalConfig.name} onChange={(e) => setGeneralConfig({...generalConfig, name: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">Tax ID / GSTIN</label>
                    <input type="text" value={generalConfig.taxId} onChange={(e) => setGeneralConfig({...generalConfig, taxId: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                  </div>
                   <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">Support Email</label>
                    <input type="email" value={generalConfig.email} onChange={(e) => setGeneralConfig({...generalConfig, email: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">Contact Number</label>
                    <input type="text" value={generalConfig.phone} onChange={(e) => setGeneralConfig({...generalConfig, phone: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                  </div>
                </div>
              </div>
            </SettingsSection>

            <SettingsSection title="Regional Settings" description="Set your local currency and timezone preferences.">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">Currency</label>
                    <select className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none bg-white">
                        <option value="INR">Indian Rupee (INR)</option>
                        <option value="USD">US Dollar (USD)</option>
                        <option value="EUR">Euro (EUR)</option>
                    </select>
                  </div>
                   <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">Timezone</label>
                    <select className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none bg-white">
                        <option>(GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi</option>
                        <option>(GMT-05:00) Eastern Time (US & Canada)</option>
                    </select>
                  </div>
               </div>
            </SettingsSection>
          </div>
        );
      
      case 'users':
        return (
           <SettingsSection title="User Management" description="Manage access roles and permissions for your staff.">
              <div className="mb-4 flex justify-between items-center">
                  <input type="text" placeholder="Search users..." className="px-4 py-2 border border-slate-200 rounded-lg w-64" />
                  <button className="flex items-center px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 font-medium text-sm">
                      <Plus size={16} className="mr-2" /> Add New User
                  </button>
              </div>
              <div className="overflow-hidden border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200">
                          <tr>
                              <th className="px-4 py-3 font-semibold text-slate-700">Name</th>
                              <th className="px-4 py-3 font-semibold text-slate-700">Role</th>
                              <th className="px-4 py-3 font-semibold text-slate-700">Status</th>
                              <th className="px-4 py-3 text-right font-semibold text-slate-700">Actions</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                          {[
                              { name: 'John Doe', role: 'Owner', status: 'Active' },
                              { name: 'Sarah Smith', role: 'Manager', status: 'Active' },
                              { name: 'Mike Johnson', role: 'Cashier', status: 'Active' },
                              { name: 'Chef Gordon', role: 'Kitchen', status: 'Active' },
                          ].map((user, idx) => (
                              <tr key={idx} className="hover:bg-slate-50">
                                  <td className="px-4 py-3 font-medium text-slate-900">{user.name}</td>
                                  <td className="px-4 py-3">
                                      <span className="px-2 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">{user.role}</span>
                                  </td>
                                  <td className="px-4 py-3">
                                      <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">Active</span>
                                  </td>
                                  <td className="px-4 py-3 text-right text-brand-600 hover:text-brand-800 cursor-pointer font-medium">Edit</td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
           </SettingsSection>
        );

      case 'ai':
        return (
          <SettingsSection title="AI & Automation" description="Configure RESBOS AI behavior to suit your business needs.">
             <div className="space-y-2 divide-y divide-slate-100">
                <Toggle 
                  label="Sales Forecasting" 
                  description="Use historical data to predict future sales trends and staffing needs."
                  checked={aiConfig.salesForecasting} 
                  onChange={(v: boolean) => setAiConfig({...aiConfig, salesForecasting: v})} 
                />
                <Toggle 
                  label="Auto-Stock Procurement" 
                  description="Allow AI to automatically draft purchase orders when stock hits low thresholds."
                  checked={aiConfig.autoStock} 
                  onChange={(v: boolean) => setAiConfig({...aiConfig, autoStock: v})} 
                />
                 <Toggle 
                  label="Fraud Detection" 
                  description="Analyze POS transactions for anomalies and suspicious patterns in real-time."
                  checked={aiConfig.fraudDetection} 
                  onChange={(v: boolean) => setAiConfig({...aiConfig, fraudDetection: v})} 
                />
                 <Toggle 
                  label="AI Chatbot Assistant" 
                  description="Enable the floating AI assistant for staff queries and quick actions."
                  checked={aiConfig.chatbot} 
                  onChange={(v: boolean) => setAiConfig({...aiConfig, chatbot: v})} 
                />
             </div>
             
             <div className="mt-6 pt-6 border-t border-slate-100">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Inventory Prediction Sensitivity</label>
                <input type="range" className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>Conservative</span>
                    <span>Balanced</span>
                    <span>Aggressive</span>
                </div>
             </div>
          </SettingsSection>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400 bg-white border border-slate-200 rounded-2xl border-dashed">
            <Sliders size={48} className="mb-4 opacity-50" />
            <h3 className="text-lg font-medium text-slate-600">Module Configuration</h3>
            <p className="text-sm">Select a category to view specific settings.</p>
          </div>
        );
    }
  };

  const navItems = [
    { id: 'general', label: 'Business Profile', icon: Building2 },
    { id: 'users', label: 'Users & Roles', icon: Users },
    { id: 'billing', label: 'Billing & POS', icon: Receipt },
    { id: 'menu', label: 'Menu & Catalog', icon: UtensilsCrossed },
    { id: 'inventory', label: 'Inventory Rules', icon: BarChart3 },
    { id: 'ai', label: 'AI & Automation', icon: BrainCircuit },
    { id: 'payments', label: 'Payments & Integrations', icon: CreditCard },
    { id: 'security', label: 'Security & Compliance', icon: Shield },
  ];

  return (
    <div className="flex h-full bg-slate-50">
      {/* Secondary Sidebar for Settings */}
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col h-full overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl font-bold text-slate-800">Settings</h2>
          <p className="text-xs text-slate-500 mt-1">Manage your enterprise configuration</p>
        </div>
        <nav className="flex-1 px-4 space-y-1 pb-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item.id 
                  ? 'bg-brand-50 text-brand-700' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Settings Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto">
          {renderContent()}
          
          <div className="mt-8 flex justify-end">
            <button className="flex items-center px-6 py-3 bg-brand-600 text-white font-bold rounded-xl hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/30">
                <Save size={20} className="mr-2" /> Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

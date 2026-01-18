import React, { ReactNode } from 'react';
import { View } from '../types';
import { APP_LOGO } from '../constants';
import { 
  LayoutDashboard, 
  Store, 
  Package, 
  ChefHat, 
  Settings, 
  LogOut,
  BellRing
} from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  currentView: View;
  onChangeView: (view: View) => void;
  onLogout: () => void;
}

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: any; 
  label: string; 
  active: boolean; 
  onClick: () => void; 
}) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
      active 
        ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/30' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    <Icon size={20} className={`${active ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
    <span className="font-medium">{label}</span>
  </button>
);

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onChangeView, onLogout }) => {
  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-dark-900 text-white flex flex-col shadow-2xl z-20">
        <div className="p-6 pb-2">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-white/5 p-1 border border-white/10">
              <img src={APP_LOGO} alt="RESBOS Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-xl font-bold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              RESBOS
            </span>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-2">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Dashboard" 
            active={currentView === View.DASHBOARD} 
            onClick={() => onChangeView(View.DASHBOARD)} 
          />
          <SidebarItem 
            icon={Store} 
            label="Billing / POS" 
            active={currentView === View.POS} 
            onClick={() => onChangeView(View.POS)} 
          />
          <SidebarItem 
            icon={Package} 
            label="Inventory" 
            active={currentView === View.INVENTORY} 
            onClick={() => onChangeView(View.INVENTORY)} 
          />
          <SidebarItem 
            icon={ChefHat} 
            label="Menu & Kitchen" 
            active={currentView === View.MENU} 
            onClick={() => onChangeView(View.MENU)} 
          />
        </nav>

        <div className="p-3 border-t border-slate-800">
          <SidebarItem 
            icon={Settings} 
            label="Settings" 
            active={currentView === View.SETTINGS} 
            onClick={() => onChangeView(View.SETTINGS)} 
          />
           <button 
             onClick={onLogout}
             className="w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:bg-slate-800 rounded-xl transition-colors mt-1"
           >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-slate-50">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-20 relative">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            {currentView === View.POS ? 'Point of Sale' : 
             currentView === View.DASHBOARD ? 'Business Overview' : 
             currentView === View.INVENTORY ? 'Inventory Management' :
             currentView === View.MENU ? 'Menu Engineering' : 'Settings'}
          </h1>
          
          <div className="flex items-center space-x-4">
            <div className="relative cursor-pointer group">
              <div className="p-2 rounded-full hover:bg-slate-100 transition-colors">
                <BellRing size={20} className="text-slate-600" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden md:block">
                <p className="text-sm font-semibold text-slate-900">John Doe</p>
                <p className="text-xs text-slate-500">Super Admin</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden border border-slate-300">
                <img src="https://i.pravatar.cc/100?img=33" alt="User" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        {/* Watermark Container - Fixed relative to the main area */}
        <div className="absolute inset-0 top-16 flex items-center justify-center pointer-events-none z-0">
          <img 
            src={APP_LOGO} 
            alt="RESBOS Logo Watermark" 
            className="w-[600px] h-[600px] object-contain opacity-[0.05] filter blur-[1px]"
          />
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
};
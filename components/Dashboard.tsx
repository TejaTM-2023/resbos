import React, { useEffect, useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import { SALES_DATA } from '../constants';
import { generateBusinessInsight } from '../services/geminiService';
import { TrendingUp, Users, DollarSign, ShoppingBag, Sparkles, ArrowRight } from 'lucide-react';

const StatCard = ({ title, value, trend, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon size={20} className="text-white" />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      <span className="text-emerald-600 font-semibold flex items-center">
        <TrendingUp size={14} className="mr-1" /> {trend}
      </span>
      <span className="text-slate-400 ml-2">vs last week</span>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  const [insight, setInsight] = useState<string>('Analyzing business data...');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate AI loading
    const fetchInsight = async () => {
      const text = await generateBusinessInsight(SALES_DATA);
      setInsight(text);
      setLoading(false);
    };
    fetchInsight();
  }, []);

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* AI Insight Banner */}
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-32 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2 text-indigo-100">
              <Sparkles size={18} />
              <span className="text-sm font-semibold uppercase tracking-wider">RESBOS AI Insight</span>
            </div>
            <p className={`text-lg md:text-xl font-medium leading-relaxed ${loading ? 'animate-pulse' : ''}`}>
              "{insight}"
            </p>
          </div>
          <button className="px-5 py-2.5 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:bg-indigo-50 transition-colors whitespace-nowrap">
            View Detailed Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value="₹ 1,40,400" 
          trend="+12.5%" 
          icon={DollarSign} 
          color="bg-brand-500" 
        />
        <StatCard 
          title="Total Orders" 
          value="495" 
          trend="+8.2%" 
          icon={ShoppingBag} 
          color="bg-orange-500" 
        />
        <StatCard 
          title="Avg. Order Value" 
          value="₹ 283" 
          trend="+2.1%" 
          icon={TrendingUp} 
          color="bg-emerald-500" 
        />
        <StatCard 
          title="Active Staff" 
          value="14" 
          trend="0%" 
          icon={Users} 
          color="bg-purple-500" 
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Sales Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800">Revenue Overview</h3>
            <select className="bg-slate-50 border border-slate-200 text-sm rounded-lg px-3 py-1 outline-none text-slate-600">
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SALES_DATA} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#0ea5e9', fontWeight: 600 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#0ea5e9" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Items / Secondary Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Top Selling Items</h3>
          <div className="space-y-4">
            {[
              { name: 'Butter Chicken', sold: 124, percent: 85 },
              { name: 'Paneer Tikka', sold: 98, percent: 65 },
              { name: 'Garlic Naan', sold: 240, percent: 92 },
              { name: 'Fresh Lime Soda', sold: 85, percent: 40 },
            ].map((item, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="flex justify-between text-sm font-medium mb-1">
                  <span className="text-slate-700">{item.name}</span>
                  <span className="text-slate-500">{item.sold} orders</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div 
                    className="bg-brand-500 h-2 rounded-full transition-all duration-1000 group-hover:bg-brand-600" 
                    style={{ width: `${item.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2 flex items-center justify-center text-sm font-semibold text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
            View Full Menu Report <ArrowRight size={16} className="ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

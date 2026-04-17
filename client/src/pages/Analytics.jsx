import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { Download, FileText, Share2 } from 'lucide-react';

const Analytics = () => {
  // Prepared data for the yearly chart
  const data = [
    { month: 'Jan', income: 4500, expense: 3200 },
    { month: 'Feb', income: 5200, expense: 3800 },
    { month: 'Mar', income: 4800, expense: 4100 },
    { month: 'Apr', income: 6100, expense: 4500 },
    { month: 'May', income: 5500, expense: 4200 },
    { month: 'Jun', income: 6700, expense: 3900 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Financial Analytics</h2>
          <p className="text-gray-500">In-depth insights into your spending patterns</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 glass rounded-xl text-gray-400 hover:text-white transition-all">
            <Share2 size={18} />
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/20 transition-all">
            <Download size={20} />
            <span>Export PDF Report</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass rounded-[2rem] p-8">
          <h3 className="text-xl font-bold text-white mb-6">Income vs Expenses Trend</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
                <Legend iconType="circle" />
                <Line type="monotone" dataKey="income" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-[2rem] p-8">
          <h3 className="text-xl font-bold text-white mb-6">Monthly Savings Rate</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
                <Bar dataKey="income" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="expense" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass rounded-[2rem] p-8">
        <h3 className="text-xl font-bold text-white mb-8">Executive Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <SummaryItem 
            label="Average Monthly Spending" 
            value="$3,950" 
            change="-5.2%" 
            isPositive={true} 
            description="VS average of last 6 months"
          />
          <SummaryItem 
            label="Year-to-Date Savings" 
            value="$12,400" 
            change="+18%" 
            isPositive={true} 
            description="Total saved across all goals"
          />
          <SummaryItem 
            label="Financial Health Score" 
            value="84" 
            change="+4" 
            isPositive={true} 
            description="Based on spending/savings ratio"
          />
        </div>
      </div>
    </div>
  );
};

const SummaryItem = ({ label, value, change, isPositive, description }) => (
  <div className="space-y-2">
    <p className="text-sm text-gray-500 font-medium">{label}</p>
    <div className="flex items-baseline gap-3">
      <h4 className="text-3xl font-bold text-white">{value}</h4>
      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isPositive ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
        {change}
      </span>
    </div>
    <p className="text-xs text-gray-600 italic mt-1">{description}</p>
  </div>
);

export default Analytics;

import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Wallet, 
  PieChart as PieChartIcon, 
  TrendingUp, 
  Plus,
  Search
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const Dashboard = () => {
  const { transactions, loading } = useFinance();

  // Calculate stats
  const totalIncome = transactions
    .filter(t => t.isIncome)
    .reduce((acc, t) => acc + t.amount, 0);
  
  const totalExpenses = transactions
    .filter(t => !t.isIncome)
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  // Prepare chart data (last 7 days)
  const chartData = [
    { name: 'Mon', income: 4000, expense: 2400 },
    { name: 'Tue', income: 3000, expense: 1398 },
    { name: 'Wed', income: 2000, expense: 9800 },
    { name: 'Thu', income: 2780, expense: 3908 },
    { name: 'Fri', income: 1890, expense: 4800 },
    { name: 'Sat', income: 2390, expense: 3800 },
    { name: 'Sun', income: 3490, expense: 4300 },
  ];

  const pieData = [
    { name: 'Food', value: 400 },
    { name: 'Shopping', value: 300 },
    { name: 'Bills', value: 300 },
    { name: 'Transport', value: 200 },
  ];

  const COLORS = ['#3b82f6', '#6366f1', '#a855f7', '#ec4899'];

  if (loading) return <div className="text-white">Loading data...</div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Balance" 
          amount={balance} 
          icon={<Wallet className="text-blue-400" />} 
          trend="+2.5%" 
          color="blue"
        />
        <StatCard 
          title="Total Income" 
          amount={totalIncome} 
          icon={<ArrowUpRight className="text-green-400" />} 
          trend="+12%" 
          color="green"
        />
        <StatCard 
          title="Total Expenses" 
          amount={totalExpenses} 
          icon={<ArrowDownRight className="text-red-400" />} 
          trend="+5%" 
          color="red"
        />
        <StatCard 
          title="Savings" 
          amount={totalIncome * 0.2} 
          icon={<TrendingUp className="text-purple-400" />} 
          trend="+8%" 
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Spending Chart */}
        <div className="lg:col-span-2 glass rounded-3xl p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-white">Revenue vs Expenses</h3>
              <p className="text-sm text-gray-500">Weekly overview of your cash flow</p>
            </div>
            <select className="bg-white/5 border border-white/5 text-sm text-gray-400 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500/50">
              <Option>Last 7 Days</Option>
              <Option>Last 30 Days</Option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="income" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expense" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="glass rounded-3xl p-8">
          <h3 className="text-xl font-bold text-white mb-2">Expenses by Category</h3>
          <p className="text-sm text-gray-500 mb-8">Monthly breakdown</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-6">
            {pieData.map((item, idx) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                  <span className="text-sm text-gray-400">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-white">${item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Transactions List (Mini) */}
      <div className="glass rounded-3xl p-8">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-white">Recent Transactions</h3>
          <button className="text-sm font-medium text-blue-400 hover:text-blue-300">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 text-sm border-b border-white/5">
                <th className="pb-4 font-medium">Transaction</th>
                <th className="pb-4 font-medium">Category</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {transactions.slice(0, 5).map((t) => (
                <tr key={t._id} className="group">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-blue-600/10 transition-colors">
                        <PieChartIcon size={18} className="text-blue-400" />
                      </div>
                      <span className="font-medium text-white">{t.description || t.category}</span>
                    </div>
                  </td>
                  <td className="py-4 text-sm text-gray-400">{t.category}</td>
                  <td className="py-4 text-sm text-gray-400">{new Date(t.date).toLocaleDateString()}</td>
                  <td className={`py-4 text-right font-semibold ${t.isIncome ? 'text-green-400' : 'text-white'}`}>
                    {t.isIncome ? '+' : '-'}${Math.abs(t.amount).toLocaleString()}
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan="4" className="py-10 text-center text-gray-500">No recent transactions found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, amount, icon, trend }) => {
  return (
    <div className={`glass rounded-3xl p-6 border transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl`}>
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-white/5 rounded-2xl">
          {icon}
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend.startsWith('+') ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
          {trend}
        </span>
      </div>
      <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
      <h2 className="text-2xl font-bold text-white">${amount.toLocaleString()}</h2>
    </div>
  );
};

export default Dashboard;

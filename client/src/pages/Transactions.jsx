import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  Trash2, 
  MoreVertical,
  Calendar,
  DollarSign,
  Tag,
  CreditCard
} from 'lucide-react';
import { format } from 'date-fns';

const Transactions = () => {
  const { transactions, addTransaction, deleteTransaction } = useFinance();
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.description?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.category?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || t.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Transactions</h2>
          <p className="text-gray-500">History of your income and expenses</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 glass rounded-xl text-gray-400 hover:text-white transition-all">
            <Upload size={18} />
            <span>Import</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 glass rounded-xl text-gray-400 hover:text-white transition-all">
            <Download size={18} />
            <span>Export</span>
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/20 transition-all"
          >
            <Plus size={20} />
            <span>Add Transaction</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="glass rounded-2xl p-4 flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search by description or category..."
            className="w-full bg-white/5 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <select 
          className="bg-white/5 border border-white/5 rounded-xl px-4 py-2 text-sm text-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Other">Other</option>
        </select>

        <button className="p-2 glass rounded-xl text-gray-400 hover:text-white transition-all">
          <Filter size={18} />
        </button>
      </div>

      {/* Transactions Table */}
      <div className="glass rounded-[2rem] overflow-hidden border border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider">
                <th className="px-8 py-5 font-semibold">Description</th>
                <th className="px-8 py-5 font-semibold">Category</th>
                <th className="px-8 py-5 font-semibold">Type</th>
                <th className="px-8 py-5 font-semibold">Method</th>
                <th className="px-8 py-5 font-semibold">Date</th>
                <th className="px-8 py-5 font-semibold text-right">Amount</th>
                <th className="px-8 py-5 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredTransactions.map((t) => (
                <tr key={t._id} className="group hover:bg-white/[0.02] transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${t.isIncome ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                        {t.isIncome ? <TrendingUp size={18} className="text-green-400" /> : <Tag size={18} className="text-red-400" />}
                      </div>
                      <span className="font-medium text-white">{t.description || 'No description'}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400 border border-white/5">
                      {t.category}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`text-xs capitalize font-medium ${t.type === 'business' ? 'text-purple-400' : 'text-blue-400'}`}>
                      {t.type}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-sm text-gray-500">{t.paymentMethod}</td>
                  <td className="px-8 py-5 text-sm text-gray-500">{format(new Date(t.date), 'MMM dd, yyyy')}</td>
                  <td className="px-8 py-5 text-right">
                    <span className={`font-bold ${t.isIncome ? 'text-green-400' : 'text-white'}`}>
                      {t.isIncome ? '+' : '-'}${Math.abs(t.amount).toLocaleString()}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <button 
                      onClick={() => deleteTransaction(t._id)}
                      className="p-2 text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredTransactions.length === 0 && (
            <div className="py-20 text-center text-gray-500">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Search size={32} />
              </div>
              <p className="text-lg font-medium text-white mb-1">No transactions found</p>
              <p className="text-sm">Try adjusting your filters or add a new one</p>
            </div>
          )}
        </div>
      </div>

      {showAddModal && <AddTransactionModal onClose={() => setShowAddModal(false)} onAdd={addTransaction} />}
    </div>
  );
};

const AddTransactionModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    amount: '',
    category: 'Food',
    type: 'personal',
    paymentMethod: 'Cash',
    description: '',
    date: new Date().toISOString().slice(0, 10),
    isIncome: false
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => data.append(key, formData[key]));
      await onAdd(data);
      onClose();
    } catch (error) {
      // toast handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="glass w-full max-w-xl rounded-3xl p-8 border border-white/10 shadow-2xl relative overflow-hidden">
        <h3 className="text-2xl font-bold text-white mb-6">New Transaction</h3>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm text-gray-400 ml-1">Amount</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="number" required
                  className="w-full bg-white/5 border border-white/5 rounded-2xl pl-12 pr-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  placeholder="0.00"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-400 ml-1">Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="date" required
                  className="w-full bg-white/5 border border-white/5 rounded-2xl pl-12 pr-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm text-gray-400 ml-1">Category</label>
              <select 
                className="w-full bg-white/5 border border-white/5 rounded-2xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Shopping">Shopping</option>
                <option value="Bills">Bills</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Other">Other</option>
                <option value="Salary">Salary</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-400 ml-1">Method</label>
              <select 
                className="w-full bg-white/5 border border-white/5 rounded-2xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                value={formData.paymentMethod}
                onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
              >
                <option value="Cash">Cash</option>
                <option value="Card">Card</option>
                <option value="UPI">UPI</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-6 py-2">
            <div className="flex items-center gap-3">
              <label className="text-sm text-gray-400">Type:</label>
              <div className="flex bg-white/5 p-1 rounded-xl">
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, type: 'personal'})}
                  className={`px-4 py-1 rounded-lg text-xs font-medium transition-all ${formData.type === 'personal' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400'}`}
                >Personal</button>
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, type: 'business'})}
                  className={`px-4 py-1 rounded-lg text-xs font-medium transition-all ${formData.type === 'business' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400'}`}
                >Business</button>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <label className="text-sm text-gray-400">Entry:</label>
              <div className="flex bg-white/5 p-1 rounded-xl">
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, isIncome: false})}
                  className={`px-4 py-1 rounded-lg text-xs font-medium transition-all ${!formData.isIncome ? 'bg-red-600/80 text-white shadow-lg' : 'text-gray-400'}`}
                >Expense</button>
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, isIncome: true})}
                  className={`px-4 py-1 rounded-lg text-xs font-medium transition-all ${formData.isIncome ? 'bg-green-600/80 text-white shadow-lg' : 'text-gray-400'}`}
                >Income</button>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-400 ml-1">Description (Optional)</label>
            <input 
              type="text"
              className="w-full bg-white/5 border border-white/5 rounded-2xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="What was this for?"
            />
          </div>

          <div className="flex items-center gap-4 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-4 text-gray-400 font-medium hover:text-white transition-colors">Cancel</button>
            <button type="submit" disabled={loading} className="flex-1 bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-bold text-white shadow-xl shadow-blue-500/20 transition-all">
              {loading ? 'Adding...' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Transactions;

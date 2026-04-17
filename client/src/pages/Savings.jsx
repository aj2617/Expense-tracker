import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { PiggyBank, Target, Calendar, Plus, ChevronRight, TrendingUp } from 'lucide-react';

const Savings = () => {
  const { savings, addSavingsGoal, updateSavingsGoal } = useFinance();
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Savings Goals</h2>
          <p className="text-gray-500">Plan for your future and track your progress</p>
        </div>
        
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/20 transition-all"
        >
          <Plus size={20} />
          <span>Create New Goal</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savings.map((goal) => {
          const percent = (goal.currentAmount / goal.targetAmount) * 100;
          const monthlyNeeded = goal.deadline 
            ? Math.max(0, (goal.targetAmount - goal.currentAmount) / 12).toFixed(0) // Simplified
            : 0;

          return (
            <div key={goal._id} className="glass rounded-[2rem] p-8 relative overflow-hidden group border border-white/5 transition-all hover:border-blue-500/30">
              <div className="flex items-center justify-between mb-8">
                <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-400">
                  <PiggyBank size={24} />
                </div>
                <div className="flex flex-col items-end">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${goal.completed ? 'bg-green-500/10 text-green-500' : 'bg-blue-500/10 text-blue-400'}`}>
                    {goal.completed ? 'Completed' : 'In Progress'}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{goal.name}</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-3xl font-bold text-white">${goal.currentAmount.toLocaleString()}</span>
                <span className="text-gray-500">of ${goal.targetAmount.toLocaleString()}</span>
              </div>

              <div className="space-y-4">
                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-1000"
                    style={{ width: `${Math.min(percent, 100)}%` }}
                  ></div>
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/5 mt-4">
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold mb-1 flex items-center gap-1">
                      <Calendar size={12} /> Deadline
                    </p>
                    <p className="text-sm text-gray-300 font-medium">
                      {goal.deadline ? new Date(goal.deadline).toLocaleDateString() : 'No deadline'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold mb-1 flex items-center gap-1">
                      <TrendingUp size={12} /> Needed/Mo
                    </p>
                    <p className="text-sm text-gray-300 font-medium">${monthlyNeeded}</p>
                  </div>
                </div>

                <button 
                  onClick={() => updateSavingsGoal(goal._id, { currentAmount: goal.currentAmount + 100 })}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-white font-medium transition-all group-hover:bg-blue-600/10 group-hover:text-blue-400"
                >
                  <span>Quick Deposit $100</span>
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {showAddModal && <AddSavingsModal onClose={() => setShowAddModal(false)} onAdd={addSavingsGoal} />}
    </div>
  );
};

const AddSavingsModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    currentAmount: '',
    deadline: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
      <div className="glass w-full max-w-md rounded-3xl p-8 border border-white/10">
        <h3 className="text-2xl font-bold text-white mb-6">Create Saving Goal</h3>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm text-gray-400 ml-1">Goal Name</label>
            <input 
              type="text" required
              className="w-full bg-white/5 border border-white/5 rounded-2xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="e.g. New Car, Emergency Fund"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-gray-400 ml-1">Target Amount</label>
              <input 
                type="number" required
                className="w-full bg-white/5 border border-white/5 rounded-2xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                value={formData.targetAmount}
                onChange={(e) => setFormData({...formData, targetAmount: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-400 ml-1">Current Saved</label>
              <input 
                type="number"
                className="w-full bg-white/5 border border-white/5 rounded-2xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                value={formData.currentAmount}
                onChange={(e) => setFormData({...formData, currentAmount: e.target.value})}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-gray-400 ml-1">Target Deadline</label>
            <input 
              type="date"
              className="w-full bg-white/5 border border-white/5 rounded-2xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
              value={formData.deadline}
              onChange={(e) => setFormData({...formData, deadline: e.target.value})}
            />
          </div>
          <div className="flex gap-4 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-4 text-gray-400 font-medium">Cancel</button>
            <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-bold text-white shadow-xl shadow-blue-500/20">Create Goal</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Savings;

import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Target, AlertTriangle, CheckCircle2, Save, Copy } from 'lucide-react';

const Budget = () => {
  const { budget, updateBudget, transactions } = useFinance();
  const [isEditing, setIsEditing] = useState(false);
  const [editedCategories, setEditedCategories] = useState({});

  const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Healthcare', 'Entertainment', 'Other'];

  const handleEdit = () => {
    const initial = {};
    categories.forEach(cat => {
      initial[cat] = { allocated: budget?.categories?.[cat]?.allocated || 0 };
    });
    setEditedCategories(initial);
    setIsEditing(true);
  };

  const handleSave = async () => {
    await updateBudget(editedCategories);
    setIsEditing(false);
  };

  const getSpent = (cat) => {
    return transactions
      .filter(t => !t.isIncome && t.category === cat)
      .reduce((acc, t) => acc + t.amount, 0);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Budget Planning</h2>
          <p className="text-gray-500">Set limits and track your spending behavior</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 glass rounded-xl text-gray-400 hover:text-white transition-all">
            <Copy size={18} />
            <span>Copy Last Month</span>
          </button>
          {!isEditing ? (
            <button 
              onClick={handleEdit}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/20 transition-all"
            >
              Update Budget
            </button>
          ) : (
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-2.5 bg-green-600 hover:bg-green-500 text-white rounded-xl font-semibold shadow-lg shadow-green-500/20 transition-all"
            >
              <Save size={18} />
              Save Changes
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const spent = getSpent(cat);
          const allocated = isEditing ? (editedCategories[cat]?.allocated || 0) : (budget?.categories?.[cat]?.allocated || 0);
          const percent = allocated > 0 ? (spent / allocated) * 100 : 0;
          const isWarning = percent >= 80 && percent < 100;
          const isOver = percent >= 100;

          return (
            <div key={cat} className="glass rounded-3xl p-6 relative overflow-hidden group">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-blue-400">
                    <Target size={20} />
                  </div>
                  <h4 className="font-bold text-white">{cat}</h4>
                </div>
                {isOver ? (
                  <AlertTriangle className="text-red-500" size={20} />
                ) : isWarning ? (
                  <AlertTriangle className="text-amber-500" size={20} />
                ) : (
                  <CheckCircle2 className="text-green-500" size={20} />
                )}
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Spent</p>
                    <p className="text-xl font-bold text-white">${spent.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Limit</p>
                    {isEditing ? (
                      <input 
                        type="number"
                        className="w-24 bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-right text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                        value={allocated}
                        onChange={(e) => setEditedCategories({
                          ...editedCategories,
                          [cat]: { allocated: Number(e.target.value) }
                        })}
                      />
                    ) : (
                      <p className="text-xl font-bold text-gray-300">${allocated.toLocaleString()}</p>
                    )}
                  </div>
                </div>

                <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`absolute top-0 left-0 h-full transition-all duration-1000 ${
                      isOver ? 'bg-red-500' : isWarning ? 'bg-amber-500' : 'bg-blue-600'
                    }`}
                    style={{ width: `${Math.min(percent, 100)}%` }}
                  ></div>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className={isOver ? 'text-red-400' : isWarning ? 'text-amber-400' : 'text-gray-500'}>
                    {isOver ? 'Exceeded Budget' : isWarning ? 'Approaching Limit' : 'Within Budget'}
                  </span>
                  <span className="text-gray-400 font-medium">{Math.round(percent)}% used</span>
                </div>
              </div>

              {/* Decorative circle */}
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-blue-600/5 rounded-full blur-xl group-hover:bg-blue-600/10 transition-all"></div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Budget;

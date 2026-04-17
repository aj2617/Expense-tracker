import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext';
import { toast } from 'react-hot-toast';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const { api, user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [budget, setBudget] = useState(null);
  const [savings, setSavings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [viewType, setViewType] = useState('all'); // 'all', 'personal', 'business'

  useEffect(() => {
    if (user) {
      fetchData();
    } else {
      setTransactions([]);
      setBudget(null);
      setSavings([]);
    }
  }, [user, viewType]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const query = viewType === 'all' ? '' : `?type=${viewType}`;
      const [transRes, budgetRes, savingsRes] = await Promise.all([
        api.get(`/transactions${query}`),
        api.get('/budgets'),
        api.get('/savings')
      ]);
      setTransactions(transRes.data);
      setBudget(budgetRes.data);
      setSavings(savingsRes.data);
    } catch (err) {
      console.error('Error fetching finance data:', err);
    } finally {
      setLoading(false);
    }
  };

  const addTransaction = async (formData) => {
    try {
      const res = await api.post('/transactions', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setTransactions([res.data, ...transactions]);
      toast.success('Transaction added successfully!');
      return res.data;
    } catch (err) {
      toast.error('Failed to add transaction');
      throw err;
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      setTransactions(transactions.filter(t => t._id !== id));
      toast.success('Transaction deleted');
    } catch (err) {
      toast.error('Failed to delete transaction');
    }
  };

  const updateBudget = async (categories) => {
    try {
      const res = await api.post('/budgets', {
        month: new Date().toISOString().slice(0, 7),
        categories
      });
      setBudget(res.data);
      toast.success('Budget updated');
    } catch (err) {
      toast.error('Failed to update budget');
    }
  };

  const addSavingsGoal = async (goalData) => {
    try {
      const res = await api.post('/savings', goalData);
      setSavings([res.data, ...savings]);
      toast.success('Savings goal created');
    } catch (err) {
      toast.error('Failed to create goal');
    }
  };

  const updateSavingsGoal = async (id, data) => {
    try {
      const res = await api.put(`/savings/${id}`, data);
      setSavings(savings.map(s => s._id === id ? res.data : s));
      toast.success('Savings goal updated');
    } catch (err) {
      toast.error('Failed to update goal');
    }
  };

  return (
    <FinanceContext.Provider value={{
      transactions, budget, savings, loading, viewType, setViewType,
      addTransaction, deleteTransaction, updateBudget, addSavingsGoal, updateSavingsGoal,
      refreshData: fetchData
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);

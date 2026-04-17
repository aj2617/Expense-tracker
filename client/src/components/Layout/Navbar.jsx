import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useFinance } from '../../context/FinanceContext';
import { Bell, Search, User, Briefcase, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const { user } = useAuth();
  const { viewType, setViewType } = useFinance();

  return (
    <header className="h-20 flex items-center justify-between px-8 border-b border-white/5 bg-transparent backdrop-blur-md sticky top-0 z-10">
      <div className="flex items-center gap-6">
        <h2 className="text-xl font-semibold text-white">Welcome back, {user?.name}</h2>
        
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
          <button
            onClick={() => setViewType('all')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              viewType === 'all' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setViewType('personal')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${
              viewType === 'personal' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            <UserIcon size={14} />
            Personal
          </button>
          <button
            onClick={() => setViewType('business')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${
              viewType === 'business' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Briefcase size={14} />
            Business
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-400 transition-colors" size={18} />
          <input
            type="text"
            placeholder="Search transactions..."
            className="bg-white/5 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 w-64 transition-all"
          />
        </div>

        <button className="p-2 border border-white/5 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#020617]"></span>
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-white/5">
          <div className="text-right">
            <p className="text-sm font-medium text-white">{user?.name}</p>
            <p className="text-xs text-gray-500 capitalize">{viewType} view</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center border border-white/10 shadow-lg">
            <User size={20} className="text-white" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

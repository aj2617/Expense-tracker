import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Bell, Shield, Moon, Globe, LogOut, ChevronRight } from 'lucide-react';

const Settings = () => {
  const { user, logout } = useAuth();

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-bold text-white">Settings</h2>
        <p className="text-gray-500">Manage your account and app preferences</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Profile Section */}
        <section className="glass rounded-[2rem] p-8 border border-white/5">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-3xl flex items-center justify-center border border-white/10 shadow-xl shadow-blue-500/20">
              <User size={40} className="text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">{user?.name}</h3>
              <p className="text-gray-500">{user?.email}</p>
            </div>
            <button className="ml-auto px-6 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-medium transition-all">
              Edit Profile
            </button>
          </div>

          <div className="space-y-4">
            <SettingItem 
              icon={<Bell size={20} className="text-blue-400" />} 
              title="Notifications" 
              description="Manage how you receive alerts and reports"
            />
            <SettingItem 
              icon={<Shield size={20} className="text-purple-400" />} 
              title="Security" 
              description="Password, 2FA and active sessions"
            />
            <SettingItem 
              icon={<Moon size={20} className="text-amber-400" />} 
              title="Appearance" 
              description="Switch between light and dark themes"
              hasToggle
              toggleValue={true}
            />
            <SettingItem 
              icon={<Globe size={20} className="text-green-400" />} 
              title="Currency & Language" 
              description="English, USD ($)"
            />
          </div>
        </section>

        {/* Data Management Section */}
        <section className="glass rounded-[2rem] p-8 border border-white/5">
          <h3 className="text-xl font-bold text-white mb-6">Data Management</h3>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all">
              <div className="text-left">
                <p className="text-white font-medium">Export All Data</p>
                <p className="text-xs text-gray-500">Download your transactions as CSV or JSON</p>
              </div>
              <ChevronRight size={18} className="text-gray-500" />
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-red-500/5 hover:bg-red-500/10 rounded-2xl transition-all border border-red-500/10 group">
              <div className="text-left">
                <p className="text-red-400 font-medium">Clear Account Data</p>
                <p className="text-xs text-red-500/50 group-hover:text-red-500/70 transition-colors">Permanently delete all transaction history</p>
              </div>
              <ChevronRight size={18} className="text-red-500/50" />
            </button>
          </div>
        </section>

        <button 
          onClick={logout}
          className="w-full flex items-center justify-center gap-3 p-5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-2xl font-bold transition-all border border-red-500/20"
        >
          <LogOut size={20} />
          <span>Logout from Device</span>
        </button>
      </div>
    </div>
  );
};

const SettingItem = ({ icon, title, description, hasToggle, toggleValue }) => (
  <div className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all group cursor-pointer">
    <div className="flex items-center gap-4">
      <div className="p-2.5 bg-white/5 rounded-xl group-hover:bg-white/10 transition-all">
        {icon}
      </div>
      <div>
        <p className="text-white font-medium">{title}</p>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
    </div>
    {hasToggle ? (
      <div className={`w-12 h-6 rounded-full relative transition-all duration-300 ${toggleValue ? 'bg-blue-600' : 'bg-gray-700'}`}>
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${toggleValue ? 'left-7' : 'left-1'}`}></div>
      </div>
    ) : (
      <ChevronRight size={18} className="text-gray-500" />
    )}
  </div>
);

export default Settings;

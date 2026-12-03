import React from 'react';
import { useApp } from '../store/AppContext';
import { User, ShieldCheck, Building, Phone, Mail, LogOut } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { currentUser, logout } = useApp();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <img 
          src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"} 
          alt={currentUser?.name}
          className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-2 border-teal-500/50 shadow-xl"
        />

        <h1 className="text-2xl font-extrabold text-white">{currentUser?.name}</h1>
        <p className="text-xs text-teal-400 font-semibold capitalize mt-1">{currentUser?.role} • SAATH Platform User</p>

        <div className="mt-6 max-w-md mx-auto bg-slate-950 border border-slate-800 rounded-2xl p-4 text-left space-y-3">
          <div className="flex items-center space-x-3 text-xs text-slate-300">
            <Mail className="w-4 h-4 text-teal-400" />
            <span>{currentUser?.email}</span>
          </div>
          {currentUser?.hostelBlock && (
            <div className="flex items-center space-x-3 text-xs text-slate-300">
              <Building className="w-4 h-4 text-teal-400" />
              <span>{currentUser?.hostelBlock} {currentUser?.roomNumber ? `• Room ${currentUser.roomNumber}` : ''}</span>
            </div>
          )}
          {currentUser?.phone && (
            <div className="flex items-center space-x-3 text-xs text-slate-300">
              <Phone className="w-4 h-4 text-teal-400" />
              <span>{currentUser?.phone}</span>
            </div>
          )}
        </div>

        <div className="mt-8">
          <button
            onClick={logout}
            className="px-6 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold text-xs border border-rose-500/30 transition flex items-center justify-center space-x-2 mx-auto"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out of SAATH</span>
          </button>
        </div>

      </div>

    </div>
  );
};

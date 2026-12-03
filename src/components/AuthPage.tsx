import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole } from '../types';
import { ShieldCheck, Lock, Mail, User as UserIcon, ArrowRight, Building, Phone } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const { demoLogin, setCurrentUser, setActiveTab } = useApp();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('aarav.sharma@hostel.edu.in');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('Aarav Sharma');
  const [role, setRole] = useState<UserRole>('student');
  const [hostelBlock, setHostelBlock] = useState('Block C - Aryabhata Hostel');
  const [phone, setPhone] = useState('+91 98765 43210');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === 'student') {
      demoLogin('student');
    } else if (role === 'counsellor') {
      demoLogin('counsellor');
    } else {
      demoLogin('admin');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-teal-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative z-10 backdrop-blur-md">
        
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-teal-500/20">
            <ShieldCheck className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            {isRegister ? 'Create Your SAATH Account' : 'Sign In to SAATH'}
          </h1>
          <p className="text-xs text-slate-400 mt-1">Your Safety. Your Feelings. Your People.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Select Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
            >
              <option value="student">Student</option>
              <option value="counsellor">Campus Counsellor</option>
              <option value="admin">Hostel Warden / Administrator</option>
            </select>
          </div>

          {isRegister && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 pl-10 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
                  placeholder="Enter full name"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 pl-10 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
                placeholder="name@hostel.edu.in"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 pl-10 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
                placeholder="••••••••"
              />
            </div>
          </div>

          {isRegister && role === 'student' && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Hostel Block & Room</label>
              <div className="relative">
                <Building className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={hostelBlock}
                  onChange={(e) => setHostelBlock(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 pl-10 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
                  placeholder="e.g. Block C, Room 304"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-teal-500/20 hover:opacity-95 transition flex items-center justify-center space-x-2 mt-4"
          >
            <span>{isRegister ? 'Complete Registration & Sign In' : 'Sign In to Portal'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-400">
          {isRegister ? (
            <p>
              Already have an account?{' '}
              <button onClick={() => setIsRegister(false)} className="text-teal-400 font-semibold hover:underline">
                Sign In
              </button>
            </p>
          ) : (
            <p>
              Don't have an account yet?{' '}
              <button onClick={() => setIsRegister(true)} className="text-teal-400 font-semibold hover:underline">
                Create Account / Register
              </button>
            </p>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800 text-center">
          <button onClick={() => setActiveTab('landing')} className="text-xs text-slate-500 hover:text-slate-300 transition">
            ← Back to Landing Overview
          </button>
        </div>

      </div>
    </div>
  );
};

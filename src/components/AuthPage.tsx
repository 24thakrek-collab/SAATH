import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole } from '../types';
import { ShieldCheck, Lock, Mail, User as UserIcon, ArrowRight, Building, Phone, Sparkles, CheckCircle2 } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const { setCurrentUser, setActiveTab } = useApp();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [hostelBlock, setHostelBlock] = useState('Block C - Aryabhata Hostel');
  const [phone, setPhone] = useState('+91 98765 43210');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate authentication and set user based on role
    const mockUsers: Record<UserRole, any> = {
      student: {
        id: 'user_student_' + Date.now(),
        name: name || 'Aarav Sharma',
        email: email || 'aarav.sharma@hostel.edu.in',
        role: 'student',
        hostelBlock,
        roomNumber: 'C-304',
        phone,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
      },
      counsellor: {
        id: 'user_counsellor_' + Date.now(),
        name: name || 'Dr. Ananya Sen',
        email: email || 'ananya.sen@hostel.edu.in',
        role: 'counsellor',
        hostelBlock: 'Wellness Centre, Block A',
        phone: '+91 91234 56789',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'
      },
      admin: {
        id: 'user_admin_' + Date.now(),
        name: name || 'Col. Rajesh Verma (Chief Warden)',
        email: email || 'warden.admin@hostel.edu.in',
        role: 'admin',
        hostelBlock: 'Administrative Block',
        phone: '+91 99887 76655',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
      }
    };

    const user = mockUsers[role];
    setCurrentUser(user);
    if (role === 'student') setActiveTab('student-dashboard');
    else if (role === 'counsellor') setActiveTab('counsellor-dashboard');
    else if (role === 'admin') setActiveTab('admin-dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-teal-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className={`w-full ${isRegister ? 'max-w-xl' : 'max-w-md'} bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative z-10 backdrop-blur-md transition-all`}>
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-teal-500/20">
            {isRegister ? <Sparkles className="w-6 h-6 text-white" /> : <ShieldCheck className="w-6 h-6 text-white" />}
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            {isRegister ? 'Join the SAATH Community' : 'Welcome Back'}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            {isRegister ? 'Your safe, confidential student support & safety circle.' : 'Sign in securely to your SAATH portal.'}
          </p>
        </div>

        {/* Visually Rich Registration Banner */}
        {isRegister && (
          <div className="mb-6 bg-gradient-to-r from-teal-950/40 via-indigo-950/40 to-purple-950/40 border border-teal-500/30 rounded-2xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-teal-300 font-bold text-xs">
              <CheckCircle2 className="w-4 h-4 text-teal-400" />
              <span>Why Register with SAATH?</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Registering creates your encrypted student profile, enabling 24/7 AI wellness check-ins, confidential SafeSpace incident reporting, and trusted support circle connectivity.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Select Your Role</label>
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
                  placeholder="e.g. Priya Sharma"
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
                placeholder={isRegister ? "your.name@hostel.edu.in" : "Enter your email address"}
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 pl-10 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-teal-500/20 hover:opacity-95 transition flex items-center justify-center space-x-2 mt-4"
          >
            <span>{isRegister ? 'Complete Registration' : 'Sign In'}</span>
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
              New to SAATH?{' '}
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

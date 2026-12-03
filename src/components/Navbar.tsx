import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { 
  ShieldCheck, 
  HeartPulse, 
  Users, 
  UserCheck, 
  LayoutDashboard, 
  Bell, 
  LogOut, 
  Menu, 
  X, 
  Sparkles,
  Lock,
  User as UserIcon,
  HelpCircle
} from 'lucide-react';
import { HowToUseModal } from './HowToUseModal';

export const Navbar: React.FC = () => {
  const { currentUser, activeTab, setActiveTab, notifications, demoLogin, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [isHowToUseOpen, setIsHowToUseOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read && (currentUser?.role === 'admin' ? n.userId === 'user_admin_1' : n.userId === currentUser?.id || n.userId === 'all')).length;

  return (
    <>
      <header className="sticky top-0 z-45 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 text-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo & Brand */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab(currentUser ? (currentUser.role === 'admin' ? 'admin-dashboard' : currentUser.role === 'counsellor' ? 'counsellor-dashboard' : 'student-dashboard') : 'landing')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-teal-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                    SAATH
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/30">
                    Student Wellness & Safety
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium">Your Safety. Your Feelings. Your People.</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            {currentUser ? (
              <nav className="hidden md:flex items-center space-x-1">
                {currentUser.role === 'student' && (
                  <>
                    <button
                      onClick={() => setActiveTab('student-dashboard')}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-2 ${activeTab === 'student-dashboard' ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30' : 'text-slate-300 hover:bg-slate-900'}`}
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      <span>Dashboard</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('ai-wellness')}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-2 ${activeTab === 'ai-wellness' ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30' : 'text-slate-300 hover:bg-slate-900'}`}
                    >
                      <HeartPulse className="w-4 h-4" />
                      <span>AI Wellness</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('safespace')}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-2 ${activeTab === 'safespace' ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30' : 'text-slate-300 hover:bg-slate-900'}`}
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>SafeSpace</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('support-circle')}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-2 ${activeTab === 'support-circle' ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30' : 'text-slate-300 hover:bg-slate-900'}`}
                    >
                      <Users className="w-4 h-4" />
                      <span>Support Circle</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('human-support')}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-2 ${activeTab === 'human-support' ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30' : 'text-slate-300 hover:bg-slate-900'}`}
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>Human Support</span>
                    </button>
                  </>
                )}

                {currentUser.role === 'counsellor' && (
                  <button
                    onClick={() => setActiveTab('counsellor-dashboard')}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-2 ${activeTab === 'counsellor-dashboard' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30' : 'text-slate-300 hover:bg-slate-900'}`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Counsellor Portal</span>
                  </button>
                )}

                {currentUser.role === 'admin' && (
                  <button
                    onClick={() => setActiveTab('admin-dashboard')}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-2 ${activeTab === 'admin-dashboard' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/30' : 'text-slate-300 hover:bg-slate-900'}`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Hostel Admin Insights</span>
                  </button>
                )}
              </nav>
            ) : (
              <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-300">
                <button onClick={() => setActiveTab('landing')} className="hover:text-teal-400 transition">Overview</button>
                <button onClick={() => setActiveTab('landing')} className="hover:text-teal-400 transition">SafeSpace</button>
                <button onClick={() => setActiveTab('landing')} className="hover:text-teal-400 transition">AI Wellness</button>
                <button onClick={() => setIsHowToUseOpen(true)} className="hover:text-teal-400 transition flex items-center space-x-1 text-teal-300">
                  <HelpCircle className="w-4 h-4" />
                  <span>How to Use</span>
                </button>
              </div>
            )}

            {/* Right Actions & Demo Role Switcher */}
            <div className="hidden md:flex items-center space-x-4">
              {currentUser ? (
                <>
                  {/* How to Use Tutorial Button */}
                  <button
                    onClick={() => setIsHowToUseOpen(true)}
                    className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-teal-400 transition border border-teal-500/30 flex items-center space-x-1.5 text-xs font-semibold px-3"
                    title="How to Use SAATH"
                  >
                    <HelpCircle className="w-4 h-4" />
                    <span>Guide</span>
                  </button>

                  {/* Notifications Bell */}
                  <div className="relative">
                    <button 
                      onClick={() => {
                        setNotifDropdownOpen(!notifDropdownOpen);
                        setActiveTab('notifications');
                      }}
                      className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 relative transition border border-slate-800"
                      title="Notifications"
                    >
                      <Bell className="w-5 h-5" />
                      {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[11px] font-bold flex items-center justify-center animate-pulse">
                          {unreadCount}
                        </span>
                      )}
                    </button>
                  </div>

                  {/* Profile Pill */}
                  <div 
                    onClick={() => setActiveTab('profile')}
                    className="flex items-center space-x-3 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-full cursor-pointer hover:bg-slate-800 transition"
                  >
                    <img 
                      src={currentUser.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"} 
                      alt={currentUser.name} 
                      className="w-7 h-7 rounded-full object-cover border border-teal-500/40"
                    />
                    <div className="text-left">
                      <p className="text-xs font-semibold text-slate-200 line-clamp-1">{currentUser.name}</p>
                      <p className="text-[10px] text-teal-400 capitalize">{currentUser.role}</p>
                    </div>
                  </div>

                  <button
                    onClick={logout}
                    className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition border border-rose-500/20"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setActiveTab('login')}
                    className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white font-medium text-sm transition"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => setActiveTab('login')}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-medium text-sm shadow-lg shadow-teal-500/20 hover:opacity-95 transition flex items-center space-x-2"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Register</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-2">
              <button
                onClick={() => setIsHowToUseOpen(true)}
                className="p-2 rounded-xl bg-slate-900 text-teal-400 border border-slate-800"
                title="How to Use"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
              {currentUser && (
                <button 
                  onClick={() => setActiveTab('notifications')}
                  className="p-2 rounded-full bg-slate-900 text-slate-300 relative"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>
              )}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-slate-900 text-slate-300"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-950 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3">
            {currentUser ? (
              <>
                <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <img src={currentUser.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-sm text-slate-200">{currentUser.name}</p>
                    <p className="text-xs text-teal-400 capitalize">{currentUser.role} • {currentUser.hostelBlock || 'Hostel'}</p>
                  </div>
                </div>
                
                {currentUser.role === 'student' && (
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => { setActiveTab('student-dashboard'); setMobileMenuOpen(false); }} className="p-2.5 rounded-lg bg-slate-900 text-left text-sm font-medium text-teal-300">Dashboard</button>
                    <button onClick={() => { setActiveTab('ai-wellness'); setMobileMenuOpen(false); }} className="p-2.5 rounded-lg bg-slate-900 text-left text-sm font-medium text-teal-300">AI Wellness</button>
                    <button onClick={() => { setActiveTab('safespace'); setMobileMenuOpen(false); }} className="p-2.5 rounded-lg bg-slate-900 text-left text-sm font-medium text-teal-300">SafeSpace</button>
                    <button onClick={() => { setActiveTab('support-circle'); setMobileMenuOpen(false); }} className="p-2.5 rounded-lg bg-slate-900 text-left text-sm font-medium text-teal-300">Support Circle</button>
                    <button onClick={() => { setActiveTab('human-support'); setMobileMenuOpen(false); }} className="p-2.5 rounded-lg bg-slate-900 text-left text-sm font-medium text-teal-300 col-span-2">Human Support & SOS</button>
                  </div>
                )}
                {currentUser.role === 'counsellor' && (
                  <button onClick={() => { setActiveTab('counsellor-dashboard'); setMobileMenuOpen(false); }} className="w-full p-2.5 rounded-lg bg-slate-900 text-left text-sm font-medium text-indigo-300">Counsellor Portal</button>
                )}
                {currentUser.role === 'admin' && (
                  <button onClick={() => { setActiveTab('admin-dashboard'); setMobileMenuOpen(false); }} className="w-full p-2.5 rounded-lg bg-slate-900 text-left text-sm font-medium text-purple-300">Hostel Admin Insights</button>
                )}

                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full py-2.5 rounded-lg bg-rose-500/10 text-rose-400 font-semibold text-center flex items-center justify-center space-x-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="space-y-3 pt-2">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Quick Demo Login:</p>
                <div className="grid grid-cols-3 gap-2">
                  <button onClick={() => { demoLogin('student'); setMobileMenuOpen(false); }} className="py-2 rounded-lg bg-teal-500/20 text-teal-300 font-semibold text-xs">Student</button>
                  <button onClick={() => { demoLogin('counsellor'); setMobileMenuOpen(false); }} className="py-2 rounded-lg bg-indigo-500/20 text-indigo-300 font-semibold text-xs">Counsellor</button>
                  <button onClick={() => { demoLogin('admin'); setMobileMenuOpen(false); }} className="py-2 rounded-lg bg-purple-500/20 text-purple-300 font-semibold text-xs">Warden</button>
                </div>
                <button
                  onClick={() => { setActiveTab('login'); setMobileMenuOpen(false); }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-medium text-center shadow-lg"
                >
                  Sign In / Register
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      <HowToUseModal isOpen={isHowToUseOpen} onClose={() => setIsHowToUseOpen(false)} />
    </>
  );
};

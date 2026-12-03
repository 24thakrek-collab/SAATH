import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { 
  ShieldCheck, 
  HeartPulse, 
  Users, 
  UserCheck, 
  Sparkles, 
  Lock, 
  ArrowRight, 
  Activity, 
  FileText, 
  PhoneCall, 
  BarChart3, 
  CheckCircle2, 
  HelpCircle,
  AlertTriangle
} from 'lucide-react';
import { HowToUseModal } from './HowToUseModal';

export const LandingPage: React.FC = () => {
  const { setActiveTab } = useApp();
  const [isHowToUseOpen, setIsHowToUseOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-teal-500 selection:text-slate-950">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-28 px-4 sm:px-6 lg:px-8">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-teal-500/10 via-indigo-500/5 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          
          {/* Reassuring Pill */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold mb-6 shadow-lg shadow-teal-500/10">
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            <span>100% Confidential • Secure Student Support</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Your Safety. Your Feelings. <br />
            <span className="bg-gradient-to-r from-teal-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Your People.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
            SAATH is an advanced AI-powered student wellness and hostel safety platform designed to help you navigate homesickness, academic stress, and emotional well-being with absolute privacy.
          </p>

          {/* Action CTAs: How to Use, Sign In, Register */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={() => setIsHowToUseOpen(true)}
              className="py-3.5 px-6 rounded-2xl bg-slate-900 border border-teal-500/40 text-teal-300 hover:bg-slate-800 font-bold text-sm transition shadow-lg flex items-center space-x-2"
            >
              <HelpCircle className="w-5 h-5 text-teal-400" />
              <span>How to Use SAATH</span>
            </button>
            <button
              onClick={() => setActiveTab('login')}
              className="py-3.5 px-6 rounded-2xl bg-slate-900 border border-slate-700 text-slate-200 hover:text-white font-bold text-sm transition shadow-lg flex items-center space-x-2"
            >
              <Lock className="w-4 h-4" />
              <span>Sign In</span>
            </button>
            <button
              onClick={() => setActiveTab('login')}
              className="py-3.5 px-6 rounded-2xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-bold text-sm transition shadow-lg shadow-teal-500/20 flex items-center space-x-2"
            >
              <span>Create Account / Register</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400 font-medium">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-teal-400" />
              <span>Confidential SafeSpace</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-teal-400" />
              <span>Gemini AI Wellness Companion</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-teal-400" />
              <span>Real-time Hostel Insights</span>
            </div>
          </div>

        </div>
      </section>

      {/* 5 Core Modules Grid */}
      <section className="py-20 bg-slate-900/50 border-t border-slate-800/80 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Five Pillars of Student Support & Safety
            </h2>
            <p className="text-slate-400 text-base">
              Engineered specifically for university campuses and student hostels to ensure holistic mental health and absolute zero tolerance for ragging.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Module 1 */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-teal-500/50 transition group shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 mb-5 group-hover:scale-110 transition">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">1. AI Emotional Wellness</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Daily mood check-ins (Happy, Calm, Stressed, Lonely), private encrypted journals, weekly charts, and Gemini AI empathetic guidance with emotional distance alerts.
              </p>
            </div>

            {/* Module 2 */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-teal-500/50 transition group shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-5 group-hover:scale-110 transition">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">2. SafeSpace Reporting</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Anti-bullying and anti-ragging incident reporting system with confidential handling, category filters, and clear 5-stage status tracking workflow.
              </p>
            </div>

            {/* Module 3 */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-teal-500/50 transition group shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-5 group-hover:scale-110 transition">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">3. My Support Circle</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Build your trusted network of parents, roommates, and mentors. Manage emergency contacts with simulated support request triggers.
              </p>
            </div>

            {/* Module 4 */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-teal-500/50 transition group shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-5 group-hover:scale-110 transition">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">4. Smart Human Support</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Direct access to campus counsellors, chief wardens, and anti-ragging committees. Book appointments and track callback requests instantly.
              </p>
            </div>

            {/* Module 5 */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-teal-500/50 transition group shadow-xl md:col-span-2 lg:col-span-2">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-5 group-hover:scale-110 transition">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">5. Hostel Safety Insights & Admin Dashboard</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Comprehensive analytics dashboard for wardens and administrators powered by Recharts. Track incident trends, category distributions, resolution rates, and automated alerts in real-time.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-teal-400" />
            <span className="font-bold text-slate-300">SAATH — Student Support & Safety</span>
          </div>
          <p>Student Assistance, Awareness, Trust & Healing. Built with React, TypeScript, Tailwind, Firebase & Gemini AI.</p>
        </div>
      </footer>

      <HowToUseModal isOpen={isHowToUseOpen} onClose={() => setIsHowToUseOpen(false)} />
    </div>
  );
};

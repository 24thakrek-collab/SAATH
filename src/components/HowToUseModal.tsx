import React, { useState } from 'react';
import { X, Sparkles, ShieldCheck, HeartPulse, CheckCircle2, ArrowRight, ArrowLeft, Key } from 'lucide-react';

interface HowToUseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowToUseModal: React.FC<HowToUseModalProps> = ({ isOpen, onClose }) => {
  const [activeStep, setActiveStep] = useState(0);

  if (!isOpen) return null;

  const steps = [
    {
      title: "Step 1: Daily Mood Check-In",
      subtitle: "Understand how you are feeling each day",
      desc: "Start your day by logging your mood (Happy, Calm, Stressed, Lonely, Anxious) and adding a private note. SAATH keeps track of your emotional journey to provide personalized wellness insights.",
      icon: HeartPulse,
      color: "text-teal-400 bg-teal-500/10 border-teal-500/30"
    },
    {
      title: "Step 2: Talk to SAATH AI",
      subtitle: "Your 24/7 empathetic wellness companion",
      desc: "Feeling homesick or stressed about exams late at night? Chat confidentially with SAATH AI. It listens without judgment and offers calming mindfulness tips and coping strategies.",
      icon: Sparkles,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30"
    },
    {
      title: "Step 3: SafeSpace Confidential Reporting",
      subtitle: "Absolute zero tolerance for ragging and bullying",
      desc: "If you experience ragging, bullying, or roommate conflicts, submit a report securely. Choose strict anonymity and track your report status from Submitted to Resolved in real-time.",
      icon: ShieldCheck,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/30"
    }
  ];

  const current = steps[activeStep];
  const Icon = current.icon;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative text-slate-100">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-950 text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 pr-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold mb-2">
            <span>Step {activeStep + 1} of {steps.length}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white">How to Use SAATH</h2>
          <p className="text-xs text-slate-400 mt-1">
            You are in a safe, confidential space. Take a moment to read this quick guide.
          </p>
        </div>

        {/* Interactive Step Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 mb-6 space-y-4 shadow-inner">
          <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${current.color} shadow-lg`}>
            <Icon className="w-7 h-7" />
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-1">{current.title}</h3>
            <p className="text-xs font-semibold text-teal-400 mb-3">{current.subtitle}</p>
            <p className="text-sm text-slate-300 leading-relaxed">{current.desc}</p>
          </div>
        </div>

        {/* Sample Credentials Helper Box */}
        <div className="bg-slate-950/80 border border-teal-500/30 rounded-2xl p-4 mb-6 space-y-2">
          <div className="flex items-center space-x-2 text-xs font-bold text-teal-300">
            <Key className="w-4 h-4 text-teal-400" />
            <span>Sample Credentials for Testing (Demo IDs):</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-slate-300">
            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
              <span className="text-teal-400 font-semibold block">Student</span>
              <span>aarav.sharma@hostel.edu.in</span>
            </div>
            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
              <span className="text-indigo-400 font-semibold block">Counsellor</span>
              <span>ananya.sen@hostel.edu.in</span>
            </div>
            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
              <span className="text-purple-400 font-semibold block">Warden</span>
              <span>warden.admin@hostel.edu.in</span>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
            disabled={activeStep === 0}
            className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold disabled:opacity-40 hover:bg-slate-700 transition flex items-center space-x-1"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <div className="flex space-x-1.5">
            {steps.map((_, idx) => (
              <span 
                key={idx} 
                className={`w-2.5 h-2.5 rounded-full transition ${activeStep === idx ? 'bg-teal-400 w-6' : 'bg-slate-800'}`} 
              />
            ))}
          </div>

          {activeStep < steps.length - 1 ? (
            <button
              onClick={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
              className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition shadow-lg flex items-center space-x-1"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white text-xs font-bold transition shadow-lg flex items-center space-x-1"
            >
              <span>Get Started</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

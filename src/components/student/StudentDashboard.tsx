import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { 
  HeartPulse, 
  ShieldCheck, 
  Users, 
  UserCheck, 
  Sparkles, 
  AlertTriangle, 
  Calendar, 
  Smile, 
  ArrowRight, 
  PlusCircle, 
  CheckCircle2, 
  Clock, 
  PhoneCall,
  HelpCircle,
  Lock
} from 'lucide-react';
import { MoodType } from '../../types';
import { HowToUseModal } from '../HowToUseModal';

export const StudentDashboard: React.FC = () => {
  const { currentUser, moods, addMood, reports, supportRequests, setActiveTab } = useApp();
  const [selectedMood, setSelectedMood] = useState<MoodType>('Calm');
  const [moodNote, setMoodNote] = useState('');
  const [moodLoggedSuccess, setMoodLoggedSuccess] = useState(false);
  const [isHowToUseOpen, setIsHowToUseOpen] = useState(false);

  const handleMoodSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMood(selectedMood, moodNote);
    setMoodNote('');
    setMoodLoggedSuccess(true);
    setTimeout(() => setMoodLoggedSuccess(false), 3000);
  };

  const myReports = reports.filter(r => r.userId === currentUser?.id || r.isAnonymous);
  const mySupport = supportRequests.filter(s => s.userId === currentUser?.id);

  const moodList: { label: MoodType; emoji: string; color: string }[] = [
    { label: 'Happy', emoji: '🌟', color: 'from-amber-500/20 to-yellow-500/20 border-amber-500/40 text-amber-300' },
    { label: 'Calm', emoji: '🌿', color: 'from-teal-500/20 to-emerald-500/20 border-teal-500/40 text-teal-300' },
    { label: 'Okay', emoji: '☕', color: 'from-blue-500/20 to-cyan-500/20 border-blue-500/40 text-blue-300' },
    { label: 'Stressed', emoji: '⚡', color: 'from-orange-500/20 to-amber-500/20 border-orange-500/40 text-orange-300' },
    { label: 'Lonely', emoji: '🌙', color: 'from-indigo-500/20 to-purple-500/20 border-indigo-500/40 text-indigo-300' },
    { label: 'Sad', emoji: '🌧️', color: 'from-blue-600/20 to-indigo-600/20 border-blue-600/40 text-blue-400' },
    { label: 'Anxious', emoji: '🌊', color: 'from-rose-500/20 to-pink-500/20 border-rose-500/40 text-rose-300' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* 1. Welcome & Greeting Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center space-x-4">
            <img 
              src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"} 
              alt={currentUser?.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-teal-500/40 shadow-lg"
            />
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/30">
                  {currentUser?.hostelBlock || 'Aryabhata Hostel'}
                </span>
                <span className="text-xs text-slate-400">Room {currentUser?.roomNumber || '304'}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Welcome back, {currentUser?.name?.split(' ')[0]} 👋
              </h1>
              <p className="text-xs sm:text-sm text-teal-300/90 mt-1 font-medium">
                Take a deep breath. You are in a safe, confidential space.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button
              onClick={() => setIsHowToUseOpen(true)}
              className="px-4 py-3 rounded-2xl bg-slate-900 border border-teal-500/40 text-teal-300 hover:bg-slate-800 font-bold text-xs transition shadow-lg flex items-center space-x-2"
              title="How to Use SAATH"
            >
              <HelpCircle className="w-4 h-4 text-teal-400" />
              <span>How to Use</span>
            </button>
            <button
              onClick={() => setActiveTab('human-support')}
              className="px-4 py-3 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold text-xs border border-rose-500/30 transition flex items-center space-x-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Emergency SOS</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Clean Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div 
          onClick={() => setActiveTab('ai-wellness')}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-teal-500/50 transition cursor-pointer group shadow-xl flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 mb-3 group-hover:scale-110 transition">
              <HeartPulse className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base mb-1">AI Wellness & Diary</h3>
            <p className="text-xs text-slate-400">Daily mood check-ins and AI emotional support chat.</p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-teal-400 font-semibold">
            <span>Open Wellness</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        <div 
          onClick={() => setActiveTab('safespace')}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-indigo-500/50 transition cursor-pointer group shadow-xl flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-110 transition">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base mb-1">SafeSpace Reports</h3>
            <p className="text-xs text-slate-400">Confidential anti-ragging and bullying incident reports.</p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-indigo-400 font-semibold">
            <span>Open SafeSpace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        <div 
          onClick={() => setActiveTab('support-circle')}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-purple-500/50 transition cursor-pointer group shadow-xl flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-3 group-hover:scale-110 transition">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base mb-1">My Support Circle</h3>
            <p className="text-xs text-slate-400">Manage trusted contacts and parent emergency connections.</p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-purple-400 font-semibold">
            <span>Open Circle</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        <div 
          onClick={() => setActiveTab('human-support')}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-amber-500/50 transition cursor-pointer group shadow-xl flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base mb-1">Human Support & SOS</h3>
            <p className="text-xs text-slate-400">Book campus counsellors, wardens, and anti-ragging cells.</p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-amber-400 font-semibold">
            <span>Get Support</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

      </div>

      {/* 3. Daily Mood Check-In & Status Summary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Mood Check-In & Active Reports */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Daily Mood Check-In */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Smile className="w-5 h-5 text-teal-400" />
                  <span>Daily Mood Check-in</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">How are you feeling right now?</p>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-300">
                {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>

            {moodLoggedSuccess ? (
              <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-300 text-center text-sm font-medium flex items-center justify-center space-x-2 animate-fadeIn">
                <CheckCircle2 className="w-5 h-5 text-teal-400" />
                <span>Mood logged successfully! Check AI Wellness for personalized suggestions.</span>
              </div>
            ) : (
              <form onSubmit={handleMoodSubmit} className="space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {moodList.map(item => (
                    <button
                      type="button"
                      key={item.label}
                      onClick={() => setSelectedMood(item.label)}
                      className={`p-3.5 rounded-2xl border flex flex-col items-center justify-center space-y-1.5 transition ${selectedMood === item.label ? `${item.color} ring-2 ring-teal-400 shadow-lg` : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'}`}
                    >
                      <span className="text-2xl">{item.emoji}</span>
                      <span className="text-xs font-semibold">{item.label}</span>
                    </button>
                  ))}
                </div>

                <div>
                  <input
                    type="text"
                    value={moodNote}
                    onChange={(e) => setMoodNote(e.target.value)}
                    placeholder="Add a short note about your day (optional)..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-teal-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-teal-500/20"
                >
                  Record Today's Mood
                </button>
              </form>
            )}
          </div>

          {/* Active SafeSpace Reports */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-indigo-400" />
                <span>My SafeSpace Reports</span>
              </h2>
              <button 
                onClick={() => setActiveTab('safespace')}
                className="text-xs text-teal-400 font-semibold hover:underline flex items-center space-x-1"
              >
                <span>File New Report</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {myReports.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">No reports submitted yet. SafeSpace is completely confidential.</p>
            ) : (
              <div className="space-y-3">
                {myReports.slice(0, 3).map(rep => (
                  <div key={rep.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                          {rep.category}
                        </span>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          rep.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                          rep.status === 'Action in Progress' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                          'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                        }`}>
                          {rep.status}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-white">{rep.title}</p>
                      <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{rep.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Right Col: Support Sessions & Emergency SOS */}
        <div className="space-y-6">
          
          {/* Upcoming Support Appointments */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-purple-400" />
                <span>Support Sessions</span>
              </h2>
              <button 
                onClick={() => setActiveTab('human-support')}
                className="text-xs text-purple-400 font-semibold hover:underline"
              >
                Book
              </button>
            </div>

            {mySupport.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">No upcoming support sessions.</p>
            ) : (
              <div className="space-y-3">
                {mySupport.map(sup => (
                  <div key={sup.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-purple-300">{sup.supportType} with {sup.counsellorName}</span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30">
                        {sup.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 flex items-center space-x-1 mt-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{sup.preferredDate} at {sup.preferredTime}</span>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* AI Wellness Quick Banner */}
          <div className="bg-gradient-to-br from-teal-950/40 via-slate-900 to-indigo-950/40 border border-teal-500/30 rounded-3xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-teal-500/20 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-300 mb-3">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base mb-1">Gemini AI Wellness Companion</h3>
              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                Need someone to talk to about stress, sleep troubles, or homesickness? Our empathetic AI is available 24/7.
              </p>
              <button
                onClick={() => setActiveTab('ai-wellness')}
                className="w-full py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition shadow-lg"
              >
                Open AI Wellness Chat
              </button>
            </div>
          </div>

          {/* Emergency SOS Banner */}
          <div className="bg-rose-950/20 border border-rose-500/40 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">Need Urgent Assistance?</h3>
                <p className="text-[11px] text-rose-300">24/7 Hostel Warden & Security Helpline</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              If you or someone you know is in immediate danger or distress, trigger emergency SOS instantly.
            </p>
            <button
              onClick={() => setActiveTab('human-support')}
              className="w-full py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs transition shadow-lg shadow-rose-500/20"
            >
              Trigger Emergency SOS
            </button>
          </div>

        </div>

      </div>

      <HowToUseModal isOpen={isHowToUseOpen} onClose={() => setIsHowToUseOpen(false)} />
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { 
  HeartPulse, 
  Sparkles, 
  BookOpen, 
  Lock, 
  Smile, 
  Send, 
  PlusCircle, 
  Trash2, 
  ShieldCheck, 
  AlertTriangle,
  Calendar
} from 'lucide-react';
import { MoodType } from '../../types';

export const AIWellnessModule: React.FC = () => {
  const { 
    currentUser, 
    moods, 
    addMood, 
    diaryEntries, 
    addDiaryEntry, 
    deleteDiaryEntry, 
    chatMessages, 
    addChatMessage, 
    clearChat 
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'chat' | 'diary' | 'history'>('chat');
  const [inputMessage, setInputMessage] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Diary form state
  const [diaryTitle, setDiaryTitle] = useState('');
  const [diaryContent, setDiaryContent] = useState('');
  const [diaryMood, setDiaryMood] = useState<MoodType>('Calm');
  const [diaryEncrypted, setDiaryEncrypted] = useState(true);
  const [showDiaryForm, setShowDiaryForm] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isAiLoading) return;

    const userText = inputMessage;
    addChatMessage(userText, 'user');
    setInputMessage('');
    setIsAiLoading(true);

    try {
      const currentMood = moods[0]?.mood || 'neutral';
      const res = await fetch('/api/wellness-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: chatMessages,
          currentMood
        })
      });

      const data = await res.json();
      addChatMessage(data.reply || "I am here for you. Remember that taking deep breaths helps.", 'bot');
    } catch (error) {
      console.error(error);
      addChatMessage("I'm having a brief connection hiccup, but your feelings are valid. Would you like to connect with a campus counsellor?", 'bot');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleDiarySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!diaryTitle.trim() || !diaryContent.trim()) return;
    addDiaryEntry(diaryTitle, diaryContent, diaryMood, diaryEncrypted);
    setDiaryTitle('');
    setDiaryContent('');
    setShowDiaryForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold mb-2">
            <HeartPulse className="w-3.5 h-3.5" />
            <span>Module 1 — AI Emotional Wellness</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Your Emotional Health & AI Companion</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Private journals, mood tracking, and empathetic guidance powered by Gemini AI.
          </p>
        </div>

        {/* Sub-tab Switcher */}
        <div className="flex items-center bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveSubTab('chat')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center space-x-2 ${activeSubTab === 'chat' ? 'bg-teal-500 text-slate-950 shadow-lg' : 'text-slate-400 hover:text-white'}`}
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Wellness Chat</span>
          </button>
          <button
            onClick={() => setActiveSubTab('diary')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center space-x-2 ${activeSubTab === 'diary' ? 'bg-teal-500 text-slate-950 shadow-lg' : 'text-slate-400 hover:text-white'}`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Private Diary</span>
          </button>
          <button
            onClick={() => setActiveSubTab('history')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center space-x-2 ${activeSubTab === 'history' ? 'bg-teal-500 text-slate-950 shadow-lg' : 'text-slate-400 hover:text-white'}`}
          >
            <Calendar className="w-4 h-4" />
            <span>Mood History</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: AI WELLNESS CHAT */}
      {activeSubTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Chat Window */}
          <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-3xl flex flex-col h-[650px] shadow-2xl overflow-hidden">
            
            {/* Chat Header */}
            <div className="px-6 py-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center text-white shadow-md">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">SAATH AI Companion</h3>
                  <p className="text-[11px] text-teal-400 flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
                    <span>Empathetic, confidential & supportive</span>
                  </p>
                </div>
              </div>
              <button
                onClick={clearChat}
                className="text-xs text-slate-400 hover:text-rose-400 transition px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800"
              >
                Clear Conversation
              </button>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {chatMessages.map(msg => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xl rounded-2xl px-5 py-3.5 text-sm leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-teal-500 text-slate-950 font-medium rounded-br-none shadow-lg shadow-teal-500/10' 
                      : 'bg-slate-950 text-slate-200 border border-slate-800 rounded-bl-none shadow-lg'
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                    <span className={`text-[10px] block mt-1.5 text-right ${msg.sender === 'user' ? 'text-slate-800' : 'text-slate-500'}`}>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}
              {isAiLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl px-5 py-3.5 text-slate-400 text-sm flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-teal-400 animate-spin" />
                    <span>SAATH AI is thinking compassionately...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-4 bg-slate-950 border-t border-slate-800 flex items-center space-x-3">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Share your thoughts, academic stress, or homesickness..."
                className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
              />
              <button
                type="submit"
                disabled={isAiLoading || !inputMessage.trim()}
                className="p-3 rounded-2xl bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 transition shadow-lg shadow-teal-500/20"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>

          </div>

          {/* Sidebar Guidelines */}
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
              <h3 className="font-bold text-white text-sm mb-3 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                <span>AI Ethics & Privacy</span>
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                SAATH AI is designed to support your mental wellness through empathetic conversation. It does not diagnose medical conditions or replace professional therapy.
              </p>
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-[11px] text-teal-300">
                🔒 All conversations are encrypted and kept strictly confidential.
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
              <h3 className="font-bold text-white text-sm mb-3">Suggested Topics</h3>
              <div className="space-y-2">
                <button 
                  onClick={() => setInputMessage("I'm feeling very homesick this week. How can I cope?")}
                  className="w-full text-left p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-xs text-slate-300 transition border border-slate-800"
                >
                  "I'm feeling very homesick this week..."
                </button>
                <button 
                  onClick={() => setInputMessage("Mid-sem exams are stressing me out and I can't sleep.")}
                  className="w-full text-left p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-xs text-slate-300 transition border border-slate-800"
                >
                  "Mid-sem exams are stressing me out..."
                </button>
                <button 
                  onClick={() => setInputMessage("Can you suggest some quick mindfulness exercises?")}
                  className="w-full text-left p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-xs text-slate-300 transition border border-slate-800"
                >
                  "Suggest some quick mindfulness exercises"
                </button>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* SUB-TAB 2: PRIVATE DIARY */}
      {activeSubTab === 'diary' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">Private Encrypted Journal</h2>
              <p className="text-xs text-slate-400">Your personal space for reflection. Strictly private by default.</p>
            </div>
            <button
              onClick={() => setShowDiaryForm(!showDiaryForm)}
              className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition shadow-lg flex items-center space-x-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>New Diary Entry</span>
            </button>
          </div>

          {showDiaryForm && (
            <div className="bg-slate-900 border border-teal-500/40 rounded-3xl p-6 shadow-2xl animate-fadeIn">
              <h3 className="font-bold text-white text-base mb-4">Write New Entry</h3>
              <form onSubmit={handleDiarySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Title</label>
                    <input
                      type="text"
                      required
                      value={diaryTitle}
                      onChange={(e) => setDiaryTitle(e.target.value)}
                      placeholder="e.g. Peaceful evening walk"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Current Mood</label>
                    <select
                      value={diaryMood}
                      onChange={(e) => setDiaryMood(e.target.value as MoodType)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
                    >
                      <option value="Happy">Happy 🌟</option>
                      <option value="Calm">Calm 🌿</option>
                      <option value="Okay">Okay ☕</option>
                      <option value="Stressed">Stressed ⚡</option>
                      <option value="Lonely">Lonely 🌙</option>
                      <option value="Sad">Sad 🌧️</option>
                      <option value="Anxious">Anxious 🌊</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Content / Thoughts</label>
                  <textarea
                    required
                    rows={4}
                    value={diaryContent}
                    onChange={(e) => setDiaryContent(e.target.value)}
                    placeholder="Write your honest thoughts here..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center space-x-2 text-xs text-teal-400">
                    <Lock className="w-4 h-4" />
                    <span>Encrypted & private (never shared automatically)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowDiaryForm(false)}
                      className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold shadow-lg"
                    >
                      Save Entry
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {diaryEntries.length === 0 ? (
            <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-3xl">
              <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400 text-sm">No diary entries yet. Click above to start writing.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {diaryEntries.map(entry => (
                <div key={entry.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-teal-500/10 text-teal-400 border border-teal-500/30">
                        {entry.mood}
                      </span>
                      <button
                        onClick={() => deleteDiaryEntry(entry.id)}
                        className="text-slate-500 hover:text-rose-400 transition"
                        title="Delete entry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{entry.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{entry.content}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                    <span>{new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span className="flex items-center space-x-1 text-teal-400">
                      <Lock className="w-3 h-3" />
                      <span>Encrypted</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 3: MOOD HISTORY */}
      {activeSubTab === 'history' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div>
            <h2 className="text-xl font-bold text-white">Your Mood History & Patterns</h2>
            <p className="text-xs text-slate-400">Track your emotional well-being over the past week.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {moods.map((m, idx) => (
              <div key={m.id || idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xl">
                    {m.mood === 'Happy' ? '🌟' : m.mood === 'Calm' ? '🌿' : m.mood === 'Stressed' ? '⚡' : m.mood === 'Lonely' ? '🌙' : '☕'}
                  </span>
                  <span className="text-xs font-bold text-teal-400">{m.mood}</span>
                </div>
                <p className="text-xs text-slate-300 line-clamp-2">{m.note || 'No note added.'}</p>
                <p className="text-[10px] text-slate-500 mt-2">{new Date(m.date).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

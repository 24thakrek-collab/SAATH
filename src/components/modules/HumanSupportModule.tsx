import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { 
  UserCheck, 
  PhoneCall, 
  Calendar, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Building,
  Mail,
  Phone
} from 'lucide-react';
import { SupportType } from '../../types';

export const HumanSupportModule: React.FC = () => {
  const { addSupportRequest, supportRequests, currentUser } = useApp();
  const [showBooking, setShowBooking] = useState(false);

  // Booking form state
  const [supportType, setSupportType] = useState<SupportType>('Counsellor');
  const [preferredDate, setPreferredDate] = useState('2026-12-06');
  const [preferredTime, setPreferredTime] = useState('14:00');
  const [notes, setNotes] = useState('');
  const [success, setSuccess] = useState(false);
  const [sosTriggered, setSosTriggered] = useState(false);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addSupportRequest({
      supportType,
      preferredDate,
      preferredTime,
      notes
    });
    setNotes('');
    setShowBooking(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 4000);
  };

  const triggerSOS = () => {
    setSosTriggered(true);
    setTimeout(() => setSosTriggered(false), 6000);
  };

  const myRequests = supportRequests.filter(s => s.userId === currentUser?.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-2">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Module 4 — Smart Human Support & Emergency SOS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Campus Counsellors & Wardens</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Connect directly with verified mental health counsellors, chief wardens, and anti-ragging committees.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={triggerSOS}
            className="px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm transition shadow-lg shadow-rose-600/20 flex items-center space-x-2 animate-pulse"
          >
            <PhoneCall className="w-5 h-5" />
            <span>Emergency SOS</span>
          </button>
          <button
            onClick={() => setShowBooking(!showBooking)}
            className="px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-amber-500/20 flex items-center space-x-2"
          >
            <Calendar className="w-5 h-5" />
            <span>Book Appointment</span>
          </button>
        </div>
      </div>

      {sosTriggered && (
        <div className="p-6 rounded-3xl bg-rose-950/40 border border-rose-500/60 text-rose-200 shadow-2xl animate-bounce space-y-2">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-7 h-7 text-rose-400 shrink-0" />
            <h3 className="font-extrabold text-lg text-white">EMERGENCY SOS ALERT BROADCASTED</h3>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed">
            Campus Chief Warden, Hostel Security, and your Primary Emergency Contact (Sunita Sharma) have been instantly alerted with your location (Block C, Room 304). Stay calm, campus security is en route.
          </p>
        </div>
      )}

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm font-medium flex items-center space-x-3 shadow-xl">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>Appointment request submitted successfully. You will receive a confirmation notification shortly.</span>
        </div>
      )}

      {/* Booking Modal */}
      {showBooking && (
        <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl animate-fadeIn">
          <h3 className="font-bold text-white text-lg mb-4">Book Support Appointment</h3>
          <form onSubmit={handleBookingSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Support Category</label>
                <select
                  value={supportType}
                  onChange={(e) => setSupportType(e.target.value as SupportType)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                >
                  <option value="Counsellor">Campus Counsellor (Dr. Ananya Sen)</option>
                  <option value="Warden">Hostel Warden (Col. Rajesh Verma)</option>
                  <option value="Anti-Ragging Committee">Anti-Ragging Committee</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Preferred Date</label>
                <input
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Preferred Time</label>
                <input
                  type="time"
                  required
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Notes / Reason for Session</label>
              <textarea
                required
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Briefly describe what you'd like to discuss..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setShowBooking(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shadow-lg"
              >
                Confirm Booking Request
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Directory Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Counsellor Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-4 mb-4">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150" 
                alt="Dr. Ananya Sen" 
                className="w-14 h-14 rounded-2xl object-cover border border-amber-500/40"
              />
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  Lead Psychologist
                </span>
                <h3 className="text-base font-bold text-white mt-1">Dr. Ananya Sen</h3>
                <p className="text-xs text-slate-400">Wellness Centre, Block A</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Specialized in student stress management, academic anxiety, homesickness, and emotional counselling.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>+91 91234 56789</span>
            <button onClick={() => setShowBooking(true)} className="text-amber-400 font-semibold hover:underline">Book Session</button>
          </div>
        </div>

        {/* Warden Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-4 mb-4">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" 
                alt="Col. Rajesh Verma" 
                className="w-14 h-14 rounded-2xl object-cover border border-amber-500/40"
              />
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/30">
                  Chief Warden
                </span>
                <h3 className="text-base font-bold text-white mt-1">Col. Rajesh Verma</h3>
                <p className="text-xs text-slate-400">Administrative Block</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Oversees hostel security, disciplinary welfare, room allocations, and campus safety protocols.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>+91 99887 76655</span>
            <button onClick={() => setShowBooking(true)} className="text-amber-400 font-semibold hover:underline">Contact Warden</button>
          </div>
        </div>

        {/* Anti-Ragging Cell */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/40 flex items-center justify-center text-rose-400">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-300 border border-rose-500/30">
                  24/7 Committee
                </span>
                <h3 className="text-base font-bold text-white mt-1">Anti-Ragging Cell</h3>
                <p className="text-xs text-slate-400">National Helpline Connected</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Strict enforcement against ragging with immediate inquiry committee response and confidential reporting.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Toll-Free: 1800-180-5522</span>
            <span className="text-rose-400 font-semibold">Active 24/7</span>
          </div>
        </div>

      </div>

      {/* Support Requests History */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <h2 className="text-xl font-bold text-white">Your Appointment Requests</h2>

        {myRequests.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-6">No support appointments booked yet.</p>
        ) : (
          <div className="space-y-4">
            {myRequests.map(req => (
              <div key={req.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-bold text-amber-300">{req.supportType}</span>
                    <span className="text-xs text-slate-400">with {req.counsellorName}</span>
                  </div>
                  <p className="text-sm font-semibold text-white">{req.notes}</p>
                  <p className="text-xs text-slate-400 mt-1 flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>{req.preferredDate} at {req.preferredTime}</span>
                  </p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

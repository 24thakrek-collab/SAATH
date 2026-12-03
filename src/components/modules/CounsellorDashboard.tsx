import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { 
  UserCheck, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  FileText, 
  Sparkles,
  Users
} from 'lucide-react';
import { SupportStatus } from '../../types';

export const CounsellorDashboard: React.FC = () => {
  const { currentUser, supportRequests, updateSupportRequestStatus } = useApp();
  const [filter, setFilter] = useState<string>('All');

  const myAssignedRequests = supportRequests.filter(s => s.supportType === 'Counsellor');

  const handleStatusChange = (id: string, status: SupportStatus) => {
    updateSupportRequestStatus(id, status);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <img 
              src={currentUser?.avatar || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150"} 
              alt={currentUser?.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500/40"
            />
            <div>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                Lead Psychologist Portal
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                {currentUser?.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Managing student counselling sessions and wellness appointments.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 bg-slate-950 px-4 py-3 rounded-2xl border border-slate-800">
            <Users className="w-5 h-5 text-indigo-400" />
            <div>
              <p className="text-[11px] text-slate-400">Total Cases</p>
              <p className="text-lg font-extrabold text-white">{myAssignedRequests.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-white">Assigned Student Counselling Requests</h2>
          <div className="flex items-center space-x-2 text-xs">
            {['All', 'Pending', 'Scheduled', 'Completed'].map(tab => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 rounded-xl font-semibold transition ${filter === tab ? 'bg-indigo-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {myAssignedRequests.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-12">No assigned counselling requests at the moment.</p>
        ) : (
          <div className="space-y-4">
            {myAssignedRequests.filter(req => filter === 'All' || req.status === filter).map(req => (
              <div key={req.id} className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-indigo-300">{req.studentName}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      req.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                      req.status === 'Scheduled' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30' :
                      'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}>
                      {req.status}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-white">Notes: {req.notes}</p>
                  <p className="text-xs text-slate-400 flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>Preferred Session: {req.preferredDate} at {req.preferredTime}</span>
                  </p>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <select
                    value={req.status}
                    onChange={(e) => handleStatusChange(req.id, e.target.value as SupportStatus)}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

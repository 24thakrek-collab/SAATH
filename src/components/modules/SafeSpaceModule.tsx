import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { 
  ShieldCheck, 
  AlertTriangle, 
  PlusCircle, 
  CheckCircle2, 
  Clock, 
  Building, 
  Lock, 
  FileText,
  UserCheck
} from 'lucide-react';
import { SafeSpaceCategory, SeverityLevel } from '../../types';

export const SafeSpaceModule: React.FC = () => {
  const { currentUser, reports, addReport } = useApp();
  const [showForm, setShowForm] = useState(false);

  // Form state
  const [category, setCategory] = useState<SafeSpaceCategory>('Ragging');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Block C, Common Area');
  const [severity, setSeverity] = useState<SeverityLevel>('Medium');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    addReport({
      category,
      title,
      description,
      location,
      isAnonymous,
      severity,
      routingDepartment: category === 'Ragging' ? 'Anti-Ragging Committee' : 'Hostel Welfare & Discipline Office'
    });

    setTitle('');
    setDescription('');
    setShowForm(false);
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Module 2 — SafeSpace Anti-Ragging & Bullying Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">SafeSpace Incident Reporting</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Zero tolerance for ragging, harassment, or threats. Submit confidential reports tracked securely by campus authorities.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition shadow-lg shadow-indigo-600/20 flex items-center space-x-2"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Report New Incident</span>
        </button>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm font-medium flex items-center space-x-3 shadow-xl">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>Incident report submitted successfully. It has been routed securely to authorized wardens with your chosen privacy setting.</span>
        </div>
      )}

      {/* Report Form Modal / Drawer */}
      {showForm && (
        <div className="bg-slate-900 border border-indigo-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl animate-fadeIn">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-300">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">Submit SafeSpace Incident Report</h3>
                <p className="text-xs text-slate-400">Handled with strict confidentiality under national anti-ragging guidelines.</p>
              </div>
            </div>
            <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white text-xs font-semibold">Cancel</button>
          </div>

          <form onSubmit={handleSubmitReport} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Incident Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as SafeSpaceCategory)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                >
                  <option value="Ragging">Ragging</option>
                  <option value="Bullying">Bullying</option>
                  <option value="Harassment">Harassment</option>
                  <option value="Threats">Threats</option>
                  <option value="Roommate conflicts">Roommate conflicts</option>
                  <option value="Other">Other safety concern</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Severity Level</label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value as SeverityLevel)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                >
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                  <option value="Urgent">Urgent / Immediate Action</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Location / Hostel Block</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Block C Recreation Room"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Incident Title / Summary</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Brief title summarizing the incident"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Detailed Description</label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide dates, times, names (if known), and details of what happened..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="flex items-center space-x-3">
                <Lock className="w-5 h-5 text-teal-400" />
                <div>
                  <p className="text-xs font-bold text-white">File Report Anonymously</p>
                  <p className="text-[11px] text-slate-400">Your identity will be completely hidden from students and faculty except chief warden.</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="w-5 h-5 accent-teal-500 rounded cursor-pointer"
              />
            </div>

            <div className="flex justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/20"
              >
                Submit Confidential Report
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reports List */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <h2 className="text-xl font-bold text-white">Submitted Reports & Status Tracking</h2>

        {reports.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-12">No reports recorded in the system.</p>
        ) : (
          <div className="space-y-4">
            {reports.map(rep => (
              <div key={rep.id} className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                      {rep.category}
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      rep.severity === 'Urgent' || rep.severity === 'High' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}>
                      {rep.severity} Priority
                    </span>
                    <span className="text-xs text-slate-400">• {rep.location}</span>
                  </div>
                  <h3 className="text-base font-bold text-white">{rep.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{rep.description}</p>
                  <p className="text-[11px] text-slate-500">
                    Submitted by: <span className="text-teal-400 font-medium">{rep.isAnonymous ? 'Anonymous Student' : rep.studentName}</span> on {new Date(rep.date).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex flex-col items-end space-y-2 shrink-0">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    rep.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                    rep.status === 'Action in Progress' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                    'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                  }`}>
                    {rep.status}
                  </span>
                  {rep.assignedTo && (
                    <span className="text-[11px] text-slate-400">Assigned to: {rep.assignedTo}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { 
  BarChart3, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Building, 
  Users,
  Search,
  Filter,
  ArrowUpRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { ReportStatus, SafeSpaceReport } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { currentUser, reports, updateReportStatus } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedReport, setSelectedReport] = useState<SafeSpaceReport | null>(null);
  const [adminNoteInput, setAdminNoteInput] = useState('');

  const totalReports = reports.length;
  const pendingReports = reports.filter(r => r.status === 'Submitted' || r.status === 'Under Review').length;
  const resolvedReports = reports.filter(r => r.status === 'Resolved').length;
  const urgentReports = reports.filter(r => r.severity === 'Urgent' || r.severity === 'High').length;

  // Chart data for categories
  const categoryCounts = reports.reduce((acc: Record<string, number>, r) => {
    acc[r.category] = (acc[r.category] || 0) + 1;
    return acc;
  }, {});

  const categoryData = Object.keys(categoryCounts).map(cat => ({
    name: cat,
    count: categoryCounts[cat]
  }));

  const weeklyTrendData = [
    { day: 'Mon', incidents: 2 },
    { day: 'Tue', incidents: 1 },
    { day: 'Wed', incidents: 4 },
    { day: 'Thu', incidents: 3 },
    { day: 'Fri', incidents: 5 },
    { day: 'Sat', incidents: 2 },
    { day: 'Sun', incidents: 1 },
  ];

  const COLORS = ['#14b8a6', '#6366f1', '#a855f7', '#f43f5e', '#f59e0b', '#3b82f6'];

  const filteredReports = reports.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchTerm.toLowerCase()) || r.description.toLowerCase().includes(searchTerm.toLowerCase()) || r.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = (id: string, newStatus: ReportStatus) => {
    updateReportStatus(id, newStatus, adminNoteInput, currentUser?.name);
    setAdminNoteInput('');
    setSelectedReport(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-purple-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-lg">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30">
                Chief Warden & Administrator Portal
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                {currentUser?.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Hostel Safety Insights, Anti-Ragging Enforcement, and Incident Assignment Workflow.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-slate-950 px-4 py-2.5 rounded-2xl border border-slate-800 text-center">
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Urgent Alerts</p>
              <p className="text-xl font-extrabold text-rose-400">{urgentReports}</p>
            </div>
            <div className="bg-slate-950 px-4 py-2.5 rounded-2xl border border-slate-800 text-center">
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Pending Review</p>
              <p className="text-xl font-extrabold text-amber-400">{pendingReports}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Reports</span>
            <ShieldCheck className="w-5 h-5 text-teal-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">{totalReports}</p>
          <p className="text-xs text-teal-400 mt-1 flex items-center space-x-1">
            <span>+2 new today</span>
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pending Review</span>
            <Clock className="w-5 h-5 text-amber-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">{pendingReports}</p>
          <p className="text-xs text-amber-400 mt-1">Requires warden attention</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Resolved Cases</span>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">{resolvedReports}</p>
          <p className="text-xs text-emerald-400 mt-1">Successfully closed</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Safety Index</span>
            <BarChart3 className="w-5 h-5 text-purple-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">94.2%</p>
          <p className="text-xs text-purple-400 mt-1">Optimal hostel security</p>
        </div>

      </div>

      {/* Analytics Charts with Recharts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Weekly Trend Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <h2 className="text-lg font-bold text-white mb-4">Weekly Incident Trends</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyTrendData}>
                <XAxis dataKey="day" stroke="#64748b" textAnchor="end" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '1rem', color: '#f8fafc' }}
                />
                <Bar dataKey="incidents" fill="#14b8a6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <h2 className="text-lg font-bold text-white mb-4">Incident Categories Breakdown</h2>
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {categoryData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '1rem', color: '#f8fafc' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Reports Management Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-white">SafeSpace Incident Management</h2>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search reports..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 pl-9 text-xs text-slate-100 focus:outline-none focus:border-purple-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
            >
              <option value="All">All Statuses</option>
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Action in Progress">Action in Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        {filteredReports.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-12">No reports match your filters.</p>
        ) : (
          <div className="space-y-4">
            {filteredReports.map(rep => (
              <div key={rep.id} className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/30">
                      {rep.category}
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      rep.severity === 'Urgent' || rep.severity === 'High' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}>
                      {rep.severity}
                    </span>
                    <span className="text-xs text-slate-400">• {rep.location}</span>
                  </div>
                  <h3 className="text-base font-bold text-white">{rep.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{rep.description}</p>
                  <p className="text-[11px] text-slate-500">
                    Reported by: <span className="text-teal-400 font-medium">{rep.isAnonymous ? 'Anonymous Student' : rep.studentName}</span>
                  </p>
                </div>

                <div className="flex flex-col items-end space-y-3 shrink-0 w-full md:w-auto">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    rep.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                    rep.status === 'Action in Progress' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                    'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                  }`}>
                    {rep.status}
                  </span>

                  <div className="flex items-center space-x-2">
                    <select
                      value={rep.status}
                      onChange={(e) => handleUpdateStatus(rep.id, e.target.value as ReportStatus)}
                      className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                    >
                      <option value="Submitted">Submitted</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Action in Progress">Action in Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

import React from 'react';
import { useApp } from '../store/AppContext';
import { Bell, CheckCheck, ShieldCheck, HeartPulse, Calendar, AlertTriangle } from 'lucide-react';

export const NotificationsPage: React.FC = () => {
  const { currentUser, notifications, markNotificationRead, markAllNotificationsRead } = useApp();

  const userNotifications = notifications.filter(n => currentUser?.role === 'admin' ? n.userId === 'user_admin_1' : n.userId === currentUser?.id || n.userId === 'all');

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      
      <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
            <Bell className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-white">Notifications & Alerts</h1>
            <p className="text-xs text-slate-400">Stay updated with appointments, safe space updates, and wellness reminders.</p>
          </div>
        </div>

        {userNotifications.length > 0 && (
          <button
            onClick={markAllNotificationsRead}
            className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-teal-400 hover:bg-slate-800 transition flex items-center space-x-2"
          >
            <CheckCheck className="w-4 h-4" />
            <span>Mark all as read</span>
          </button>
        )}
      </div>

      {userNotifications.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-3xl">
          <Bell className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 text-sm">No notifications right now.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {userNotifications.map(notif => (
            <div 
              key={notif.id}
              onClick={() => markNotificationRead(notif.id)}
              className={`p-5 rounded-2xl border transition cursor-pointer flex items-start space-x-4 ${
                notif.read ? 'bg-slate-900/60 border-slate-800 text-slate-400' : 'bg-slate-900 border-teal-500/40 text-white shadow-lg'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 shrink-0 mt-0.5">
                {notif.type === 'report' ? <ShieldCheck className="w-5 h-5" /> :
                 notif.type === 'wellness' ? <HeartPulse className="w-5 h-5" /> :
                 notif.type === 'support' ? <Calendar className="w-5 h-5" /> :
                 <AlertTriangle className="w-5 h-5" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-sm text-white">{notif.title}</h3>
                  <span className="text-[10px] text-slate-500">{new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{notif.message}</p>
              </div>
              {!notif.read && (
                <span className="w-2.5 h-2.5 rounded-full bg-teal-400 shrink-0 mt-2" />
              )}
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { 
  Users, 
  PlusCircle, 
  Trash2, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Bell, 
  CheckCircle2,
  Heart
} from 'lucide-react';

export const SupportCircleModule: React.FC = () => {
  const { trustedContacts, addContact, deleteContact } = useApp();
  const [showForm, setShowForm] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('Parent');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notifyOnAlert, setNotifyOnAlert] = useState(true);
  const [isEmergencySOS, setIsEmergencySOS] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    addContact({
      name,
      relationship,
      phone,
      email,
      notifyOnAlert,
      isEmergencySOS
    });

    setName('');
    setPhone('');
    setEmail('');
    setShowForm(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Module 3 — My Support Circle</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Trusted Contacts & Emergency Network</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Build your personal support circle of parents, roommates, and mentors for instant assistance.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm transition shadow-lg shadow-purple-600/20 flex items-center space-x-2"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Add Trusted Contact</span>
        </button>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm font-medium flex items-center space-x-3 shadow-xl">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>Trusted contact added successfully to your support circle.</span>
        </div>
      )}

      {/* Add Contact Modal */}
      {showForm && (
        <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl animate-fadeIn">
          <h3 className="font-bold text-white text-lg mb-4">Add New Trusted Contact</h3>
          <form onSubmit={handleAddContact} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Contact Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramesh Sharma (Father)"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Relationship</label>
                <select
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
                >
                  <option value="Parent">Parent</option>
                  <option value="Sibling">Sibling</option>
                  <option value="Roommate">Roommate</option>
                  <option value="Mentor">Campus Mentor</option>
                  <option value="Friend">Friend</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@example.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="flex items-center space-x-6 py-2">
              <label className="flex items-center space-x-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isEmergencySOS}
                  onChange={(e) => setIsEmergencySOS(e.target.checked)}
                  className="w-4 h-4 accent-purple-500 rounded"
                />
                <span>Include in Emergency SOS Circle</span>
              </label>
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
                className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg"
              >
                Save Contact
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Contacts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trustedContacts.map(contact => (
          <div key={contact.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30">
                  {contact.relationship}
                </span>
                {contact.isEmergencySOS && (
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center space-x-1">
                    <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
                    <span>Emergency SOS</span>
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{contact.name}</h3>
              <div className="space-y-1.5 text-xs text-slate-400">
                <p className="flex items-center space-x-2">
                  <Phone className="w-3.5 h-3.5 text-purple-400" />
                  <span>{contact.phone}</span>
                </p>
                {contact.email && (
                  <p className="flex items-center space-x-2">
                    <Mail className="w-3.5 h-3.5 text-purple-400" />
                    <span>{contact.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">Auto-notify on SOS alert</span>
              <button
                onClick={() => deleteContact(contact.id)}
                className="p-2 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition"
                title="Remove contact"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

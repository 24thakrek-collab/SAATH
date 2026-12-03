import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  MoodEntry,
  DiaryEntry,
  SafeSpaceReport,
  TrustedContact,
  SupportRequest,
  AppNotification,
  ChatMessage,
  MoodType,
  ReportStatus,
  SupportStatus,
  SafeSpaceCategory
} from '../types';

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  moods: MoodEntry[];
  addMood: (mood: MoodType, note?: string) => void;
  diaryEntries: DiaryEntry[];
  addDiaryEntry: (title: string, content: string, mood: MoodType, isEncrypted: boolean) => void;
  deleteDiaryEntry: (id: string) => void;
  reports: SafeSpaceReport[];
  addReport: (report: Omit<SafeSpaceReport, 'id' | 'date' | 'status' | 'userId' | 'studentName'>) => void;
  updateReportStatus: (id: string, status: ReportStatus, adminNotes?: string, assignedTo?: string) => void;
  trustedContacts: TrustedContact[];
  addContact: (contact: Omit<TrustedContact, 'id' | 'userId'>) => void;
  deleteContact: (id: string) => void;
  supportRequests: SupportRequest[];
  addSupportRequest: (request: Omit<SupportRequest, 'id' | 'status' | 'userId' | 'studentName'>) => void;
  updateSupportRequestStatus: (id: string, status: SupportStatus) => void;
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  chatMessages: ChatMessage[];
  addChatMessage: (text: string, sender: 'user' | 'bot') => void;
  clearChat: () => void;
  demoLogin: (role: UserRole) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_USERS: Record<UserRole, User> = {
  student: {
    id: 'user_student_1',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@hostel.edu.in',
    role: 'student',
    hostelBlock: 'Block C - Aryabhata Hostel',
    roomNumber: 'C-304',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
  },
  counsellor: {
    id: 'user_counsellor_1',
    name: 'Dr. Ananya Sen',
    email: 'ananya.sen@hostel.edu.in',
    role: 'counsellor',
    hostelBlock: 'Wellness Centre, Block A',
    phone: '+91 91234 56789',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'
  },
  admin: {
    id: 'user_admin_1',
    name: 'Col. Rajesh Verma (Chief Warden)',
    email: 'warden.admin@hostel.edu.in',
    role: 'admin',
    hostelBlock: 'Administrative Block',
    phone: '+91 99887 76655',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
  }
};

const INITIAL_MOODS: MoodEntry[] = [
  { id: 'm1', userId: 'user_student_1', mood: 'Stressed', note: 'Mid-semester exams coming up and algorithm assignment pending.', date: new Date(Date.now() - 86400000 * 3).toISOString() },
  { id: 'm2', userId: 'user_student_1', mood: 'Lonely', note: 'Missing home cooked food and family dinner.', date: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: 'm3', userId: 'user_student_1', mood: 'Calm', note: 'Studying in the campus library with friends.', date: new Date(Date.now() - 86400000).toISOString() },
  { id: 'm4', userId: 'user_student_1', mood: 'Happy', note: 'Coding marathon went great for the hackathon project!', date: new Date().toISOString() },
];

const INITIAL_DIARY: DiaryEntry[] = [
  {
    id: 'd1',
    userId: 'user_student_1',
    title: 'Reflections on Hostel Life',
    content: 'Living away from home has its ups and downs. Today I felt a bit homesick during lunch, but evening badminton match with roommates really cheered me up. Grateful for SAATH support circle.',
    mood: 'Calm',
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    isEncrypted: true
  }
];

const INITIAL_REPORTS: SafeSpaceReport[] = [
  {
    id: 'rep_1',
    userId: 'user_student_1',
    studentName: 'Aarav Sharma',
    category: 'Roommate conflicts',
    title: 'Dispute regarding quiet hours and cleanliness',
    description: 'Repeated friction with roommate over late night noise and shared chores.',
    date: new Date(Date.now() - 86400000 * 4).toISOString(),
    location: 'Block C, Room 304',
    isAnonymous: false,
    status: 'Under Review',
    severity: 'Low',
    assignedTo: 'Dr. Ananya Sen',
    routingDepartment: 'Hostel Welfare Office'
  },
  {
    id: 'rep_2',
    userId: 'user_student_2',
    studentName: 'Anonymous Student',
    category: 'Ragging',
    title: 'Inappropriate questioning in common room',
    description: 'Senior students asking freshers to gather late at night in recreation hall.',
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    location: 'Recreation Hall B',
    isAnonymous: true,
    status: 'Action in Progress',
    severity: 'High',
    assignedTo: 'Col. Rajesh Verma',
    routingDepartment: 'Anti-Ragging Committee'
  }
];

const INITIAL_CONTACTS: TrustedContact[] = [
  {
    id: 'tc_1',
    userId: 'user_student_1',
    name: 'Sunita Sharma (Mother)',
    relationship: 'Parent',
    phone: '+91 98111 22334',
    email: 'sunita.sharma@gmail.com',
    notifyOnAlert: true,
    isEmergencySOS: true
  },
  {
    id: 'tc_2',
    userId: 'user_student_1',
    name: 'Rohan Mehra',
    relationship: 'Best Friend / Roommate',
    phone: '+91 97222 33445',
    email: 'rohan.m@hostel.edu.in',
    notifyOnAlert: true,
    isEmergencySOS: false
  }
];

const INITIAL_SUPPORT_REQUESTS: SupportRequest[] = [
  {
    id: 'sr_1',
    userId: 'user_student_1',
    studentName: 'Aarav Sharma',
    supportType: 'Counsellor',
    preferredDate: '2026-12-05',
    preferredTime: '15:00',
    notes: 'Feeling overwhelmed with academic anxiety and sleep issues.',
    status: 'Scheduled',
    counsellorName: 'Dr. Ananya Sen'
  }
];

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif_1',
    userId: 'user_student_1',
    title: 'Counselling Appointment Confirmed',
    message: 'Your session with Dr. Ananya Sen is confirmed for Dec 5, 2026 at 3:00 PM.',
    timestamp: new Date().toISOString(),
    read: false,
    type: 'support'
  },
  {
    id: 'notif_2',
    userId: 'user_admin_1',
    title: 'High Priority SafeSpace Report',
    message: 'New incident reported in Recreation Hall B requiring administrative review.',
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    read: false,
    type: 'report'
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>('landing');

  const [moods, setMoods] = useState<MoodEntry[]>(() => {
    const saved = localStorage.getItem('saath_moods');
    return saved ? JSON.parse(saved) : INITIAL_MOODS;
  });

  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>(() => {
    const saved = localStorage.getItem('saath_diary');
    return saved ? JSON.parse(saved) : INITIAL_DIARY;
  });

  const [reports, setReports] = useState<SafeSpaceReport[]>(() => {
    const saved = localStorage.getItem('saath_reports');
    return saved ? JSON.parse(saved) : INITIAL_REPORTS;
  });

  const [trustedContacts, setTrustedContacts] = useState<TrustedContact[]>(() => {
    const saved = localStorage.getItem('saath_contacts');
    return saved ? JSON.parse(saved) : INITIAL_CONTACTS;
  });

  const [supportRequests, setSupportRequests] = useState<SupportRequest[]>(() => {
    const saved = localStorage.getItem('saath_support');
    return saved ? JSON.parse(saved) : INITIAL_SUPPORT_REQUESTS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('saath_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_1',
      sender: 'bot',
      text: "Hello Aarav! I'm SAATH AI, your personal wellness companion. How are you feeling today? You can share anything on your mind—stress, homesickness, or study pressure.",
      timestamp: new Date().toISOString()
    }
  ]);

  useEffect(() => {
    localStorage.setItem('saath_moods', JSON.stringify(moods));
  }, [moods]);

  useEffect(() => {
    localStorage.setItem('saath_diary', JSON.stringify(diaryEntries));
  }, [diaryEntries]);

  useEffect(() => {
    localStorage.setItem('saath_reports', JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem('saath_contacts', JSON.stringify(trustedContacts));
  }, [trustedContacts]);

  useEffect(() => {
    localStorage.setItem('saath_support', JSON.stringify(supportRequests));
  }, [supportRequests]);

  useEffect(() => {
    localStorage.setItem('saath_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const demoLogin = (role: UserRole) => {
    const user = INITIAL_USERS[role];
    setCurrentUser(user);
    if (role === 'student') setActiveTab('student-dashboard');
    else if (role === 'counsellor') setActiveTab('counsellor-dashboard');
    else if (role === 'admin') setActiveTab('admin-dashboard');
  };

  const logout = () => {
    setCurrentUser(null);
    setActiveTab('landing');
  };

  const addMood = (mood: MoodType, note?: string) => {
    if (!currentUser) return;
    const newEntry: MoodEntry = {
      id: 'm_' + Date.now(),
      userId: currentUser.id,
      mood,
      note,
      date: new Date().toISOString()
    };
    setMoods(prev => [newEntry, ...prev]);

    // Add notification
    const newNotif: AppNotification = {
      id: 'notif_' + Date.now(),
      userId: currentUser.id,
      title: 'Mood Logged Successfully',
      message: `You recorded your mood as "${mood}". Keep taking care of yourself!`,
      timestamp: new Date().toISOString(),
      read: false,
      type: 'wellness'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const addDiaryEntry = (title: string, content: string, mood: MoodType, isEncrypted: boolean) => {
    if (!currentUser) return;
    const newEntry: DiaryEntry = {
      id: 'd_' + Date.now(),
      userId: currentUser.id,
      title,
      content,
      mood,
      date: new Date().toISOString(),
      isEncrypted
    };
    setDiaryEntries(prev => [newEntry, ...prev]);
  };

  const deleteDiaryEntry = (id: string) => {
    setDiaryEntries(prev => prev.filter(d => d.id !== id));
  };

  const addReport = (reportData: Omit<SafeSpaceReport, 'id' | 'date' | 'status' | 'userId' | 'studentName'>) => {
    if (!currentUser) return;
    const newRep: SafeSpaceReport = {
      ...reportData,
      id: 'rep_' + Date.now(),
      userId: currentUser.id,
      studentName: reportData.isAnonymous ? 'Anonymous Student' : currentUser.name,
      date: new Date().toISOString(),
      status: 'Submitted'
    };
    setReports(prev => [newRep, ...prev]);

    // Add admin notification
    const adminNotif: AppNotification = {
      id: 'notif_' + Date.now(),
      userId: 'user_admin_1',
      title: `New SafeSpace Incident: ${reportData.category}`,
      message: `A new ${reportData.severity.toLowerCase()} priority incident has been submitted regarding ${reportData.title}.`,
      timestamp: new Date().toISOString(),
      read: false,
      type: 'report'
    };
    setNotifications(prev => [adminNotif, ...prev]);
  };

  const updateReportStatus = (id: string, status: ReportStatus, adminNotes?: string, assignedTo?: string) => {
    setReports(prev => prev.map(r => {
      if (r.id === id) {
        return {
          ...r,
          status,
          adminNotes: adminNotes !== undefined ? adminNotes : r.adminNotes,
          assignedTo: assignedTo !== undefined ? assignedTo : r.assignedTo
        };
      }
      return r;
    }));
  };

  const addContact = (contactData: Omit<TrustedContact, 'id' | 'userId'>) => {
    if (!currentUser) return;
    const newContact: TrustedContact = {
      ...contactData,
      id: 'tc_' + Date.now(),
      userId: currentUser.id
    };
    setTrustedContacts(prev => [...prev, newContact]);
  };

  const deleteContact = (id: string) => {
    setTrustedContacts(prev => prev.filter(c => c.id !== id));
  };

  const addSupportRequest = (reqData: Omit<SupportRequest, 'id' | 'status' | 'userId' | 'studentName'>) => {
    if (!currentUser) return;
    const newReq: SupportRequest = {
      ...reqData,
      id: 'sr_' + Date.now(),
      userId: currentUser.id,
      studentName: currentUser.name,
      status: 'Pending',
      counsellorName: reqData.supportType === 'Counsellor' ? 'Dr. Ananya Sen' : 'Col. Rajesh Verma'
    };
    setSupportRequests(prev => [newReq, ...prev]);

    const notif: AppNotification = {
      id: 'notif_' + Date.now(),
      userId: currentUser.id,
      title: 'Support Request Submitted',
      message: `Your request for ${reqData.supportType} has been received and is pending assignment.`,
      timestamp: new Date().toISOString(),
      read: false,
      type: 'support'
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const updateSupportRequestStatus = (id: string, status: SupportStatus) => {
    setSupportRequests(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const addChatMessage = (text: string, sender: 'user' | 'bot') => {
    const newMsg: ChatMessage = {
      id: 'msg_' + Date.now(),
      sender,
      text,
      timestamp: new Date().toISOString()
    };
    setChatMessages(prev => [...prev, newMsg]);
  };

  const clearChat = () => {
    setChatMessages([
      {
        id: 'msg_' + Date.now(),
        sender: 'bot',
        text: "Hello! I'm SAATH AI. How can I support your emotional well-being today?",
        timestamp: new Date().toISOString()
      }
    ]);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        activeTab,
        setActiveTab,
        moods,
        addMood,
        diaryEntries,
        addDiaryEntry,
        deleteDiaryEntry,
        reports,
        addReport,
        updateReportStatus,
        trustedContacts,
        addContact,
        deleteContact,
        supportRequests,
        addSupportRequest,
        updateSupportRequestStatus,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        chatMessages,
        addChatMessage,
        clearChat,
        demoLogin,
        logout
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};

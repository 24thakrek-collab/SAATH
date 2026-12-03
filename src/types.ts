export type UserRole = 'student' | 'counsellor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  hostelBlock?: string;
  roomNumber?: string;
  phone?: string;
  avatar?: string;
}

export type MoodType = 'Happy' | 'Calm' | 'Okay' | 'Stressed' | 'Lonely' | 'Sad' | 'Anxious';

export interface MoodEntry {
  id: string;
  userId: string;
  mood: MoodType;
  note?: string;
  date: string; // ISO string
}

export interface DiaryEntry {
  id: string;
  userId: string;
  title: string;
  content: string;
  mood: MoodType;
  date: string;
  isEncrypted: boolean;
}

export type SafeSpaceCategory = 'Bullying' | 'Ragging' | 'Harassment' | 'Threats' | 'Roommate conflicts' | 'Other';
export type ReportStatus = 'Submitted' | 'Under Review' | 'Assigned' | 'Action in Progress' | 'Resolved';
export type SeverityLevel = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface SafeSpaceReport {
  id: string;
  userId: string;
  studentName: string;
  category: SafeSpaceCategory;
  title: string;
  description: string;
  date: string;
  location: string;
  isAnonymous: boolean;
  status: ReportStatus;
  severity: SeverityLevel;
  assignedTo?: string;
  adminNotes?: string;
  routingDepartment?: string;
}

export interface TrustedContact {
  id: string;
  userId: string;
  name: string;
  relationship: string;
  phone: string;
  email: string;
  notifyOnAlert: boolean;
  isEmergencySOS: boolean;
}

export type SupportType = 'Counsellor' | 'Warden' | 'Anti-Ragging Committee' | 'Emergency SOS';
export type SupportStatus = 'Pending' | 'Scheduled' | 'Completed' | 'Cancelled';

export interface SupportRequest {
  id: string;
  userId: string;
  studentName: string;
  supportType: SupportType;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  status: SupportStatus;
  counsellorName?: string;
}

export interface AppNotification {
  id: string;
  userId: string; // or 'all' or 'admin' or 'counsellor'
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'report' | 'wellness' | 'alert' | 'support';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

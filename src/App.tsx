/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './store/AppContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { StudentDashboard } from './components/student/StudentDashboard';
import { AIWellnessModule } from './components/modules/AIWellnessModule';
import { SafeSpaceModule } from './components/modules/SafeSpaceModule';
import { SupportCircleModule } from './components/modules/SupportCircleModule';
import { HumanSupportModule } from './components/modules/HumanSupportModule';
import { CounsellorDashboard } from './components/modules/CounsellorDashboard';
import { AdminDashboard } from './components/modules/AdminDashboard';
import { NotificationsPage } from './components/NotificationsPage';
import { ProfilePage } from './components/ProfilePage';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-teal-500 selection:text-slate-950">
      <Navbar />
      <main className="flex-1 pb-16">
        {activeTab === 'landing' && <LandingPage />}
        {activeTab === 'login' && <AuthPage />}
        {activeTab === 'student-dashboard' && <StudentDashboard />}
        {activeTab === 'ai-wellness' && <AIWellnessModule />}
        {activeTab === 'safespace' && <SafeSpaceModule />}
        {activeTab === 'support-circle' && <SupportCircleModule />}
        {activeTab === 'human-support' && <HumanSupportModule />}
        {activeTab === 'counsellor-dashboard' && <CounsellorDashboard />}
        {activeTab === 'admin-dashboard' && <AdminDashboard />}
        {activeTab === 'notifications' && <NotificationsPage />}
        {activeTab === 'profile' && <ProfilePage />}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

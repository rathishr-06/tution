/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Dashboard } from './modules/Dashboard';
import { Students } from './modules/Students';
import { Attendance } from './modules/Attendance';
import { Fees } from './modules/Fees';
import { Performance } from './modules/Performance';
import { Batches } from './modules/Batches';
import { Reports } from './modules/Reports';
import { Notifications } from './modules/Notifications';
import { Settings } from './modules/Settings';
import { Login } from './modules/Login';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'students':
        return <Students />;
      case 'attendance':
        return <Attendance />;
      case 'fees':
        return <Fees />;
      case 'performance':
        return <Performance />;
      case 'batches':
        return <Batches />;
      case 'reports':
        return <Reports />;
      case 'notifications':
        return <Notifications />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </DashboardLayout>
  );
}



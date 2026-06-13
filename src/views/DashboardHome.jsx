import React from 'react';
import { useOutletContext } from 'react-router-dom';
import AdminDashboardView from './AdminDashboardView';
import TeacherDashboardView from './TeacherDashboardView';

export default function DashboardHome() {
  // Safe Fallback pipeline check
  const context = useOutletContext();
  const userRole = context?.userRole || localStorage.getItem('userRole') || 'admin';

  return (
    <>
      {userRole === 'admin' ? (
        <AdminDashboardView />
      ) : (
        <TeacherDashboardView />
      )}
    </>
  );
}

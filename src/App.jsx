import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import DashboardHome from './views/DashboardHome';
import UsersPage from './views/UsersPage';
import LoginPage from './views/LoginPage'; 
import AcademicPage from './views/AcademicPage';
import AttendancePage from './views/AttendancePage';
import FeesPage from './views/FeesPage';
import CommunicationPage from './views/CommunicationPage';
import ReportsPage from './views/ReportsPage';
import DocumentsPage from './views/DocumentsPage';
import SettingsPage from './views/SettingsPage';
import ApprovalsPage from './views/ApprovalsPage';

// 🆕 Import the newly created teacher dashboard view views here
import ClassesPage from './views/ClassesPage';
import StudentsPage from './views/StudentsPage';
import AssignmentsPage from './views/AssignmentsPage';
import ExamsPage from './views/ExamsPage';
import MessagesPage from './views/MessagesPage';
import TeacherAttendancePage  from './views/TeacherAttendancePage';
function ProtectedRoute({ children, allowedRoles }) {
  const userRole = localStorage.getItem('userRole');
  if (!userRole) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(userRole)) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        {/* 👥 SHARED SECTION: Accessible by Admin and Teacher profiles */}
        <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<DashboardHome />} />
          <Route path="attendance" element={<AttendancePage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* 👑 ADMIN SECURE WRAPPER TRACKS */}
        <Route path="/" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout /></ProtectedRoute>}>
          <Route path="users" element={<UsersPage />} />
          <Route path="academic" element={<AcademicPage />} />
          <Route path="fees" element={<FeesPage />} />
          <Route path="communication" element={<CommunicationPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="documents" element={<DocumentsPage />} />
          <Route path="approvals" element={<ApprovalsPage />} />
        </Route>

        {/* 🍎 TEACHER SECURE WRAPPER TRACKS */}
        <Route path="/" element={<ProtectedRoute allowedRoles={['teacher']}><DashboardLayout /></ProtectedRoute>}>
          {/* ✅ FIXED: Pointers now link directly to matching components instead of basic homepage loops */}
          <Route path="classes" element={<ClassesPage />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="teacherattendance" element={<TeacherAttendancePage />} />
          <Route path="assignments" element={<AssignmentsPage />} />
          <Route path="exams" element={<ExamsPage />} />
          <Route path="messages" element={<MessagesPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

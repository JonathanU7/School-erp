import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginForm from './components/Auth/LoginForm';
import MainLayout from './components/Layout/MainLayout';
import ProtectedRoute from './components/Common/ProtectedRoute';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import StudentList from './components/Students/StudentList';
import StudentAdmission from './components/Students/StudentAdmission';
import FeeManagement from './components/Fees/FeeManagement';
import ResultManagement from './components/Academic/ResultManagement';
import AttendanceManagement from './components/Attendance/AttendanceManagement';
import ELibrary from './components/Library/ELibrary';
import Messages from './components/Communication/Messages';
import StaffManagement from './components/Staff/StaffManagement';

// Dashboard components for different roles
const TeacherDashboard: React.FC = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">My Classes</h3>
        <p className="text-gray-600">Manage your assigned classes and subjects</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Attendance</h3>
        <p className="text-gray-600">Mark daily attendance for students</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Results</h3>
        <p className="text-gray-600">Enter exam scores and generate reports</p>
      </div>
    </div>
  </div>
);

const ParentDashboard: React.FC = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-gray-900">Parent Dashboard</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">My Children</h3>
        <p className="text-gray-600">View your children's academic progress</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Fee Status</h3>
        <p className="text-gray-600">Check payment status and due amounts</p>
      </div>
    </div>
  </div>
);

const StudentDashboard: React.FC = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">My Results</h3>
        <p className="text-gray-600">View your academic performance</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Assignments</h3>
        <p className="text-gray-600">Check upcoming assignments and deadlines</p>
      </div>
    </div>
  </div>
);

// Route component to handle role-based dashboard
const DashboardRoute: React.FC = () => {
  const { user } = useAuth();
  
  switch (user?.role) {
    case 'admin':
      return <AdminDashboard />;
    case 'teacher':
      return <TeacherDashboard />;
    case 'parent':
      return <ParentDashboard />;
    case 'student':
      return <StudentDashboard />;
    default:
      return <Navigate to="/login" replace />;
  }
};

// Placeholder components for other routes
// Placeholder components for remaining routes
const Settings: React.FC = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <p className="text-gray-600">System settings and configuration...</p>
    </div>
  </div>
);

function AppContent() {
  const { user } = useAuth();

  if (!user) {
    return <LoginForm />;
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<DashboardRoute />} />
        <Route path="students" element={<StudentList />} />
        <Route path="students/admission" element={<StudentAdmission />} />
        <Route path="staff" element={<StaffManagement />} />
        <Route path="fees" element={<FeeManagement />} />
        <Route path="academic" element={<ResultManagement />} />
        <Route path="attendance" element={<AttendanceManagement />} />
        <Route path="library" element={<ELibrary />} />
        <Route path="messages" element={<Messages />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <AppContent />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
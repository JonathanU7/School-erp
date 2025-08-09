import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  Users,
  GraduationCap,
  DollarSign,
  BookOpen,
  Calendar,
  MessageSquare,
  Library,
  Settings,
  BarChart3,
  UserCheck,
  FileText,
  School,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const { user } = useAuth();

  const getNavigationItems = () => {
    const commonItems = [
      { path: '/dashboard', icon: Home, label: 'Dashboard' },
      { path: '/messages', icon: MessageSquare, label: 'Messages' },
    ];

    switch (user?.role) {
      case 'admin':
        return [
          ...commonItems,
          { path: '/students', icon: GraduationCap, label: 'Students' },
          { path: '/staff', icon: Users, label: 'Staff' },
          { path: '/fees', icon: DollarSign, label: 'Fee Management' },
          { path: '/academic', icon: BookOpen, label: 'Academic Results' },
          { path: '/attendance', icon: UserCheck, label: 'Attendance' },
          { path: '/library', icon: Library, label: 'E-Library' },
          { path: '/reports', icon: BarChart3, label: 'Reports' },
          { path: '/settings', icon: Settings, label: 'Settings' },
        ];

      case 'teacher':
        return [
          ...commonItems,
          { path: '/my-classes', icon: School, label: 'My Classes' },
          { path: '/students', icon: GraduationCap, label: 'Students' },
          { path: '/academic', icon: BookOpen, label: 'Results' },
          { path: '/attendance', icon: UserCheck, label: 'Attendance' },
          { path: '/library', icon: Library, label: 'E-Library' },
        ];

      case 'parent':
        return [
          ...commonItems,
          { path: '/my-children', icon: GraduationCap, label: 'My Children' },
          { path: '/fees', icon: DollarSign, label: 'Fee Status' },
          { path: '/academic', icon: BookOpen, label: 'Results' },
          { path: '/attendance', icon: UserCheck, label: 'Attendance' },
          { path: '/library', icon: Library, label: 'E-Library' },
        ];

      case 'student':
        return [
          ...commonItems,
          { path: '/my-profile', icon: GraduationCap, label: 'My Profile' },
          { path: '/my-results', icon: BookOpen, label: 'My Results' },
          { path: '/my-attendance', icon: UserCheck, label: 'My Attendance' },
          { path: '/library', icon: Library, label: 'E-Library' },
          { path: '/assignments', icon: FileText, label: 'Assignments' },
        ];

      default:
        return commonItems;
    }
  };

  const navigationItems = getNavigationItems();

  return (
    <div
      className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}
    >
      <div className="flex items-center justify-center h-16 bg-gradient-to-r from-sky-500 to-purple-600">
        <div className="flex items-center space-x-2">
          <School className="h-8 w-8 text-white" />
          <span className="text-xl font-bold text-white">FTC Tungbo</span>
        </div>
      </div>

      <nav className="mt-8 px-4">
        <div className="space-y-2">
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-sky-500 to-purple-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`
              }
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  GraduationCap,
  DollarSign,
  BookOpen,
  TrendingUp,
  Calendar,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const stats = [
    {
      title: 'Total Students',
      value: '1,234',
      change: '+12%',
      changeType: 'increase',
      icon: GraduationCap,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Total Staff',
      value: '89',
      change: '+3%',
      changeType: 'increase',
      icon: Users,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Fee Collection',
      value: '$245,678',
      change: '+8%',
      changeType: 'increase',
      icon: DollarSign,
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      title: 'Attendance Rate',
      value: '94.2%',
      change: '-2%',
      changeType: 'decrease',
      icon: CheckCircle,
      color: 'from-purple-500 to-purple-600',
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'admission',
      message: 'New student admission: John Doe (Class 10-A)',
      timestamp: '2 minutes ago',
      icon: GraduationCap,
    },
    {
      id: 2,
      type: 'payment',
      message: 'Fee payment received from Sarah Johnson',
      timestamp: '15 minutes ago',
      icon: DollarSign,
    },
    {
      id: 3,
      type: 'result',
      message: 'Mid-term results published for Class 9',
      timestamp: '1 hour ago',
      icon: BookOpen,
    },
    {
      id: 4,
      type: 'attendance',
      message: 'Daily attendance marked for all classes',
      timestamp: '3 hours ago',
      icon: CheckCircle,
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Parent-Teacher Meeting',
      date: '2025-01-25',
      time: '10:00 AM',
      type: 'meeting',
    },
    {
      id: 2,
      title: 'Final Exams Begin',
      date: '2025-02-01',
      time: '9:00 AM',
      type: 'exam',
    },
    {
      id: 3,
      title: 'Science Fair',
      date: '2025-02-15',
      time: '2:00 PM',
      type: 'event',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <div className="text-sm text-gray-500">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <div className="flex items-center mt-2">
                  <span
                    className={`text-sm font-medium ${
                      stat.changeType === 'increase'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {stat.change}
                  </span>
                  <span className="text-xs text-gray-500 ml-1">from last month</span>
                </div>
              </div>
              <div className={`p-3 rounded-full bg-gradient-to-r ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activities</h2>
            <button className="text-sm text-sky-600 hover:text-sky-700 font-medium">
              View all
            </button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="p-2 bg-sky-100 rounded-full">
                  <activity.icon className="h-4 w-4 text-sky-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Upcoming Events</h2>
            <button className="text-sm text-sky-600 hover:text-sky-700 font-medium">
              View calendar
            </button>
          </div>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="p-2 bg-purple-100 rounded-full">
                  <Calendar className="h-4 w-4 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{event.title}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(event.date).toLocaleDateString()} at {event.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/students/admission"
            className="flex items-center space-x-3 p-4 bg-gradient-to-r from-sky-500 to-sky-600 text-white rounded-lg hover:from-sky-600 hover:to-sky-700 transition-colors duration-200"
          >
            <GraduationCap className="h-5 w-5" />
            <span className="font-medium">Add Student</span>
          </Link>
          <Link
            to="/staff"
            className="flex items-center space-x-3 p-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-colors duration-200"
          >
            <Users className="h-5 w-5" />
            <span className="font-medium">Add Staff</span>
          </Link>
          <Link
            to="/academic"
            className="flex items-center space-x-3 p-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-colors duration-200"
          >
            <BookOpen className="h-5 w-5" />
            <span className="font-medium">Add Result</span>
          </Link>
          <button className="flex items-center space-x-3 p-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg hover:from-yellow-600 hover:to-yellow-700 transition-colors duration-200">
            <TrendingUp className="h-5 w-5" />
            <span className="font-medium">View Reports</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
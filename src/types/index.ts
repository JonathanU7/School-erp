// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'teacher' | 'parent' | 'student';
  profilePicture?: string;
  createdAt: string;
}

// Student Types
export interface Student {
  id: string;
  admissionNumber: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female';
  class: string;
  section: string;
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  address: string;
  profilePicture?: string;
  documents: Document[];
  admissionDate: string;
  status: 'active' | 'inactive';
}

// Fee Types
export interface FeeStructure {
  id: string;
  name: string;
  class: string;
  amount: number;
  dueDate: string;
  type: 'tuition' | 'transport' | 'library' | 'exam' | 'other';
}

export interface FeePayment {
  id: string;
  studentId: string;
  feeStructureId: string;
  amount: number;
  paidAmount: number;
  balanceAmount: number;
  paymentDate?: string;
  status: 'paid' | 'partial' | 'due' | 'overdue';
  receiptNumber?: string;
}

// Academic Types
export interface Subject {
  id: string;
  name: string;
  code: string;
  teacherId: string;
  class: string;
}

export interface ExamResult {
  id: string;
  studentId: string;
  subjectId: string;
  examType: 'midterm' | 'final' | 'quiz' | 'assignment';
  marks: number;
  maxMarks: number;
  grade: string;
  examDate: string;
}

// Attendance Types
export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  remarks?: string;
  markedBy: string;
}

// Library Types
export interface LibraryResource {
  id: string;
  title: string;
  author: string;
  category: string;
  type: 'book' | 'pdf' | 'video' | 'audio';
  fileUrl?: string;
  description: string;
  uploadedBy: string;
  uploadDate: string;
  accessLevel: 'public' | 'teacher' | 'student';
}

// Communication Types
export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  type: 'direct' | 'announcement';
}

// Staff Types
export interface Staff {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: 'teacher' | 'principal' | 'admin' | 'librarian' | 'accountant';
  department: string;
  joinDate: string;
  subjects?: string[];
  classes?: string[];
  status: 'active' | 'inactive';
}

// Document Types
export interface Document {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadDate: string;
}

// Dashboard Types
export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  totalFees: number;
  paidFees: number;
  pendingFees: number;
  attendanceRate: number;
  recentActivities: Activity[];
}

export interface Activity {
  id: string;
  type: string;
  description: string;
  timestamp: string;
  userId: string;
}
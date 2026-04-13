export type StudentStatus = 'Active' | 'Inactive';
export type FeeStatus = 'Paid' | 'Pending' | 'Overdue';
export type AttendanceStatus = 'Present' | 'Absent' | 'Late';

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  batch: string;
  feeStatus: FeeStatus;
  status: StudentStatus;
  enrollmentDate: string;
  avatar?: string;
}

export interface Batch {
  id: string;
  name: string;
  subject: string;
  timing: string;
  studentCount: number;
  teacher: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: AttendanceStatus;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  amount: number;
  dueDate: string;
  status: FeeStatus;
  paymentMethod?: string;
  paidDate?: string;
}

export interface PerformanceRecord {
  id: string;
  studentId: string;
  subject: string;
  score: number;
  total: number;
  date: string;
}

export interface Report {
  id: string;
  name: string;
  category: 'Financial' | 'Academic' | 'Attendance' | 'Operational';
  generatedOn: string;
  fileSize: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'Alert' | 'Payment' | 'General';
  read: boolean;
  timestamp: string;
}

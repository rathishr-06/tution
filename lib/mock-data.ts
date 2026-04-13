import { Student, Batch, FeeRecord, AttendanceRecord, PerformanceRecord, Report, Notification } from './types';

export const mockStudents: Student[] = [
  { id: '1', name: 'Alex Johnson', email: 'alex@example.com', phone: '+1 234 567 890', batch: 'Grade 10 - Math', feeStatus: 'Paid', status: 'Active', enrollmentDate: '2023-09-01', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: '2', name: 'Sarah Williams', email: 'sarah@example.com', phone: '+1 234 567 891', batch: 'Grade 12 - Physics', feeStatus: 'Pending', status: 'Active', enrollmentDate: '2023-08-15', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: '3', name: 'Michael Chen', email: 'michael@example.com', phone: '+1 234 567 892', batch: 'Grade 10 - Math', feeStatus: 'Overdue', status: 'Active', enrollmentDate: '2023-10-10', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: '4', name: 'Emily Davis', email: 'emily@example.com', phone: '+1 234 567 893', batch: 'Grade 11 - Chemistry', feeStatus: 'Paid', status: 'Inactive', enrollmentDate: '2023-07-20', avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: '5', name: 'David Wilson', email: 'david@example.com', phone: '+1 234 567 894', batch: 'Grade 12 - Physics', feeStatus: 'Paid', status: 'Active', enrollmentDate: '2023-09-05', avatar: 'https://i.pravatar.cc/150?u=5' },
];

export const mockBatches: Batch[] = [
  { id: 'b1', name: 'Grade 10 - Math', subject: 'Mathematics', timing: '04:00 PM - 05:30 PM', studentCount: 25, teacher: 'Mr. Robert' },
  { id: 'b2', name: 'Grade 12 - Physics', subject: 'Physics', timing: '06:00 PM - 07:30 PM', studentCount: 18, teacher: 'Dr. Smith' },
  { id: 'b3', name: 'Grade 11 - Chemistry', subject: 'Chemistry', timing: '04:00 PM - 05:30 PM', studentCount: 22, teacher: 'Ms. Elena' },
];

export const mockFees: FeeRecord[] = [
  { id: 'INV-001', studentId: '1', amount: 5000, dueDate: '2024-04-01', status: 'Paid', paymentMethod: 'Credit Card', paidDate: '2024-03-28' },
  { id: 'INV-002', studentId: '2', amount: 6000, dueDate: '2024-04-05', status: 'Pending' },
  { id: 'INV-003', studentId: '3', amount: 5000, dueDate: '2024-03-15', status: 'Overdue' },
];

export const mockAttendance: AttendanceRecord[] = [
  { id: 'a1', studentId: '1', date: '2024-04-08', status: 'Present' },
  { id: 'a2', studentId: '2', date: '2024-04-08', status: 'Present' },
  { id: 'a3', studentId: '3', date: '2024-04-08', status: 'Absent' },
];

export const mockPerformance: PerformanceRecord[] = [
  { id: 'p1', studentId: '1', subject: 'Mathematics', score: 95, total: 100, date: '2024-03-15' },
  { id: 'p2', studentId: '2', subject: 'Physics', score: 88, total: 100, date: '2024-03-15' },
  { id: 'p3', studentId: '3', subject: 'Mathematics', score: 72, total: 100, date: '2024-03-15' },
];

export const mockReports: Report[] = [
  { id: 'r1', name: 'Monthly Revenue Report - March', category: 'Financial', generatedOn: '2024-04-01', fileSize: '1.2 MB' },
  { id: 'r2', name: 'Student Attendance Summary', category: 'Attendance', generatedOn: '2024-04-05', fileSize: '850 KB' },
  { id: 'r3', name: 'Academic Performance Analytics', category: 'Academic', generatedOn: '2024-03-20', fileSize: '2.4 MB' },
];

export const mockNotifications: Notification[] = [
  { id: 'n1', title: 'Fee Overdue', message: 'Michael Chen has not paid the fee for March.', type: 'Payment', read: false, timestamp: '2024-04-08T10:30:00Z' },
  { id: 'n2', title: 'New Enrollment', message: 'A new student has enrolled in Grade 10 - Math.', type: 'General', read: true, timestamp: '2024-04-07T14:20:00Z' },
  { id: 'n3', title: 'System Alert', message: 'Server maintenance scheduled for tonight.', type: 'Alert', read: false, timestamp: '2024-04-08T09:00:00Z' },
];

export const revenueData = [
  { name: 'Jan', revenue: 45000, students: 120 },
  { name: 'Feb', revenue: 52000, students: 135 },
  { name: 'Mar', revenue: 48000, students: 142 },
  { name: 'Apr', revenue: 61000, students: 158 },
  { name: 'May', revenue: 59000, students: 165 },
  { name: 'Jun', revenue: 72000, students: 180 },
];

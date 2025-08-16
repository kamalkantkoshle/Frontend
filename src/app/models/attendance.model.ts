export interface Attendance {
  id: number;
  date: string;
  mark: boolean;
  singInTime?: string;
  singoutTime?: string;
  siginImage?: string;
}
export interface AttendanceHistory {
  id: number;
  date: string;
  mark: boolean;
  singInTime?: string;
  singoutTime?: string;
  siginImage?: string;
  empId: number;
  empName: string;
  deprt_id: number;
  department?: string;
}
export interface AttendanceStatistics {
    present: number;
    absent: number;
    total: number;
    late: number;
    early: number;
    onTime: number;
    percentage: number;
    month: string;
    year: number;
    empId: number;
    empName: string;
    
}
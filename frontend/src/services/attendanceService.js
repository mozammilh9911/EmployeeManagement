
import api from './api';

// Get all attendance records
export const getAttendance = async () => {
  const response = await api.get('/attendance');
  return response.data;
};

// Get attendance record by ID
export const getAttendanceById = async (id) => {
  const response = await api.get(`/attendance/${id}`);
  return response.data;
};

// Get attendance records for a specific employee
export const getEmployeeAttendance = async (employeeId) => {
  const response = await api.get(
    `/attendance/employee/${employeeId}`
  );

  return response.data;
};

// Create attendance record
export const createAttendance = async (attendanceData) => {
  const response = await api.post('/attendance', attendanceData);
  return response.data;
};

// Update attendance record
export const updateAttendance = async (id, attendanceData) => {
  const response = await api.put(
    `/attendance/${id}`,
    attendanceData
  );

  return response.data;
};

// Delete attendance record
export const deleteAttendance = async (id) => {
  const response = await api.delete(`/attendance/${id}`);
  return response.data;
};

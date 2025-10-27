import React, { useState, useEffect } from 'react';
import apiService from './api';
import Pagination from './Pagination';

export default function EmployeeDashboard({ isAdmin }) {
  const [attendanceData, setAttendanceData] = useState({ content: [], totalPages: 0, currentPage: 0 });
  const [sortBy, setSortBy] = useState('checkInTime');
  const [sortDir, setSortDir] = useState('desc');

  useEffect(() => {
    loadAttendance();
  }, [attendanceData.currentPage, sortBy, sortDir]);

  const loadAttendance = async () => {
    try {
      const data = await apiService.getAttendance(attendanceData.currentPage, 10, sortBy, sortDir);
      setAttendanceData(data);
    } catch (err) {
      console.error('Failed to load attendance:', err);
    }
  };

  const handleCheckIn = async () => {
    try {
      await apiService.clockIn();
      loadAttendance();
      alert('Check-in successful!');
    } catch (err) {
      console.error('Check-in error:', err);
      alert('Check-in failed: ' + err.message);
    }
  };

  const handleCheckOut = async () => {
    try {
      await apiService.clockOut();
      loadAttendance();
      alert('Check-out successful!');
    } catch (err) {
      console.error('Check-out error:', err);
      alert('Check-out failed: ' + err.message);
    }
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDir('desc');
    }
  };

  const handlePageChange = (page) => {
    setAttendanceData(prev => ({ ...prev, currentPage: page }));
  };

  return (
    <div className='min-h-screen p-6'>
      <div className='flex gap-6 justify-center mb-8'>
        <button
          onClick={handleCheckIn}
          className='px-8 py-4 bg-indigo-600 rounded text-white text-2xl font-semibold'
        >
          Check-In
        </button>
        <button
          onClick={handleCheckOut}
          className='px-8 py-4 bg-rose-500 rounded text-white text-2xl font-semibold'
        >
          Check-Out
        </button>
      </div>

      <div className='max-w-6xl mx-auto'>
        <h2 className='text-2xl font-bold mb-4 text-center'>My Attendance Records</h2>
        
        <div className='bg-white rounded-lg shadow overflow-hidden'>
          <table className='w-full'>
            <thead className='bg-gray-50'>
              <tr>
                <th 
                  className='px-4 py-3 text-left cursor-pointer hover:bg-gray-100'
                  onClick={() => handleSort('checkInTime')}
                  style={{color: '#1f1235'}}
                >
                  Check In {sortBy === 'checkInTime' && (sortDir === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className='px-4 py-3 text-left cursor-pointer hover:bg-gray-100'
                  onClick={() => handleSort('checkOutTime')}
                  style={{color: '#1f1235'}}
                >
                  Check Out {sortBy === 'checkOutTime' && (sortDir === 'asc' ? '↑' : '↓')}
                </th>
                <th className='px-4 py-3 text-left' style={{color: '#1f1235'}}>Hours Worked</th>
                <th className='px-4 py-3 text-left' style={{color: '#1f1235'}}>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.content.map((record, i) => (
                <tr key={i} className='border-t'>
                  <td className='px-4 py-3' style={{color: '#1f1235'}}>
                    {record.checkInTime ? new Date(record.checkInTime).toLocaleString() : '-'}
                  </td>
                  <td className='px-4 py-3' style={{color: '#1f1235'}}>
                    {record.checkOutTime ? new Date(record.checkOutTime).toLocaleString() : '-'}
                  </td>
                  <td className='px-4 py-3' style={{color: '#1f1235'}}>
                    {record.hoursWorked ? record.hoursWorked.toFixed(2) : '-'}
                  </td>
                  <td className='px-4 py-3'>
                    <span className={`px-2 py-1 rounded text-sm ${
                      record.checkOutTime ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {record.checkOutTime ? 'Complete' : 'In Progress'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {attendanceData.content.length === 0 && (
            <div className='text-center py-8 text-gray-500'>No attendance records found</div>
          )}
        </div>

        <Pagination 
          currentPage={attendanceData.currentPage}
          totalPages={attendanceData.totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}
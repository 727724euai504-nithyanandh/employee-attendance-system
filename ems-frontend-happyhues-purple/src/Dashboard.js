import React from 'react';
import AdminDashboard from './AdminDashboard';
import EmployeeDashboard from './EmployeeDashboard';

export default function Dashboard({ role, onLogout, onBack }){
  return (
    <div className='min-h-screen p-6 bg-gradient-to-br from-purple-900 to-purple-700 text-white'>
      <div className='flex items-center justify-between mb-6'>
        <div>
          <h1 className='text-3xl font-bold'>Dashboard</h1>
          <p className='text-sm text-purple-200'>Welcome, <span className='font-semibold'>{role}</span></p>
        </div>
        <div className='flex items-center gap-4'>
          <button onClick={()=>onBack('landing')} className='px-4 py-2 bg-white/6 rounded'>Home</button>
          <button className='px-4 py-2 bg-white/6 rounded' onClick={onLogout}>Logout</button>
        </div>
      </div>
      {role==='Admin' ? <AdminDashboard/> : <EmployeeDashboard/>}
    </div>
  );
}

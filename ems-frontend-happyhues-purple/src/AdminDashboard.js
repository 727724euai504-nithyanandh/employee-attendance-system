import React, { useState } from 'react';
import EmployeeDashboard from './EmployeeDashboard';

export default function AdminDashboard(){
  const [employees,setEmployees]=useState([]);
  const [employee,setEmployee]=useState({employeeId:'EMP'+Math.floor(Math.random()*900+100),name:'',email:'',department:'',position:'',joiningDate:'',password:'',role:'ROLE_USER'});
  const [msg,setMsg]=useState('');

  const change = e => setEmployee({...employee,[e.target.name]:e.target.value});
  const add = e => { e.preventDefault(); setEmployees(prev=>[...prev,employee]); setMsg('Employee added'); setEmployee({employeeId:'EMP'+Math.floor(Math.random()*900+100),name:'',email:'',department:'',position:'',joiningDate:'',password:'',role:'ROLE_USER'}); };

  return (
    <div className='grid md:grid-cols-2 gap-6'>
      <div className='p-6 bg-white/5 rounded-2xl border border-white/8'>
        <h2 className='text-xl font-semibold mb-4'>Add Employee</h2>
        <form onSubmit={add} className='space-y-3'>
          {['employeeId','name','email','department','position','joiningDate','password'].map(f=>(
            <div key={f}><input name={f} value={employee[f]} onChange={change} required placeholder={f} className='w-full p-3 rounded bg-white/6 border border-white/8 text-white'/></div>
          ))}
          <button className='mt-2 btn-primary btn-glow w-full p-3 rounded-full'>Add Employee</button>
          {msg && <p className='text-green-300 mt-2'>{msg}</p>}
        </form>
      </div>
      <div className='p-6 bg-white/5 rounded-2xl border border-white/8'>
        <h2 className='text-xl font-semibold mb-3'>Employees</h2>
        {employees.length===0 ? <p className='text-sm text-purple-100'>No employees yet</p> : (
          <div className='space-y-2'>
            {employees.map((emp,idx)=>(
              <div key={idx} className='p-3 bg-white/4 rounded flex justify-between items-center'>
                <div>
                  <div className='font-medium'>{emp.name} <span className='text-sm text-purple-100'>({emp.employeeId})</span></div>
                  <div className='text-sm text-purple-200'>{emp.position} • {emp.department}</div>
                </div>
                <div className='text-sm text-purple-100'>{emp.joiningDate}</div>
              </div>
            ))}
          </div>
        )}
        <div className='mt-6'>
          <h3 className='font-semibold mb-2'>Live Check-In</h3>
          <EmployeeDashboard isAdmin={true}/>
        </div>
      </div>
    </div>
  );
}

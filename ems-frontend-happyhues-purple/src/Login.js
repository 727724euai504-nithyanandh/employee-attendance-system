import React, { useState } from 'react';
import { motion } from 'framer-motion';
import apiService from './api';

const demoUsers = [
  { label: 'Admin', email: 'admin@ems.com', password: 'admin123' },
  { label: 'Employee', email: 'employee@ems.com', password: 'emp123' },
];

export default function Login({ onLogin, onBack }){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await apiService.login(email, password);
      const userRole = response.role === 'ADMIN' ? 'Admin' : 'Employee';
      onLogin(userRole);
    } catch (err) {
      setError('Invalid credentials or server error');
    }
  };

  const fill = (u)=>{ setEmail(u.email); setPassword(u.password); setError(''); };

  return (
    <div className='min-h-screen flex items-center justify-center p-6' style={{ backgroundColor: '#faeee7' }}>
      <motion.form initial={{opacity:0, scale:0.98}} animate={{opacity:1, scale:1}} className='w-full max-w-md bg-white/5 border border-gray-300 p-6 rounded-2xl shadow-lg' onSubmit={submit}>
        <button type='button' onClick={()=>onBack('landing')} className='text-sm mb-3 text-gray-600'>← Back</button>
        <h2 className='text-2xl font-bold mb-2' style={{ color: '#33272a' }}>Sign In</h2>
        <p className='text-sm text-gray-600 mb-4'>Sign in to access your dashboard</p>
        <div className='space-y-3'>
          <div>
            <label className='text-sm text-gray-700'>Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} required type='email' className='w-full mt-1 p-3 rounded bg-white border border-gray-300 text-gray-800'/>
          </div>
          <div>
            <label className='text-sm text-gray-700'>Password</label>
            <input value={password} onChange={e=>setPassword(e.target.value)} required type='password' className='w-full mt-1 p-3 rounded bg-white border border-gray-300 text-gray-800'/>
          </div>
        </div>
        {error && <p className='text-sm text-red-500 mt-2'>{error}</p>}
        <button className='w-full mt-4 py-3 rounded-full font-semibold' style={{ backgroundColor: '#ff8ba7', color: '#33272a' }}>Login</button>
        <div className='flex gap-2 mt-4'>
          {demoUsers.map(u=>(<button key={u.email} type='button' onClick={()=>fill(u)} className='flex-1 bg-gray-200 p-2 rounded hover:bg-gray-300 text-gray-800'>{u.label}</button>))}
        </div>
      </motion.form>
    </div>
  );
}

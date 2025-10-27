import React, { useState } from 'react';
import { motion } from 'framer-motion';
import apiService from './api';

export default function Register({ onBack }){
  const [user,setUser]=useState({ name:'', email:'', password:'', role:'EMPLOYEE' });
  const [msg,setMsg]=useState('');

  const handle=(e)=> setUser({...user,[e.target.name]:e.target.value});

  const submit = async (e) => {
    e.preventDefault();
    try {
      await apiService.register(user);
      setMsg('Registration successful!');
      setUser({name:'',email:'',password:'',role:'EMPLOYEE'});
    } catch (err) {
      setMsg('Registration failed. Please try again.');
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-purple-800 to-purple-600'>
      <motion.form initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className='w-full max-w-md bg-white/5 border border-white/10 p-6 rounded-2xl' onSubmit={submit}>
        <button type='button' onClick={()=>onBack('landing')} className='text-sm mb-3' style={{color: '#232323'}}>← Back</button>
        <h2 className='text-2xl font-bold mb-2' style={{color: '#232323'}}>Create Account</h2>
        <p className='text-sm mb-4' style={{color: '#232323'}}>Register as an Employee</p>
        <div className='space-y-3'>
          <input name='name' value={user.name} onChange={handle} placeholder='Full name' required className='w-full p-3 rounded bg-white/6 border border-white/8' style={{color: '#232323'}}/>
          <input name='email' value={user.email} onChange={handle} placeholder='Email' required type='email' className='w-full p-3 rounded bg-white/6 border border-white/8' style={{color: '#232323'}}/>
          <input name='password' value={user.password} onChange={handle} placeholder='Password' required type='password' className='w-full p-3 rounded bg-white/6 border border-white/8' style={{color: '#232323'}}/>
          <select name='role' value={user.role} onChange={handle} className='w-full p-3 rounded bg-white/6 border border-white/8' style={{color: '#232323'}}>
            <option value='EMPLOYEE'>Employee</option>
            <option value='ADMIN'>Admin</option>
          </select>
        </div>
        {msg && <p className='text-sm text-green-300 mt-2'>{msg}</p>}
        <button className='w-full mt-4 btn-primary btn-glow py-3 rounded-full font-semibold'>Register</button>
      </motion.form>
    </div>
  );
}

import React, { useState } from 'react';
import Landing from './Landing';
import Login from './Login';
import Register from './Register';
import Dashboard from './Dashboard';

export default function App(){
  const [screen, setScreen] = useState('landing');
  const [role, setRole] = useState('');

  const handleLogin = (r) => { setRole(r); setScreen('dashboard'); };
  const handleLogout = () => { setRole(''); setScreen('landing'); };

  return (
    <div className='min-h-screen text-white'>
      {screen==='landing' && <Landing onNavigate={setScreen} />}
      {screen==='login' && <Login onLogin={handleLogin} onBack={setScreen} />}
      {screen==='register' && <Register onBack={setScreen} />}
      {screen==='dashboard' && <Dashboard role={role} onLogout={handleLogout} onBack={setScreen} />}
    </div>
  );
}

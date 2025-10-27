import React from 'react';
import { motion } from 'framer-motion';

export default function Landing({ onNavigate }){
  return (
    <div className="min-h-screen bg-hero flex flex-col">
      <header className="flex items-center justify-between p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-purple-100 font-bold">SA</div>
          <div>
            <div className="font-bold text-lg">Smart Attendance</div>
            <div className="text-xs text-purple-100">by Nithyanandh</div>
          </div>
        </div>
        <nav className="hidden md:flex gap-4 items-center">
          <button onClick={()=>onNavigate('landing')} className="px-3 py-2 rounded hover:bg-white/10">Home</button>
          <button onClick={()=>onNavigate('login')} className="px-3 py-2 rounded hover:bg-white/10">Login</button>
          <button onClick={()=>onNavigate('register')} className="px-3 py-2 rounded hover:bg-white/10">Register</button>
        </nav>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="max-w-5xl w-full mx-auto glass p-10 rounded-3xl border border-white/10 shadow-glow">
          <div className="md:flex items-center gap-8">
            <div className="flex-1">
              <h1 className="text-5xl font-extrabold leading-tight">Smart Employee<br/>Attendance System</h1>
              <p className="mt-4 text-purple-100 max-w-xl">Track, manage and simplify workforce attendance with intelligent check-in/out and easy admin controls.</p>
              <div className="mt-8 flex gap-4">
                <button onClick={()=>onNavigate('login')} className="btn-primary px-6 py-3 rounded-full shadow-glow">Login</button>
                <button onClick={()=>onNavigate('register')} className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20">Register</button>
              </div>
            </div>
            <div className="w-80 p-6 bg-white/5 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold">Quick Demo</h3>
              <p className="text-sm text-purple-100 mt-2">Use demo accounts:</p>
              <ul className="mt-3 text-sm space-y-2">
                <li>Admin: <span className="font-medium">admin@ems.com</span> / <span className="font-medium">admin123</span></li>
                <li>Employee: <span className="font-medium">employee@ems.com</span> / <span className="font-medium">emp123</span></li>
              </ul>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="p-6 text-center text-sm bg-black/20">
        © 2025 Smart Employee Attendance • Contact • Privacy
      </footer>
    </div>
  );
}

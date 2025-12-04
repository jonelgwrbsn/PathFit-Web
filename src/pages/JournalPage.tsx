import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Plus, Save, Trash2, ChevronLeft, ChevronRight, TrendingUp, Clock, Flame, Award, Zap, MoreHorizontal, Activity } from 'lucide-react';
import { Button } from '../components/ui/button';

export const JournalPage = () => {
  const [entries, setEntries] = useState([
    { id: 1, date: new Date().toISOString().split('T')[0], title: 'Morning Run', type: 'Aerobic', duration: '45m', mood: 'Great', notes: 'Felt energetic, kept a steady pace.' },
    { id: 2, date: new Date(Date.now() - 86400000).toISOString().split('T')[0], title: 'Upper Body Power', type: 'Anaerobic', duration: '60m', mood: 'Tired', notes: 'Heavy lifts, struggle on last set.' },
  ]);
  const [showNewEntry, setShowNewEntry] = useState(false);
  const [newEntry, setNewEntry] = useState({ title: '', type: 'Aerobic', duration: '', mood: 'Good', notes: '' });
  
  // Real-time states
  const [now, setNow] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Calendar Logic
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  
  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };
  
  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleSave = () => {
    if (!newEntry.title) return;
    const entry = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      ...newEntry
    };
    setEntries([entry, ...entries]);
    setShowNewEntry(false);
    setNewEntry({ title: '', type: 'Aerobic', duration: '', mood: 'Good', notes: '' });
  };

  const handleDelete = (id: number) => {
    setEntries(entries.filter(e => e.id !== id));
  };

  // Dynamic Greeting based on time
  const getGreeting = () => {
    const hour = now.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-6">
        
        {/* Real-time Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-teal-600 font-bold uppercase tracking-wider text-sm mb-2"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500"></span>
              </span>
              Live Journal
            </motion.div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">{getGreeting()}, Athlete.</h1>
            <p className="text-slate-500">
              It's <span className="font-bold text-slate-700">{now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>.
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Local Time</p>
              <p className="text-3xl font-mono font-bold text-slate-900 tabular-nums leading-none mt-1">
                {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </p>
            </div>
            <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-lg shadow-slate-900/20">
              <Clock size={24} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Calendar & Stats (4 cols) */}
          <div className="lg:col-span-4 space-y-8">
             
             {/* Real Calendar Widget */}
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
               <div className="flex justify-between items-center mb-6">
                 <span className="font-bold text-lg text-slate-900">
                   {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
                 </span>
                 <div className="flex gap-2">
                   <button onClick={prevMonth} className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-900 transition-colors"><ChevronLeft size={18} /></button>
                   <button onClick={nextMonth} className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-900 transition-colors"><ChevronRight size={18} /></button>
                 </div>
               </div>
               
               <div className="grid grid-cols-7 gap-2 text-center mb-2">
                 {['S','M','T','W','T','F','S'].map(d => (
                   <span key={d} className="text-slate-400 font-bold text-xs py-2">{d}</span>
                 ))}
               </div>
               
               <div className="grid grid-cols-7 gap-2">
                 {/* Empty slots for previous month */}
                 {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                   <div key={`empty-${i}`} />
                 ))}
                 
                 {/* Days */}
                 {Array.from({ length: daysInMonth }).map((_, i) => {
                   const day = i + 1;
                   const isToday = 
                     day === now.getDate() && 
                     currentMonth.getMonth() === now.getMonth() && 
                     currentMonth.getFullYear() === now.getFullYear();
                   
                   const hasEntry = entries.some(e => {
                     const entryDate = new Date(e.date);
                     return entryDate.getDate() === day && 
                            entryDate.getMonth() === currentMonth.getMonth() &&
                            entryDate.getFullYear() === currentMonth.getFullYear();
                   });

                   return (
                     <div 
                        key={day} 
                        className={`
                          aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-medium relative cursor-pointer transition-all
                          ${isToday ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' : 'text-slate-600 hover:bg-slate-50'}
                        `}
                     >
                       {day}
                       {hasEntry && !isToday && (
                         <span className="absolute bottom-2 w-1 h-1 bg-teal-500 rounded-full" />
                       )}
                       {hasEntry && isToday && (
                         <span className="absolute bottom-2 w-1 h-1 bg-white rounded-full" />
                       )}
                     </div>
                   );
                 })}
               </div>
             </div>

             {/* Daily Stats */}
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <TrendingUp size={18} className="text-teal-500" /> Monthly Progress
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-xs text-slate-400 font-bold uppercase mb-1">Total Hours</p>
                    <p className="text-2xl font-bold text-slate-900">12.5</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-xs text-slate-400 font-bold uppercase mb-1">Workouts</p>
                    <p className="text-2xl font-bold text-slate-900">{entries.length}</p>
                  </div>
                </div>
                <div className="mt-4 bg-indigo-50 p-4 rounded-2xl border border-indigo-100 flex items-center gap-4">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-indigo-400 font-bold uppercase">Current Streak</p>
                    <p className="text-lg font-bold text-indigo-900">3 Days 🔥</p>
                  </div>
                </div>
             </div>
          </div>

          {/* Right Column: Day-to-Day Feed (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Add New Button */}
            <motion.div layout>
              {!showNewEntry ? (
                <button 
                  onClick={() => setShowNewEntry(true)}
                  className="w-full py-6 border-2 border-dashed border-slate-200 rounded-[2rem] text-slate-400 font-bold hover:border-teal-500 hover:text-teal-500 hover:bg-teal-50 transition-all flex items-center justify-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 group-hover:bg-teal-100 group-hover:text-teal-600 flex items-center justify-center transition-colors">
                    <Plus size={20} />
                  </div>
                  Log Today's Workout ({now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })})
                </button>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-teal-100"
                >
                  <div className="flex justify-between items-center mb-6">
                    <div>
                       <h3 className="font-bold text-xl text-slate-900">New Entry</h3>
                       <p className="text-slate-400 text-sm">Record your session details</p>
                    </div>
                    <button onClick={() => setShowNewEntry(false)} className="text-slate-400 hover:text-slate-600 text-sm font-medium">Cancel</button>
                  </div>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                         <label className="text-xs font-bold text-slate-500 uppercase ml-1">Title</label>
                         <input 
                           type="text" 
                           placeholder="e.g. Morning Run" 
                           className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold focus:ring-2 focus:ring-teal-500 transition-all"
                           value={newEntry.title}
                           onChange={e => setNewEntry({...newEntry, title: e.target.value})}
                         />
                       </div>
                       <div className="space-y-2">
                         <label className="text-xs font-bold text-slate-500 uppercase ml-1">Duration</label>
                         <input 
                           type="text" 
                           placeholder="e.g. 45m" 
                           className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold focus:ring-2 focus:ring-teal-500 transition-all"
                           value={newEntry.duration}
                           onChange={e => setNewEntry({...newEntry, duration: e.target.value})}
                         />
                       </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                         <label className="text-xs font-bold text-slate-500 uppercase ml-1">Type</label>
                         <select 
                           className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold text-slate-600 focus:ring-2 focus:ring-teal-500 transition-all"
                           value={newEntry.type}
                           onChange={e => setNewEntry({...newEntry, type: e.target.value})}
                         >
                           <option>Aerobic</option>
                           <option>Anaerobic</option>
                           <option>Recovery</option>
                         </select>
                       </div>
                       <div className="space-y-2">
                         <label className="text-xs font-bold text-slate-500 uppercase ml-1">Mood</label>
                         <select 
                           className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold text-slate-600 focus:ring-2 focus:ring-teal-500 transition-all"
                           value={newEntry.mood}
                           onChange={e => setNewEntry({...newEntry, mood: e.target.value})}
                         >
                           <option>Great 🤩</option>
                           <option>Good 🙂</option>
                           <option>Tired 😫</option>
                           <option>Sore 🤕</option>
                         </select>
                       </div>
                    </div>

                    <div className="space-y-2">
                       <label className="text-xs font-bold text-slate-500 uppercase ml-1">Notes</label>
                       <textarea 
                         placeholder="How did it feel?" 
                         className="w-full bg-slate-50 border-none rounded-xl p-4 font-medium h-32 resize-none focus:ring-2 focus:ring-teal-500 transition-all"
                         value={newEntry.notes}
                         onChange={e => setNewEntry({...newEntry, notes: e.target.value})}
                       />
                    </div>
                    
                    <Button onClick={handleSave} className="w-full bg-slate-900 hover:bg-slate-800 text-white h-14 rounded-xl font-bold text-lg shadow-lg shadow-slate-900/20">
                      <Save size={20} className="mr-2" /> Save Entry
                    </Button>
                  </div>
                </motion.div>
              )}
            </motion.div>

            {/* Timeline Header */}
            <div className="flex items-center gap-4 my-8">
              <div className="h-px bg-slate-200 flex-grow" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Recent Activity</span>
              <div className="h-px bg-slate-200 flex-grow" />
            </div>

            {/* Entry List */}
            <div className="space-y-6">
              {entries.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-[2rem] border border-dashed border-slate-200">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                    <CalendarIcon size={32} />
                  </div>
                  <p className="text-slate-500 font-medium">No entries yet.</p>
                  <button onClick={() => setShowNewEntry(true)} className="text-teal-600 font-bold hover:underline mt-2">Log your first activity</button>
                </div>
              ) : (
                <AnimatePresence>
                  {entries.map((entry) => (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="relative pl-8 md:pl-0"
                    >
                      {/* Timeline Line for Desktop */}
                      <div className="hidden md:block absolute left-[-29px] top-8 w-px h-full bg-slate-200 -z-10 last:hidden" />
                      
                      <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col md:flex-row gap-8 group hover:shadow-md transition-all hover:translate-x-2">
                        
                        {/* Date Badge */}
                        <div className="flex md:flex-col items-center justify-center md:justify-start gap-2 md:gap-1 min-w-[80px]">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            {new Date(entry.date).toLocaleDateString('en-US', { month: 'short' })}
                          </span>
                          <span className="text-3xl font-bold text-slate-900 leading-none">
                            {new Date(entry.date).getDate()}
                          </span>
                          <span className="text-xs font-medium text-slate-400">
                            {new Date(entry.date).toLocaleDateString('en-US', { weekday: 'short' })}
                          </span>
                        </div>

                        {/* Divider (Mobile Hidden) */}
                        <div className="hidden md:block w-px bg-slate-100 self-stretch" />

                        {/* Content */}
                        <div className="flex-grow">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <div className="flex items-center gap-3 mb-1">
                                <span className={`w-2 h-2 rounded-full ${entry.type === 'Aerobic' ? 'bg-teal-500' : 'bg-indigo-500'}`} />
                                <span className={`text-xs font-bold uppercase tracking-wider ${entry.type === 'Aerobic' ? 'text-teal-600' : 'text-indigo-600'}`}>
                                  {entry.type}
                                </span>
                              </div>
                              <h4 className="text-xl font-bold text-slate-900">{entry.title}</h4>
                            </div>
                            <button 
                              onClick={() => handleDelete(entry.id)}
                              className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-all"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          
                          <p className="text-slate-500 leading-relaxed mb-6">{entry.notes}</p>
                          
                          <div className="flex flex-wrap gap-4">
                            <div className="px-4 py-2 bg-slate-50 rounded-xl flex items-center gap-2 text-sm font-bold text-slate-600">
                              <Clock size={16} className="text-slate-400" />
                              {entry.duration}
                            </div>
                            <div className="px-4 py-2 bg-slate-50 rounded-xl flex items-center gap-2 text-sm font-bold text-slate-600">
                              <Activity size={16} className="text-slate-400" />
                              {entry.mood}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

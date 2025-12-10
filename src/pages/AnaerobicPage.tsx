import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { exercises } from '../data/exercises';
import { wellnessInfo } from '../data/wellness';
import { ExerciseCard } from '../components/ExerciseCard';
import { ScrollToTop } from '../components/ScrollToTop';
import { Flame, ArrowLeft, Utensils, Moon, Activity, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';

interface AnaerobicPageProps {
  onNavigate: (page: string) => void;
}

export const AnaerobicPage = ({ onNavigate }: AnaerobicPageProps) => {
  const [activeTab, setActiveTab] = useState<'exercises' | 'nutrition' | 'recovery' | 'benefits'>('exercises');
  const anaerobicExercises = exercises.filter(e => e.type === 'anaerobic');

  const tabs = [
    { id: 'exercises', label: 'Exercises', icon: Activity },
    { id: 'benefits', label: 'Benefits', icon: Heart },
    { id: 'nutrition', label: 'Nutrition', icon: Utensils },
    { id: 'recovery', label: 'Recovery', icon: Moon },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <ScrollToTop />
      
      {/* Cinematic Hero Section */}
      <div className="relative h-[50vh] overflow-hidden">
        <div className="absolute inset-0 bg-slate-900">
          <img 
            src="https://images.unsplash.com/photo-1709315957145-a4bad1feef28?q=80&w=2000" 
            className="w-full h-full object-cover opacity-70"
            alt="Anaerobic Gym"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50" />
        </div>
        
        <div className="absolute inset-0 container mx-auto px-6 flex flex-col justify-end pb-12">
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
           >
             <Button 
                variant="ghost" 
                className="text-white/70 hover:text-white pl-0 gap-2 mb-6 hover:bg-transparent"
                onClick={() => onNavigate('home')}
              >
                <ArrowLeft className="w-4 h-4" /> Back to Overview
              </Button>
             <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-orange-500/20 backdrop-blur-md rounded-lg text-orange-400 border border-orange-500/30">
                  <Flame className="w-6 h-6" />
                </div>
                <span className="text-orange-400 font-bold tracking-[0.2em] uppercase text-sm shadow-black drop-shadow-md">Glycolytic System</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">Anaerobic Training</h1>
              <p className="text-xl text-slate-200 max-w-2xl font-light leading-relaxed">
                 Unleash explosive power. High intensity intervals and resistance training for peak performance.
              </p>
           </motion.div>
        </div>
      </div>

      {/* Navigation & Content */}
      <div className="container mx-auto px-6 -mt-8 relative z-10">
        
        {/* Tab Navigation */}
        <div className="flex bg-white p-2 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 w-fit mb-12 mx-auto md:mx-0">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.id 
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30' 
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'exercises' && (
            <motion.div 
              key="exercises"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {anaerobicExercises.map((exercise, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={exercise.id}
                >
                  <ExerciseCard exercise={exercise} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'benefits' && (
            <motion.div 
              key="benefits"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              {/* Exercise Definition */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 mb-8">
                  <Heart size={28} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">What is Exercise?</h2>
                <p className="text-xl text-slate-600 leading-relaxed">
                  Exercise is any physical activity that makes your body work harder than normal. It helps improve strength, endurance, flexibility, and overall health.
                </p>
              </motion.div>

              {/* Benefits Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-gradient-to-br from-orange-50 to-orange-100 p-10 rounded-[2rem] border border-orange-200 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center text-white mb-8">
                    <Heart size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-6">Benefits of Exercise</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-slate-700 text-lg font-medium">Strengthens muscles and bones</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-slate-700 text-lg font-medium">Improves cardiovascular health</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-slate-700 text-lg font-medium">Reduces stress and anxiety</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-slate-700 text-lg font-medium">Boosts energy and immune system</span>
                    </li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-br from-slate-50 to-slate-100 p-10 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 bg-slate-500 rounded-2xl flex items-center justify-center text-white mb-8">
                    <Flame size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-6">Anaerobic Specific Benefits</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-slate-700 text-lg font-medium">Builds explosive power</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-slate-700 text-lg font-medium">Increases muscle mass</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-slate-700 text-lg font-medium">Boosts metabolism</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-slate-700 text-lg font-medium">Improves bone density</span>
                    </li>
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          )}

          {activeTab === 'nutrition' && (
            <motion.div 
              key="nutrition"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {wellnessInfo.anaerobic.nutrition.map((item, idx) => (
                <div key={idx} className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all group">
                  <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 mb-8 group-hover:scale-110 transition-transform">
                    <Utensils size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                  <p className="text-slate-500 mb-8 leading-relaxed text-lg">{item.desc}</p>
                  <div className="flex flex-wrap gap-3">
                    {item.items.map((food, i) => (
                      <span key={i} className="px-4 py-2 bg-slate-50 text-slate-700 rounded-xl text-sm font-bold border border-slate-100">
                        {food}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'recovery' && (
             <motion.div 
             key="recovery"
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: -20 }}
             transition={{ duration: 0.4 }}
             className="grid grid-cols-1 md:grid-cols-2 gap-8"
           >
             {wellnessInfo.anaerobic.recovery.map((item, idx) => (
               <div key={idx} className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all group">
                 <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-8 group-hover:scale-110 transition-transform">
                   <Moon size={28} />
                 </div>
                 <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                 <p className="text-slate-500 mb-8 leading-relaxed text-lg">{item.desc}</p>
                 <div className="flex flex-wrap gap-3">
                   {item.items.map((tip, i) => (
                     <span key={i} className="px-4 py-2 bg-slate-50 text-slate-700 rounded-xl text-sm font-bold border border-slate-100">
                       {tip}
                     </span>
                   ))}
                 </div>
               </div>
             ))}
           </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

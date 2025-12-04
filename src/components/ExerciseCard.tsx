import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Flame, Info, ArrowRight, Plus } from 'lucide-react';
import { Exercise } from '../data/exercises';
import { Button } from './ui/button';

interface ExerciseCardProps {
  exercise: Exercise;
}

export const ExerciseCard = ({ exercise }: ExerciseCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const intensityColor = {
    'Low': 'bg-sky-100 text-sky-700',
    'Moderate': 'bg-teal-100 text-teal-700',
    'High': 'bg-orange-100 text-orange-700',
    'Very High': 'bg-rose-100 text-rose-700',
  };

  return (
    <motion.div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 h-full group"
    >
      {/* Image Header */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={exercise.imageUrl} 
          alt={exercise.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-60" />
        
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md shadow-sm ${intensityColor[exercise.intensity]}`}>
            {exercise.intensity}
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-600 transition-colors">
              {exercise.title}
            </h3>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">{exercise.difficulty}</p>
          </div>
        </div>
        
        <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed">
          {exercise.description}
        </p>

        {/* Metrics */}
        <div className="flex items-center gap-4 mb-6">
           <div className="flex items-center gap-1.5 text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg text-xs font-medium">
             <Clock size={14} />
             {exercise.duration}
           </div>
           <div className="flex items-center gap-1.5 text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg text-xs font-medium">
             <Flame size={14} />
             {exercise.calories}
           </div>
        </div>

        {/* Expandable Benefits Section (Interactive) */}
        <motion.div 
          initial={false}
          animate={{ height: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
          className="overflow-hidden"
        >
           <div className="pt-4 border-t border-slate-100 space-y-2 pb-2">
             <p className="text-xs font-bold text-slate-900 uppercase mb-2">Key Benefits</p>
             {exercise.benefits.map((b, i) => (
               <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                 <div className="w-1 h-1 bg-teal-500 rounded-full" />
                 {b}
               </div>
             ))}
           </div>
        </motion.div>

        {/* Action Footer */}
        <div className="mt-4 flex items-center justify-between pt-4 border-t border-slate-50">
          <button className="text-xs font-bold text-slate-400 hover:text-teal-600 transition-colors uppercase tracking-wider">
            View Details
          </button>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${isHovered ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
            {isHovered ? <ArrowRight size={14} /> : <Plus size={14} />}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

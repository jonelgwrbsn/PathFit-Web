import React from 'react';
import { motion } from 'motion/react';
import { Zap, Battery, Clock, TrendingUp } from 'lucide-react';

export const Comparison = () => {
  return (
    <section className="bg-zinc-950 py-20 relative overflow-hidden" id="routine">
       {/* Decorative background elements */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-900/20 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">The Physiology of Energy</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Understanding how your body produces energy is key to optimizing your training routine.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Energy Source */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6">
              <Battery className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Energy Source</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-blue-400 font-bold uppercase tracking-wider mb-1">Aerobic</p>
                <p className="text-gray-400 text-sm">Uses oxygen to break down glucose and fat. Highly efficient for long durations.</p>
              </div>
              <div className="h-px bg-zinc-800" />
              <div>
                <p className="text-xs text-orange-400 font-bold uppercase tracking-wider mb-1">Anaerobic</p>
                <p className="text-gray-400 text-sm">Uses glycogen stored in muscles without oxygen. produces lactic acid byproduct.</p>
              </div>
            </div>
          </motion.div>

           {/* Card 2: Duration */}
           <motion.div 
            whileHover={{ y: -10 }}
            className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6">
              <Clock className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Duration & Intensity</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-purple-400 font-bold uppercase tracking-wider mb-1">Aerobic</p>
                <p className="text-gray-400 text-sm">Low to moderate intensity. Can be sustained for 20 minutes to several hours.</p>
              </div>
              <div className="h-px bg-zinc-800" />
              <div>
                <p className="text-xs text-orange-400 font-bold uppercase tracking-wider mb-1">Anaerobic</p>
                <p className="text-gray-400 text-sm">High intensity bursts. Typically sustained for seconds to 2 minutes maximum.</p>
              </div>
            </div>
          </motion.div>

           {/* Card 3: Goals */}
           <motion.div 
            whileHover={{ y: -10 }}
            className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Training Goals</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider mb-1">Aerobic</p>
                <p className="text-gray-400 text-sm">Endurance, fat loss, heart health, recovery, and stress reduction.</p>
              </div>
              <div className="h-px bg-zinc-800" />
              <div>
                <p className="text-xs text-orange-400 font-bold uppercase tracking-wider mb-1">Anaerobic</p>
                <p className="text-gray-400 text-sm">Muscle growth (hypertrophy), strength, power, and speed.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

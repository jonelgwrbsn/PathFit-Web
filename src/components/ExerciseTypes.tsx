import React from 'react';
import { motion } from 'motion/react';
import { Heart, Wind, Timer, Flame } from 'lucide-react';

const features = [
  {
    title: "Aerobic Exercise",
    subtitle: "With Oxygen",
    description: "Sustained activity that stimulates heart and lung rates to improve the body's oxygen consumption.",
    benefits: ["Improved cardiovascular health", "Lower blood pressure", "Weight regulation", "Increased stamina"],
    examples: ["Running", "Swimming", "Cycling", "Rowing"],
    color: "from-blue-500 to-cyan-400",
    icon: Wind,
    image: "https://images.unsplash.com/photo-1759167581561-3b1fbe906b52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwcnVubmluZyUyMG1vcm5pbmd8ZW58MXx8fHwxNzY0NjkwMzk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    id: "aerobic"
  },
  {
    title: "Anaerobic Exercise",
    subtitle: "Without Oxygen",
    description: "Short-lasting, high-intensity activity, where your body's demand for oxygen exceeds the oxygen supply available.",
    benefits: ["Builds muscle mass", "Increases bone density", "Boosts metabolism", "Improves power"],
    examples: ["Weightlifting", "Sprinting", "HIIT", "Jump Rope"],
    color: "from-orange-500 to-red-500",
    icon: Flame,
    image: "https://images.unsplash.com/photo-1714051037909-1e585c47da7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWlnaHQlMjBsaWZ0aW5nJTIwaW50ZW5zZSUyMGd5bXxlbnwxfHx8fDE3NjQ2OTAzOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    id: "anaerobic"
  }
];

export const ExerciseTypes = () => {
  return (
    <div className="bg-zinc-950 py-24 relative">
      <div className="container mx-auto px-6">
        {features.map((feature, index) => (
          <div key={feature.title} id={feature.id} className="mb-32 last:mb-0">
            <div className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              
              {/* Image Content */}
              <motion.div 
                className="w-full lg:w-1/2"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative rounded-3xl overflow-hidden aspect-[4/5] md:aspect-video lg:aspect-square group shadow-2xl shadow-black/50">
                  <img 
                    src={feature.image} 
                    alt={feature.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${feature.color} opacity-20 mix-blend-overlay`} />
                </div>
              </motion.div>

              {/* Text Content */}
              <motion.div 
                className="w-full lg:w-1/2"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-full bg-gradient-to-br ${feature.color}`}>
                    <feature.icon className="text-white w-6 h-6" />
                  </div>
                  <span className={`text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${feature.color}`}>
                    {feature.subtitle}
                  </span>
                </div>
                
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                  {feature.title}
                </h2>
                
                <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                  {feature.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <Heart className="w-4 h-4 text-emerald-500" /> Benefits
                    </h3>
                    <ul className="space-y-2">
                      {feature.benefits.map((item) => (
                        <li key={item} className="text-gray-500 text-sm border-l-2 border-zinc-800 pl-3 hover:border-emerald-500 transition-colors">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <Timer className="w-4 h-4 text-emerald-500" /> Examples
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {feature.examples.map((item) => (
                        <span key={item} className="px-3 py-1 rounded-full bg-zinc-900 text-gray-400 text-xs border border-zinc-800">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

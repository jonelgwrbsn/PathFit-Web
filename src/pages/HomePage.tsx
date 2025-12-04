import React, { useState } from "react";
import { motion } from "motion/react";
import Slider from "react-slick";
import "../styles/slick.css";
import {
  ArrowRight,
  Wind,
  Flame,
  Heart,
  Brain,
  ChevronRight,
  ChevronLeft,
  PlayCircle,
  Timer,
  Zap,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { exercises } from "../data/exercises";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

// Custom Arrow Components
const NextArrow = (props: any) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} z-10 w-12 h-12 flex items-center justify-center !right-[-20px] md:!right-[-50px]`}
      style={{ ...style, display: "block" }}
      onClick={onClick}
    >
      <div className="bg-white/10 backdrop-blur-md hover:bg-white/90 text-white hover:text-teal-900 rounded-full p-3 shadow-2xl border border-white/20 transition-all duration-300 group">
        <ChevronRight size={24} className="group-hover:scale-110 transition-transform" />
      </div>
    </div>
  );
};

const PrevArrow = (props: any) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} z-10 w-12 h-12 flex items-center justify-center !left-[-20px] md:!left-[-50px]`}
      style={{ ...style, display: "block" }}
      onClick={onClick}
    >
      <div className="bg-white/10 backdrop-blur-md hover:bg-white/90 text-white hover:text-teal-900 rounded-full p-3 shadow-2xl border border-white/20 transition-all duration-300 group">
        <ChevronLeft size={24} className="group-hover:scale-110 transition-transform" />
      </div>
    </div>
  );
};

export const HomePage = ({ onNavigate }: HomePageProps) => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Slider settings
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    centerMode: true,
    centerPadding: "0px",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="space-y-32 pb-20">
      {/* Hero Section - Lighter, Video-esque feel */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#F0F4F8]">
        {/* Abstract Shapes Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full bg-teal-200/30 blur-3xl animate-pulse" />
          <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] rounded-full bg-indigo-200/30 blur-3xl animate-pulse delay-700" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Text Content */}
            <div className="flex-1 max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white shadow-sm border border-slate-100 mb-6">
                  <span className="w-2 h-2 rounded-full bg-teal-500" />
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                    PATHFIT EXERCISE
                  </span>
                </div>

                <h1 className="text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight mb-6 leading-[1.1]">
                  Balance Your <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-indigo-600">
                    Biological Energy
                  </span>
                </h1>

                <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                  Discover the synergy between aerobic endurance
                  and anaerobic power. A holistic platform for
                  your complete physiological journey.
                </p>

                <div className="flex flex-wrap gap-4">
                  <Button
                    size="lg"
                    onClick={() => onNavigate("aerobic")}
                    className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl h-14 px-8 text-lg shadow-lg shadow-teal-600/20 transition-all hover:scale-105"
                  >
                    Start Aerobic Path
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => onNavigate("anaerobic")}
                    className="bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-indigo-300 hover:text-indigo-600 rounded-xl h-14 px-8 text-lg shadow-sm transition-all hover:scale-105"
                  >
                    Start Anaerobic Path
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Visual Content */}
            <div className="flex-1 w-full relative">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative z-10 grid grid-cols-2 gap-4"
              >
                <div className="space-y-4 mt-12">
                  <div className="bg-white p-4 rounded-2xl shadow-xl shadow-slate-200/50 transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer">
                    <img
                      src="https://images.unsplash.com/photo-1678964117504-dc77a8b9985a?q=80&w=800"
                      className="rounded-xl w-full aspect-[4/5] object-cover mb-3"
                      alt="Cardio Runner"
                    />
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-800">
                        Cardio
                      </span>
                      <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                        <Wind size={16} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-2xl shadow-xl shadow-slate-200/50 transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-bold text-slate-800">
                        Strength
                      </span>
                      <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                        <Flame size={16} />
                      </div>
                    </div>
                    <img
                      src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=800"
                      className="rounded-xl w-full aspect-[4/5] object-cover"
                      alt="Weightlifting"
                    />
                  </div>
                </div>

                {/* Floating Stats */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/50 flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center text-rose-500">
                    <Heart className="fill-current" size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase">
                      Health Score
                    </p>
                    <p className="text-2xl font-bold text-slate-900">
                      98.4
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Cinematic Featured Exercises Slider Section */}
      <section className="relative py-24 overflow-hidden">
        {/* Dark Background for Cinematic Contrast */}
        <div className="absolute inset-0 bg-slate-900">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-slate-50 via-transparent to-slate-900/80"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
            >
              <span className="text-teal-400 font-bold tracking-[0.2em] uppercase text-sm mb-3 block">Training Library</span>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                Master Your Movement
              </h2>
              <p className="text-slate-300 text-lg font-light leading-relaxed">
                Browse our curated collection of high-performance exercises designed to target specific physiological adaptations.
              </p>
            </motion.div>
          </div>
          
          <div className="mx-[-1rem] md:mx-0 slider-container-cinematic">
            <Slider {...sliderSettings}>
              {exercises.map((exercise) => (
                <div key={exercise.id} className="px-4 py-8 h-full perspective-1000">
                  <div 
                    className="group relative h-[500px] w-full rounded-[2rem] overflow-hidden cursor-pointer shadow-2xl shadow-black/50 transition-all duration-500 hover:-translate-y-4"
                    onClick={() => onNavigate(exercise.type === 'aerobic' ? 'aerobic' : 'anaerobic')}
                  >
                    {/* Full Background Image */}
                    <div className="absolute inset-0 bg-slate-900">
                      <img 
                        src={exercise.imageUrl} 
                        alt={exercise.title} 
                        className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100"
                      />
                    </div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-80" />

                    {/* Type Badge */}
                    <div className="absolute top-6 right-6 z-20">
                      <span className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md border border-white/20 shadow-lg ${
                        exercise.type === 'aerobic' 
                          ? 'bg-teal-500/80' 
                          : 'bg-indigo-500/80'
                      }`}>
                        {exercise.type}
                      </span>
                    </div>

                    {/* Content Content */}
                    <div className="absolute bottom-0 left-0 w-full p-8 z-20 flex flex-col justify-end h-full">
                      
                      <div className="transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
                        <h3 className="text-3xl font-bold text-white mb-2 leading-tight">{exercise.title}</h3>
                        
                        <div className="flex items-center gap-4 text-slate-300 text-sm font-medium mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
                          <span className="flex items-center gap-1"><Timer size={14} className="text-teal-400"/> {exercise.duration}</span>
                          <span className="flex items-center gap-1"><Flame size={14} className="text-orange-400"/> {exercise.calories} cal</span>
                          <span className="flex items-center gap-1"><Zap size={14} className="text-yellow-400"/> {exercise.difficulty}</span>
                        </div>

                        <p className="text-slate-300 text-sm leading-relaxed mb-6 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-20 transition-all duration-500 overflow-hidden">
                          {exercise.description}
                        </p>

                        <button className="w-full py-4 bg-white/10 hover:bg-white text-white hover:text-slate-900 backdrop-blur-md border border-white/20 rounded-xl font-bold text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                          Start Training <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>

      {/* Informative Cards Section */}
      <section className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            More Than Just Reps
          </h2>
          <p className="text-slate-500 text-lg">
            We combine physiological data with practical
            application to give you a complete wellness roadmap.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Physiology First",
              desc: "Understand the 'Why' behind every movement.",
              icon: Brain,
              color: "bg-indigo-500",
            },
            {
              title: "Active Recovery",
              desc: "Strategies to repair and rebuild faster.",
              icon: Heart,
              color: "bg-rose-500",
            },
            {
              title: "Nutrition Science",
              desc: "Fueling protocols for specific energy systems.",
              icon: Flame,
              color: "bg-orange-500",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-teal-100 transition-all"
            >
              <div
                className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg`}
              >
                <item.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {item.title}
              </h3>
              <p className="text-slate-500 mb-6 leading-relaxed">
                {item.desc}
              </p>
              <a
                href="#"
                className="flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-teal-600 transition-colors"
              >
                Learn More <ChevronRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive Choice Section */}
      <section className="bg-slate-900 text-white py-32 rounded-[3rem] mx-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1759167581561-3b1fbe906b52?q=80&w=2000"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            Ready to optimize?
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            Select your training focus today and get a
            personalized breakdown of exercises, nutrition, and
            recovery.
          </p>
          <div className="flex justify-center gap-6">
            <button
              onClick={() => onNavigate("aerobic")}
              className="group bg-teal-500 hover:bg-teal-400 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center gap-3"
            >
              <Wind />
              Explore Aerobic
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate("anaerobic")}
              className="group bg-white hover:bg-slate-100 text-slate-900 px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center gap-3"
            >
              <Flame className="text-orange-500" />
              Explore Anaerobic
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

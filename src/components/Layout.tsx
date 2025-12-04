import React from 'react';
import { Activity, Search, User } from 'lucide-react';
import { Button } from './ui/button';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (page: string) => void;
}

export const Layout = ({ children, onNavigate }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-teal-100 flex flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => onNavigate('home')}
          >
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-600/20 group-hover:scale-110 transition-all duration-300">
              <Activity className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl leading-none tracking-tight text-slate-900">
                Path<span className="text-teal-600">Fit</span>
              </span>
              <span className="text-[10px] text-slate-500 font-medium tracking-wider uppercase">
                Holistic Wellness
              </span>
            </div>
          </div>

          {/* Actions - Removed Search and User Profile as requested */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500">
              <button onClick={() => onNavigate('home')} className="hover:text-teal-600 transition-colors">Overview</button>
              <button onClick={() => onNavigate('journal')} className="hover:text-teal-600 transition-colors">Journal</button>
              <button onClick={() => onNavigate('contact')} className="hover:text-teal-600 transition-colors">Contact</button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow overflow-x-hidden">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 pt-16 pb-8 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
               <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                  <Activity className="text-white w-4 h-4" />
                </div>
                <span className="font-bold text-lg text-slate-900">
                  Path<span className="text-teal-600">Fit</span>
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Empowering you to understand your body's systems. 
                From the cellular level to the finish line.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Training</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-teal-600 transition-colors">Aerobic Zones</a></li>
                <li><a href="#" className="hover:text-teal-600 transition-colors">Strength Protocols</a></li>
                <li><a href="#" className="hover:text-teal-600 transition-colors">Mobility Work</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-4">Wellness</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-teal-600 transition-colors">Nutrition Plans</a></li>
                <li><a href="#" className="hover:text-teal-600 transition-colors">Sleep Hygiene</a></li>
                <li><a href="#" className="hover:text-teal-600 transition-colors">Stress Management</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-4">Connect</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-teal-600 transition-colors">Find a Coach</a></li>
                <li><a href="#" className="hover:text-teal-600 transition-colors">Community Hub</a></li>
                <li><a href="#" className="hover:text-teal-600 transition-colors">Events</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-100 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-slate-400">
             <p>&copy; 2025 PathFit Inc.</p>
             <div className="flex gap-6 mt-4 md:mt-0">
               <a href="#" className="hover:text-teal-600">Privacy</a>
               <a href="#" className="hover:text-teal-600">Terms</a>
               <a href="#" className="hover:text-teal-600">Cookies</a>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

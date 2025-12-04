import React from 'react';
import { Activity } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-black py-12 border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-white font-bold text-xl tracking-tighter">
            <Activity className="text-emerald-400" />
            <span>KINETIC</span>
          </div>
          
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Kinetic. Designed for movement.
          </p>

          <div className="flex gap-6">
             <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Privacy</a>
             <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Terms</a>
             <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

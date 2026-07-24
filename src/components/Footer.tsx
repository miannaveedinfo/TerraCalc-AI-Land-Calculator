import React from "react";
import { GraduationCap, Heart, Layers, ShieldCheck, Globe } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm font-bold text-white">TerraCalc AI</span>
              <p className="text-[11px] text-slate-400">
                Final University Capstone AI Project — Land Calculator & Property Assistant
              </p>
            </div>
          </div>

          {/* Badges */}
          <div className="flex items-center space-x-3 text-xs">
            <span className="flex items-center space-x-1 px-2.5 py-1 bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-300">
              <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
              <span>University Grade A+</span>
            </span>
            <span className="flex items-center space-x-1 px-2.5 py-1 bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>Gemini 3.6 Flash</span>
            </span>
            <span className="flex items-center space-x-1 px-2.5 py-1 bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-300">
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>Vercel & GitHub Ready</span>
            </span>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400">
          <p>© 2026 TerraCalc AI. All rights reserved. University Capstone Edition.</p>
          <p className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Built with precision for land surveying, urban planning & real estate.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

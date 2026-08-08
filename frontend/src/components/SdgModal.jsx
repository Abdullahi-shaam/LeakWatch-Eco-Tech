import React from 'react';
import { X, Droplets, Zap, ShieldCheck, ExternalLink, Globe, Award } from 'lucide-react';

export default function SdgModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/80 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-500/20 via-teal-500/10 to-amber-500/10 border border-emerald-500/30 text-emerald-400">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">United Nations SDGs 6 & 7 Alignment</h3>
              <p className="text-xs text-slate-400">How Smart Utility Anomaly Detection drives global sustainability.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SDG 6 Details */}
        <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 font-extrabold text-white text-sm flex items-center justify-center">
              6
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">SDG 6: Clean Water and Sanitation</h4>
              <p className="text-[11px] font-mono text-emerald-300">Target 6.4 - Substantially increase water-use efficiency across all sectors</p>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Residential hidden leaks (such as toilet flappers, leaking valve seats, or cracked underground service lines) account for over 1 trillion gallons of wasted water annually in the United States alone. LeakWatch utilizes continuous 2 AM - 5 AM minimum flow profiling to catch low-flow leaks down to 0.5 L/hr before millions of gallons are lost unnoticed.
          </p>
        </div>

        {/* SDG 7 Details */}
        <div className="p-5 rounded-2xl bg-amber-950/30 border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-600 font-extrabold text-white text-sm flex items-center justify-center">
              7
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">SDG 7: Affordable and Clean Energy</h4>
              <p className="text-[11px] font-mono text-amber-300">Target 7.3 - Double the global rate of improvement in energy efficiency</p>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Every liter of tap water delivered to a home requires municipal pumping energy, filtration chemical treatment, and subsequent domestic water heating. Stopping leaks reduces parasitic energy demand on municipal water utilities and prevents wasted gas/electric water heating energy.
          </p>
        </div>

        {/* Technical Architecture Note */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 space-y-1">
          <div className="font-mono text-slate-200 font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-cyan-400" /> Continuous 2 AM - 5 AM Algorithm
          </div>
          <p className="text-[11px] leading-relaxed">
            The 3-second evaluation rule monitors overnight windows when normal occupancy usage is statistically zero. Continuous flow during this window is mathematically guaranteed to be a leak or stuck valve.
          </p>
        </div>

        {/* Close Action */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors"
          >
            Got it, return to Dashboard
          </button>
        </div>

      </div>
    </div>
  );
}

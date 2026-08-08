import React from 'react';
import { Droplets, Zap, ShieldCheck, Plus, Volume2, VolumeX, Activity, Globe, Server } from 'lucide-react';

export default function Header({ onOpenRecordModal, onOpenSdgModal, isMuted, setIsMuted, currentVerdict, isPythonConnected }) {
  const isCritical = currentVerdict?.type === 'CRITICAL';
  const isWarning = currentVerdict?.type === 'WARNING';

  return (
    <header className="sticky top-0 z-30 w-full glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-3.5 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left: Branding & SDG Badges */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/40 text-emerald-400 shadow-lg shadow-emerald-500/10">
            <Droplets className="w-6 h-6 animate-float" />
            <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-400 bg-clip-text text-transparent">
                LeakWatch
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-mono font-semibold rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                v2.4 IoT
              </span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
              <span>Smart Utility Anomaly & Hidden Leak Detector</span>
            </p>
          </div>

          {/* Python Engine Connection Indicator */}
          <div className="hidden lg:flex items-center gap-2 ml-3 pl-3 border-l border-slate-800">
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-medium transition-all ${
              isPythonConnected
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                : 'bg-slate-900/60 border-slate-800 text-slate-400'
            }`}>
              <Server className={`w-3.5 h-3.5 ${isPythonConnected ? 'text-emerald-400 animate-pulse' : 'text-slate-500'}`} />
              <span>Python Backend: {isPythonConnected ? 'Connected (Port 5000)' : 'Standalone Mode'}</span>
            </div>
          </div>

          {/* SDG Badges Button */}
          <div className="hidden xl:flex items-center gap-2 ml-2 pl-2 border-l border-slate-800">
            <button
              onClick={onOpenSdgModal}
              className="group flex items-center gap-2 px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-800/50 hover:border-emerald-500/50 transition-all text-xs text-emerald-300"
              title="Click to view UN SDG Alignment"
            >
              <div className="flex items-center justify-center w-5 h-5 rounded bg-emerald-600 font-bold text-[10px] text-white">
                6
              </div>
              <span className="font-medium group-hover:text-emerald-200">SDG 6</span>
            </button>

            <button
              onClick={onOpenSdgModal}
              className="group flex items-center gap-2 px-2.5 py-1 rounded-lg bg-amber-950/40 border border-amber-800/50 hover:border-amber-500/50 transition-all text-xs text-amber-300"
              title="Click to view UN SDG Alignment"
            >
              <div className="flex items-center justify-center w-5 h-5 rounded bg-amber-600 font-bold text-[10px] text-white">
                7
              </div>
              <span className="font-medium group-hover:text-amber-200">SDG 7</span>
            </button>
          </div>
        </div>

        {/* Center/Right Status & Action Buttons */}
        <div className="flex items-center flex-wrap justify-end gap-3 w-full md:w-auto">
          
          {/* Status Indicator */}
          <div className={`flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold backdrop-blur-md transition-all ${
            isCritical
              ? 'bg-rose-950/60 border-rose-500/50 text-rose-300 shadow-lg shadow-rose-900/30 animate-pulse'
              : isWarning
              ? 'bg-amber-950/60 border-amber-500/50 text-amber-300'
              : 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300 shadow-lg shadow-emerald-950/50'
          }`}>
            <span className="relative flex h-2.5 w-2.5">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                isCritical ? 'bg-rose-400' : isWarning ? 'bg-amber-400' : 'bg-emerald-400'
              }`}></span>
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                isCritical ? 'bg-rose-500' : isWarning ? 'bg-amber-500' : 'bg-emerald-500'
              }`}></span>
            </span>
            <span className="font-mono tracking-wide">
              {isCritical ? 'CRITICAL LEAK ACTIVE' : isWarning ? 'SYSTEM WARNING' : 'SYSTEM ACTIVE / MONITORING'}
            </span>
          </div>

          {/* Mute Audio Button */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
            title={isMuted ? "Unmute Alarm Chime" : "Mute Alarm Chime"}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>

          {/* Record Daily Reading Button */}
          <button
            onClick={onOpenRecordModal}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Record Daily Reading</span>
          </button>

        </div>

      </div>
    </header>
  );
}

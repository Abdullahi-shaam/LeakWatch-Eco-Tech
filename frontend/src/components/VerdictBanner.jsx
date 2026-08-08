import React from 'react';
import { AlertOctagon, AlertTriangle, ShieldCheck, ArrowRight, Zap, CheckCircle2, Siren } from 'lucide-react';

export default function VerdictBanner({ verdict, onOpenDiagnostics, onSimulateFix }) {
  const { type, title, subtitle, details, estimatedLeakRateLh, confidence } = verdict;

  if (type === 'CRITICAL') {
    return (
      <div className="relative glass-card-critical rounded-3xl p-6 overflow-hidden border-2 border-rose-500/50 shadow-2xl shadow-rose-950/50 transition-all">
        {/* Animated Emergency Beacon */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-rose-500/20 border border-rose-500/50 text-rose-400 shrink-0 shadow-lg shadow-rose-500/20">
              <Siren className="w-8 h-8 animate-bounce" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-rose-500 text-slate-950 font-black text-xs uppercase tracking-wider font-mono shadow-md animate-pulse">
                  CRITICAL ANOMALY VERDICT
                </span>
                <span className="text-xs font-mono text-rose-300/80 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-400" /> AI Confidence: {confidence}%
                </span>
              </div>

              <h2 className="text-2xl font-black text-white tracking-tight">
                {title}
              </h2>
              
              <p className="text-sm text-rose-100/90 max-w-3xl leading-relaxed">
                {subtitle} <span className="font-semibold underline decoration-rose-400 decoration-2">{details}</span>
              </p>

              <div className="pt-2 flex items-center gap-4 text-xs font-mono text-rose-200">
                <span>Est. Continuous Flow: <strong className="text-white text-sm">{estimatedLeakRateLh} L/hr</strong></span>
                <span>•</span>
                <span>24-Hour Wasted Volume: <strong className="text-white text-sm">{(estimatedLeakRateLh * 24).toFixed(0)} Liters</strong></span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full md:w-auto">
            <button
              onClick={onOpenDiagnostics}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-xs shadow-lg shadow-rose-950/60 active:scale-95 transition-all"
            >
              <span>View Root Cause Diagnostics</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onSimulateFix}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-300 font-semibold text-xs transition-colors"
              title="Simulate shutoff valve closure to resolve anomaly"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Simulate Fix</span>
            </button>
          </div>

        </div>
      </div>
    );
  }

  if (type === 'WARNING') {
    return (
      <div className="relative glass-card-warning rounded-3xl p-6 overflow-hidden border border-amber-500/40 shadow-xl shadow-amber-950/30 transition-all">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 font-mono text-[11px] font-bold uppercase">
                  SYSTEM WARNING
                </span>
              </div>
              <h2 className="text-xl font-bold text-white">
                {title}
              </h2>
              <p className="text-xs text-amber-100/80">
                {subtitle} {details}
              </p>
            </div>
          </div>

          <button
            onClick={onOpenDiagnostics}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 font-bold text-xs transition-all self-start md:self-auto"
          >
            <span>Inspect Anomaly Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // Normal Verdict
  return (
    <div className="relative glass-card-normal rounded-3xl p-6 overflow-hidden border border-emerald-500/30 shadow-lg shadow-emerald-950/20 transition-all">
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-[11px] font-bold uppercase">
                NORMAL VERDICT - 100% HEALTHY
              </span>
            </div>
            <h2 className="text-xl font-bold text-white">
              {title}
            </h2>
            <p className="text-xs text-slate-300">
              {subtitle} Zero overnight continuous draw detected. Your plumbing network is running efficiently.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-300 bg-emerald-950/50 px-3 py-2 rounded-xl border border-emerald-800/40">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>SDG 6 Conservation Target Met</span>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Stethoscope, AlertTriangle, CheckCircle2, Wrench, ShieldAlert, FileText, Calendar, ArrowRight, ExternalLink, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DiagnosticsCard({ verdict, onSimulateFix }) {
  const [scheduled, setScheduled] = useState(false);
  const [completedSteps, setCompletedSteps] = useState([]);

  const isCritical = verdict?.type === 'CRITICAL';
  const isWarning = verdict?.type === 'WARNING';

  const rootCauses = verdict?.rootCauses || [
    {
      title: "Master Bath Toilet Flapper Valve Degradation",
      confidence: 94,
      location: "Second Floor - Master Ensuite",
      description: "Continuous low-flow siphon effect causing steady 14 L/hr draw into overflow tube.",
      severity: "High"
    },
    {
      title: "Supply Pipe Micro-Fissure / Fitting Seep",
      confidence: 42,
      location: "Sub-meter Zone 2 (Wall Cavity)",
      description: "Intermittent pressure fluctuation noted during static zero-demand window.",
      severity: "Medium"
    },
    {
      title: "Irrigation Solenoid Valve Failure",
      confidence: 18,
      location: "Outdoor Garden Zone A",
      description: "Minor weeping past internal diaphragm seal.",
      severity: "Low"
    }
  ];

  const correctiveActions = verdict?.correctiveActions || [
    { id: 1, title: "Isolate Shutoff Valve", desc: "Turn the localized chrome shutoff valve clockwise behind the Master Bath toilet." },
    { id: 2, title: "Perform Tank Dye Test", desc: "Drop 3 food dye drops in upper tank; wait 15 minutes without flushing. Dye in bowl confirms flapper leak." },
    { id: 3, title: "Replace Flapper Rubber Gasket", desc: "Swap 2-inch silicone flapper seal ($6.50 part cost, 10 min DIY install)." },
    { id: 4, title: "Re-check Smart Meter Baseline", desc: "Verify overnight 2 AM - 5 AM draw drops back below 3.0 Liters." }
  ];

  const toggleStep = (id) => {
    if (completedSteps.includes(id)) {
      setCompletedSteps(completedSteps.filter(s => s !== id));
    } else {
      const updated = [...completedSteps, id];
      setCompletedSteps(updated);
      if (updated.length === correctiveActions.length) {
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });
      }
    }
  };

  const handleSchedulePlumber = () => {
    setScheduled(true);
    confetti({ particleCount: 50, spread: 50, origin: { y: 0.8 } });
  };

  return (
    <div className="glass-panel rounded-3xl p-6 lg:p-8 space-y-6">
      
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 text-emerald-400">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Diagnostic Findings & Root Cause Analysis
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              AI volumetric signature matching continuously analyzes flow patterns to isolate hidden leaks.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300">
            Engine Confidence: <strong className="text-emerald-400">94%</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Probable Root Causes */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            Probable Root Causes ({rootCauses.length})
          </h4>

          <div className="space-y-3">
            {rootCauses.map((cause, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl border transition-all ${
                  idx === 0
                    ? 'bg-rose-950/30 border-rose-500/40 shadow-lg shadow-rose-950/20'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  <span className="text-sm font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                    {cause.title}
                  </span>

                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    cause.confidence > 80
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {cause.confidence}% Match
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-2">
                  {cause.description}
                </p>

                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800/60">
                  <span>Location: <strong className="text-slate-200 font-sans">{cause.location}</strong></span>
                  <span className="text-slate-400">Severity: <strong className="text-rose-400">{cause.severity}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Recommended Corrective Actions */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-2">
            <Wrench className="w-4 h-4 text-emerald-400" />
            Recommended Corrective Actions
          </h4>

          <div className="space-y-2.5">
            {correctiveActions.map((step) => {
              const isDone = completedSteps.includes(step.id);

              return (
                <div
                  key={step.id}
                  onClick={() => toggleStep(step.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
                    isDone
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className={`mt-0.5 flex items-center justify-center w-5 h-5 rounded-md border shrink-0 transition-colors ${
                    isDone
                      ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                      : 'border-slate-600 text-transparent'
                  }`}>
                    <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                  </div>

                  <div className="space-y-0.5">
                    <h5 className={`text-xs font-bold ${isDone ? 'line-through text-emerald-300' : 'text-white'}`}>
                      {step.id}. {step.title}
                    </h5>
                    <p className="text-[11px] text-slate-400 leading-snug">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Flow Footer */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            <button
              onClick={handleSchedulePlumber}
              disabled={scheduled}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs shadow-lg transition-all ${
                scheduled
                  ? 'bg-emerald-950 border border-emerald-500/50 text-emerald-300'
                  : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 shadow-emerald-500/20'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>{scheduled ? '✓ Plumber Visit Confirmed for Tomorrow 9:00 AM' : 'Schedule Certified Plumber'}</span>
            </button>

            <button
              onClick={onSimulateFix}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-200 font-semibold text-xs transition-colors"
            >
              <RefreshCw className="w-4 h-4 text-emerald-400" />
              <span>Reset & Re-Scan System</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}

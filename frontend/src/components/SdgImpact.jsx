import React from 'react';
import { Globe2, Zap, Droplets, ShieldCheck, TreePine, Award, ExternalLink } from 'lucide-react';

export default function SdgImpact({ totalSavedLiters }) {
  const kwhSaved = (totalSavedLiters * 0.0027).toFixed(1);
  const co2AvoidedKg = (kwhSaved * 0.42).toFixed(1);
  const treesEquivalent = (co2AvoidedKg / 21.7).toFixed(2);

  return (
    <div className="glass-panel rounded-3xl p-6 lg:p-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-500/20 via-teal-500/10 to-amber-500/10 border border-emerald-500/30 text-emerald-400">
            <Globe2 className="w-7 h-7 animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              UN Sustainable Development Goals (SDGs 6 & 7) Alignment
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Empowering property owners with AI early leak detection to conserve municipal freshwater and reduce water heating carbon footprints.
            </p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-xs font-mono font-bold text-emerald-300">
          Global Impact Benchmark
        </span>
      </div>

      {/* Grid comparing SDG 6 and SDG 7 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* SDG 6 Card */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-950/40 to-slate-900/80 border border-emerald-500/30 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 font-extrabold text-white text-lg flex items-center justify-center shadow-lg">
                6
              </div>
              <div>
                <h4 className="font-bold text-white text-base">SDG 6: Clean Water & Sanitation</h4>
                <p className="text-[11px] font-mono text-emerald-300">Target 6.4: Water-Use Efficiency</p>
              </div>
            </div>
            <Droplets className="w-6 h-6 text-emerald-400" />
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            By flagging 14 L/hr hidden overnight toilet leaks within 24 hours instead of waiting for a 30-day utility bill, early anomaly detection saves an average of <strong>10,080 Liters of clean potable water</strong> per incident.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Potable Water Saved</span>
              <div className="text-lg font-bold font-mono text-emerald-300 mt-0.5">{totalSavedLiters.toLocaleString()} L</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] font-mono text-slate-400 uppercase">System Efficiency</span>
              <div className="text-lg font-bold font-mono text-teal-300 mt-0.5">99.4%</div>
            </div>
          </div>
        </div>

        {/* SDG 7 Card */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-amber-950/40 to-slate-900/80 border border-amber-500/30 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-600 font-extrabold text-white text-lg flex items-center justify-center shadow-lg">
                7
              </div>
              <div>
                <h4 className="font-bold text-white text-base">SDG 7: Affordable & Clean Energy</h4>
                <p className="text-[11px] font-mono text-amber-300">Target 7.3: Energy Efficiency</p>
              </div>
            </div>
            <Zap className="w-6 h-6 text-amber-400" />
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Water distribution & domestic water heating account for over 18% of residential electricity consumption. Eliminating unmonitored hot/cold water leaks directly curbs unnecessary grid energy draw.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Processing Energy Saved</span>
              <div className="text-lg font-bold font-mono text-amber-300 mt-0.5">{kwhSaved} kWh</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] font-mono text-slate-400 uppercase">CO₂ Footprint Avoided</span>
              <div className="text-lg font-bold font-mono text-amber-200 mt-0.5">{co2AvoidedKg} kg</div>
            </div>
          </div>
        </div>

      </div>

      {/* Environmental Equivalent Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-amber-950/40 border border-emerald-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <TreePine className="w-8 h-8 text-emerald-400 shrink-0" />
          <div>
            <span className="font-bold text-white text-sm">Environmental Equivalent Impact</span>
            <p className="text-slate-300 mt-0.5">
              Preventing this leak sequence is equivalent to planting <strong className="text-emerald-300">{treesEquivalent} mature trees</strong> or taking a car off the road for 42 miles.
            </p>
          </div>
        </div>

        <a
          href="https://sdgs.un.org/goals"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-200 font-semibold shrink-0 transition-colors"
        >
          <span>Learn about UN SDGs</span>
          <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
        </a>
      </div>

    </div>
  );
}

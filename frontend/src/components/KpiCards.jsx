import React from 'react';
import { Droplet, BarChart3, Moon, DollarSign, ArrowUpRight, ArrowDownRight, Info, AlertTriangle } from 'lucide-react';

export default function KpiCards({ data }) {
  const { currentDailyLiters, baselineLiters, overnightDrawLiters, financialWasteWeekly } = data;

  const pctDiffDaily = Math.round(((currentDailyLiters - baselineLiters) / baselineLiters) * 100);
  const isOvernightCritical = overnightDrawLiters > 15;
  const isOvernightWarning = overnightDrawLiters > 5 && overnightDrawLiters <= 15;

  const kpis = [
    {
      title: "Current Daily Consumption",
      value: `${currentDailyLiters} L`,
      baselineText: `vs. ${baselineLiters} L baseline`,
      trend: `${pctDiffDaily > 0 ? '+' : ''}${pctDiffDaily}%`,
      trendUp: pctDiffDaily > 0,
      icon: Droplet,
      accentColor: pctDiffDaily > 50 ? "from-rose-500/20 to-amber-500/10 border-rose-500/30 text-rose-400" : "from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-400",
      tooltip: "Total volume measured over the last 24-hour smart meter logging cycle."
    },
    {
      title: "7-Day Baseline Average",
      value: `${baselineLiters} L`,
      baselineText: "Normal household benchmark",
      trend: "Optimal",
      trendUp: false,
      icon: BarChart3,
      accentColor: "from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-cyan-400",
      tooltip: "Rolling 7-day median baseline consumption when property is occupied normally."
    },
    {
      title: "Overnight Draw (2 AM - 5 AM)",
      value: `${overnightDrawLiters} L`,
      baselineText: isOvernightCritical ? "⚠️ Continuous Flow Detected" : "Normal Target: < 5 L",
      trend: isOvernightCritical ? "CRITICAL" : isOvernightWarning ? "ELEVATED" : "NORMAL",
      trendUp: isOvernightCritical || isOvernightWarning,
      icon: Moon,
      accentColor: isOvernightCritical 
        ? "from-rose-600/30 to-red-500/20 border-rose-500/50 text-rose-400 animate-pulse" 
        : isOvernightWarning 
        ? "from-amber-500/20 to-orange-500/10 border-amber-500/40 text-amber-400"
        : "from-teal-500/20 to-emerald-500/10 border-teal-500/30 text-teal-400",
      tooltip: "Water usage measured between 2:00 AM and 5:00 AM. Continuous flow during sleeping hours is the #1 signature of hidden leaks."
    },
    {
      title: "Financial Waste Alert",
      value: `$${financialWasteWeekly.toFixed(2)} / wk`,
      baselineText: `Est. $${(financialWasteWeekly * 52).toFixed(2)}/yr loss`,
      trend: financialWasteWeekly > 0 ? "WASTE LOSS" : "$0 LOSS",
      trendUp: financialWasteWeekly > 0,
      icon: DollarSign,
      accentColor: financialWasteWeekly > 1.0 
        ? "from-amber-500/25 to-yellow-500/10 border-amber-500/40 text-amber-300"
        : "from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-400",
      tooltip: "Calculated financial waste combining volumetric utility rates ($0.0046/L) plus domestic hot water energy penalty."
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi, index) => {
        const Icon = kpi.icon;

        return (
          <div
            key={index}
            className="group relative glass-panel glass-panel-hover rounded-2xl p-5 overflow-hidden transition-all duration-300"
          >
            {/* Ambient Background Glow */}
            <div className={`absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 rounded-full bg-gradient-to-br ${kpi.accentColor} opacity-20 blur-xl group-hover:opacity-40 transition-opacity`} />

            <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
              
              {/* Header Row */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase font-mono flex items-center gap-1.5">
                  {kpi.title}
                </span>

                <div className={`p-2 rounded-xl bg-gradient-to-br ${kpi.accentColor} border`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              {/* Main Metric Value */}
              <div>
                <div className="text-3xl font-extrabold font-mono tracking-tight text-white flex items-baseline gap-2">
                  {kpi.value}
                </div>
                <p className="text-xs text-slate-400 mt-1 flex items-center justify-between">
                  <span>{kpi.baselineText}</span>
                  
                  {/* Badge */}
                  <span className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                    kpi.trendUp && kpi.trend === "CRITICAL"
                      ? "bg-rose-950/80 border-rose-500/60 text-rose-300 animate-pulse"
                      : kpi.trendUp
                      ? "bg-amber-950/80 border-amber-500/50 text-amber-300"
                      : "bg-emerald-950/80 border-emerald-500/50 text-emerald-300"
                  }`}>
                    {kpi.trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {kpi.trend}
                  </span>
                </p>
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
}

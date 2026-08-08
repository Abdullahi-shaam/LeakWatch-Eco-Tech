import React from 'react';
import { Sliders, ShieldCheck, AlertTriangle, Siren, Flame } from 'lucide-react';

export default function ScenarioPresets({ currentScenarioId, onSelectScenario }) {
  const scenarios = [
    {
      id: 'normal',
      label: 'Normal Usage',
      sub: '85L Daily / 2L Night',
      icon: ShieldCheck,
      color: 'hover:border-emerald-500/50 hover:bg-emerald-950/30 text-emerald-300',
      activeColor: 'bg-emerald-950/80 border-emerald-500 text-emerald-300 shadow-lg shadow-emerald-950/50'
    },
    {
      id: 'minor',
      label: 'Minor Seep',
      sub: '145L Daily / 14L Night',
      icon: AlertTriangle,
      color: 'hover:border-amber-500/50 hover:bg-amber-950/30 text-amber-300',
      activeColor: 'bg-amber-950/80 border-amber-500 text-amber-300 shadow-lg shadow-amber-950/50'
    },
    {
      id: 'critical',
      label: 'Toilet Flapper Leak (Default)',
      sub: '280L Daily / 42L Night',
      icon: Siren,
      color: 'hover:border-rose-500/50 hover:bg-rose-950/30 text-rose-300',
      activeColor: 'bg-rose-950/90 border-rose-500 text-rose-300 shadow-lg shadow-rose-950/60 animate-pulse'
    },
    {
      id: 'burst',
      label: 'Pipe Fissure Burst',
      sub: '620L Daily / 115L Night',
      icon: Flame,
      color: 'hover:border-red-500/50 hover:bg-red-950/30 text-red-300',
      activeColor: 'bg-red-950/90 border-red-500 text-red-300 shadow-lg shadow-red-950/80'
    }
  ];

  return (
    <div className="glass-panel rounded-2xl p-3 flex flex-col md:flex-row items-center justify-between gap-3 border border-slate-800">
      <div className="flex items-center gap-2 shrink-0">
        <Sliders className="w-4 h-4 text-cyan-400" />
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
          Instant Leak Scenario Simulator:
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
        {scenarios.map((sc) => {
          const Icon = sc.icon;
          const isActive = currentScenarioId === sc.id;

          return (
            <button
              key={sc.id}
              onClick={() => onSelectScenario(sc.id)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-left border transition-all text-xs font-medium ${
                isActive ? sc.activeColor : `bg-slate-900/60 border-slate-800 ${sc.color}`
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <div className="truncate">
                <div className="font-bold truncate">{sc.label}</div>
                <div className="text-[10px] font-mono opacity-80 truncate">{sc.sub}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

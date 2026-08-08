import React from 'react';
import { LayoutDashboard, Activity, Stethoscope, History, Globe2, ChevronLeft, ChevronRight, Gauge, HelpCircle } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, isCollapsed, setIsCollapsed, totalSavedLiters }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'analytics', label: 'Consumption Analytics', icon: Activity },
    { id: 'diagnostics', label: 'Leak Diagnostics', icon: Stethoscope, badge: 'AI' },
    { id: 'history', label: 'Audit Log & Export', icon: History },
    { id: 'sdg', label: 'SDG 6 & 7 Impact', icon: Globe2 },
  ];

  return (
    <aside className={`sticky top-16 h-[calc(100vh-4rem)] flex flex-col justify-between glass-panel border-r border-slate-800/80 transition-all duration-300 z-20 ${
      isCollapsed ? 'w-16' : 'w-64'
    }`}>
      
      {/* Top Nav List */}
      <div className="p-3 space-y-2">
        <div className="flex items-center justify-between px-2 py-2 mb-2">
          {!isCollapsed && (
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
              Navigation
            </span>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors ml-auto"
            title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 border border-emerald-500/40 text-emerald-300 shadow-md shadow-emerald-500/5'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-110 ${
                  isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-200'
                }`} />
                
                {!isCollapsed && (
                  <div className="flex items-center justify-between w-full">
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Eco Savings Badge */}
      {!isCollapsed && (
        <div className="p-4 m-3 rounded-2xl bg-gradient-to-br from-emerald-950/40 to-slate-900/60 border border-emerald-800/40 text-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-emerald-400">
              <Gauge className="w-3.5 h-3.5" /> Lifetime Water Saved
            </span>
          </div>
          <div className="text-xl font-extrabold font-mono text-emerald-300">
            {totalSavedLiters.toLocaleString()} <span className="text-xs font-sans font-normal text-slate-400">Liters</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-relaxed">
            Prevented ~{Math.round(totalSavedLiters * 0.0027)} kWh of water municipal processing energy.
          </p>
        </div>
      )}

    </aside>
  );
}

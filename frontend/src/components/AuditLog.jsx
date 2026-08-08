import React, { useState } from 'react';
import { History, Download, Search, Filter, ShieldCheck, AlertTriangle, Siren, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AuditLog({ logs }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL');

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.date.includes(searchTerm) || (log.notes && log.notes.toLowerCase().includes(searchTerm.toLowerCase()));
    
    let verdictType = 'NORMAL';
    if (log.overnight > 15) verdictType = 'CRITICAL';
    else if (log.overnight > 5) verdictType = 'WARNING';

    if (filterType === 'ALL') return matchesSearch;
    return matchesSearch && verdictType === filterType;
  });

  const downloadCSV = () => {
    const headers = ['Date', 'Total Daily Usage (L)', 'Overnight Usage (L)', 'Baseline Average (L)', 'Status Verdict', 'Notes'];
    const csvRows = [
      headers.join(','),
      ...logs.map(log => {
        let verdict = 'NORMAL';
        if (log.overnight > 15) verdict = 'CRITICAL ANOMALY';
        else if (log.overnight > 5) verdict = 'WARNING';
        
        return [
          log.date,
          log.actual,
          log.overnight,
          log.baseline,
          `"${verdict}"`,
          `"${log.notes || ''}"`
        ].join(',');
      })
    ];

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `LeakWatch_Leak_Audit_Report_${new Date().toISOString().split('T')[0]}.csv`);
    a.click();
    confetti({ particleCount: 30, spread: 30, origin: { y: 0.8 } });
  };

  return (
    <div className="glass-panel rounded-3xl p-6 lg:p-8 space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-400">
            <History className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Smart Meter Audit Log & Historical Records</h3>
            <p className="text-xs text-slate-400 mt-0.5">Immutable 24-hour log history with automated anomaly verdict tagging.</p>
          </div>
        </div>

        <button
          onClick={downloadCSV}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 active:scale-95 transition-all self-start sm:self-auto"
        >
          <Download className="w-4 h-4 stroke-[2.5]" />
          <span>Export Audit Log (CSV)</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search dates or notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-mono text-slate-400">Filter:</span>
          {['ALL', 'CRITICAL', 'WARNING', 'NORMAL'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1 text-[11px] font-mono font-semibold rounded-lg border transition-all ${
                filterType === type
                  ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900/90 text-slate-400 font-mono text-[11px] uppercase tracking-wider border-b border-slate-800">
            <tr>
              <th className="p-3.5">Logging Date</th>
              <th className="p-3.5">Total Usage (L)</th>
              <th className="p-3.5">Overnight Draw (L)</th>
              <th className="p-3.5">Baseline (L)</th>
              <th className="p-3.5">Anomaly Verdict</th>
              <th className="p-3.5">Notes / Tag</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
            {filteredLogs.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-slate-500 font-sans">
                  No log entries matched your filter criteria.
                </td>
              </tr>
            ) : (
              filteredLogs.map((log, idx) => {
                const isCrit = log.overnight > 15;
                const isWarn = log.overnight > 5 && log.overnight <= 15;

                return (
                  <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                    <td className="p-3.5 font-bold text-white">{log.date}</td>
                    <td className="p-3.5 text-slate-200 font-semibold">{log.actual} L</td>
                    <td className={`p-3.5 font-bold ${isCrit ? 'text-rose-400' : isWarn ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {log.overnight} L
                    </td>
                    <td className="p-3.5 text-slate-400">{log.baseline} L</td>
                    <td className="p-3.5">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        isCrit
                          ? 'bg-rose-950/80 border-rose-500/50 text-rose-300'
                          : isWarn
                          ? 'bg-amber-950/80 border-amber-500/50 text-amber-300'
                          : 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                      }`}>
                        {isCrit ? <Siren className="w-3 h-3 text-rose-400" /> : isWarn ? <AlertTriangle className="w-3 h-3 text-amber-400" /> : <ShieldCheck className="w-3 h-3 text-emerald-400" />}
                        {isCrit ? 'CRITICAL LEAK' : isWarn ? 'WARNING' : 'NORMAL'}
                      </span>
                    </td>
                    <td className="p-3.5 font-sans text-slate-400 text-xs truncate max-w-xs">{log.notes || '—'}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

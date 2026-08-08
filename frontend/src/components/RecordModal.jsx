import React, { useState } from 'react';
import { X, Save, AlertTriangle, CheckCircle2, Droplet, Moon, Sparkles, Info } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function RecordModal({ isOpen, onClose, onSaveReading, initialData }) {
  const [totalLiters, setTotalLiters] = useState(initialData?.actual || 280);
  const [overnightLiters, setOvernightLiters] = useState(initialData?.overnight || 42);
  const [readingDate, setReadingDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const totalNum = parseFloat(totalLiters) || 0;
  const overnightNum = parseFloat(overnightLiters) || 0;

  // Real-time validation ratio
  const overnightRatio = totalNum > 0 ? (overnightNum / totalNum) * 100 : 0;
  const isCriticalOvernight = overnightNum > 15;
  const isWarningOvernight = overnightNum > 5 && overnightNum <= 15;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveReading({
      date: readingDate,
      actual: totalNum,
      overnight: overnightNum,
      baseline: 100,
      notes: notes || 'Manual IoT Reading Entry'
    });
    confetti({ particleCount: 40, spread: 40, origin: { y: 0.6 } });
    onClose();
  };

  const applyPreset = (total, overnight, note) => {
    setTotalLiters(total);
    setOvernightLiters(overnight);
    setNotes(note);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/80 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400">
              <Droplet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Record Daily Utility Reading</h3>
              <p className="text-xs text-slate-400">Input smart meter log values for real-time anomaly analysis.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Scenario Presets */}
        <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
          <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Quick Preset Loader:
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => applyPreset(85, 2, 'Normal Household Day')}
              className="px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs hover:border-emerald-500"
            >
              🟢 Normal (85L Total / 2L Night)
            </button>

            <button
              type="button"
              onClick={() => applyPreset(145, 12, 'Minor Seep Suspected')}
              className="px-2.5 py-1 rounded-lg bg-amber-950/60 border border-amber-800 text-amber-300 text-xs hover:border-amber-500"
            >
              🟠 Minor Leak (145L Total / 12L Night)
            </button>

            <button
              type="button"
              onClick={() => applyPreset(280, 42, 'Major Toilet Flapper Leak')}
              className="px-2.5 py-1 rounded-lg bg-rose-950/60 border border-rose-800 text-rose-300 text-xs hover:border-rose-500 font-bold"
            >
              🔴 Critical Leak (280L Total / 42L Night)
            </button>
          </div>
        </div>

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Reading Date */}
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">Logging Date</label>
              <input
                type="date"
                value={readingDate}
                onChange={(e) => setReadingDate(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white font-mono text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {/* Total Daily Usage */}
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">Total Daily Usage (Liters)</label>
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  max="5000"
                  step="1"
                  value={totalLiters}
                  onChange={(e) => setTotalLiters(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white font-mono text-sm focus:border-emerald-500 focus:outline-none"
                />
                <span className="absolute right-3 top-2.5 text-xs text-slate-500 font-mono">L</span>
              </div>
            </div>
          </div>

          {/* Overnight Usage (2 AM - 5 AM) */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-mono text-slate-400">Overnight Usage (2 AM - 5 AM) (Liters)</label>
              <span className="text-[11px] font-mono text-cyan-400 flex items-center gap-1">
                <Moon className="w-3 h-3" /> Target: &lt; 5 L
              </span>
            </div>

            <div className="relative">
              <input
                type="number"
                min="0"
                max="1000"
                step="0.5"
                value={overnightLiters}
                onChange={(e) => setOvernightLiters(e.target.value)}
                required
                className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border text-white font-mono text-sm focus:outline-none transition-colors ${
                  isCriticalOvernight
                    ? 'border-rose-500 focus:border-rose-400'
                    : isWarningOvernight
                    ? 'border-amber-500 focus:border-amber-400'
                    : 'border-slate-800 focus:border-emerald-500'
                }`}
              />
              <span className="absolute right-3 top-2.5 text-xs text-slate-500 font-mono">L</span>
            </div>
          </div>

          {/* Real-time Validation Feedback Box */}
          <div className={`p-3.5 rounded-2xl border text-xs leading-relaxed transition-all flex items-start gap-3 ${
            isCriticalOvernight
              ? 'bg-rose-950/40 border-rose-500/50 text-rose-200'
              : isWarningOvernight
              ? 'bg-amber-950/40 border-amber-500/50 text-amber-200'
              : 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
          }`}>
            {isCriticalOvernight ? (
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5 animate-bounce" />
            ) : isWarningOvernight ? (
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            )}

            <div>
              <div className="font-bold flex items-center gap-2">
                <span>Real-Time Anomaly Engine Verdict:</span>
                <span className="font-mono text-[11px] underline">
                  Overnight Draw Ratio: {overnightRatio.toFixed(1)}%
                </span>
              </div>
              <p className="mt-1 text-[11px] opacity-90">
                {isCriticalOvernight
                  ? `CRITICAL RISK: Overnight draw of ${overnightNum}L exceeds normal safety threshold (< 5L). Hidden continuous leak flagged.`
                  : isWarningOvernight
                  ? `ELEVATED RISK: Overnight draw of ${overnightNum}L is suspicious. Inspect fixtures.`
                  : `NORMAL: Usage levels are within optimal SDG 6 water conservation guidelines.`
                }
              </p>
            </div>
          </div>

          {/* Notes Input */}
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Inspection Notes / Location Tag</label>
            <input
              type="text"
              placeholder="e.g., Replaced Master Bath toilet flapper..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-emerald-500 focus:outline-none"
            />
          </div>

          {/* Submit Actions */}
          <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Save & Compute Verdict</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

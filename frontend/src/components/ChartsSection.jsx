import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { TrendingUp, Clock, Calendar, Info, Layers } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function ChartsSection({ historicalData, hourlyOvernightData }) {
  const [timeRange, setTimeRange] = useState('14'); // 7, 14, 30

  // Filter historical data based on time range
  const filteredData = historicalData.slice(-parseInt(timeRange));
  const dates = filteredData.map(d => d.date);
  const actualUsage = filteredData.map(d => d.actual);
  const baselineUsage = filteredData.map(d => d.baseline);

  // Line Chart Data Config
  const lineChartData = {
    labels: dates,
    datasets: [
      {
        label: 'Daily Consumption (L)',
        data: actualUsage,
        borderColor: '#10b981',
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(16, 185, 129, 0.4)');
          gradient.addColorStop(1, 'rgba(16, 185, 129, 0.0)');
          return gradient;
        },
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#10b981',
        pointBorderColor: '#090d16',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: '7-Day Rolling Baseline (L)',
        data: baselineUsage,
        borderColor: '#06b6d4',
        borderDash: [5, 5],
        backgroundColor: 'transparent',
        fill: false,
        tension: 0.2,
        pointRadius: 0,
        pointHoverRadius: 4,
      }
    ]
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          color: '#94a3b8',
          font: { family: 'Plus Jakarta Sans', size: 12, weight: 600 },
          usePointStyle: true,
          boxWidth: 8
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: (context) => ` ${context.dataset.label}: ${context.parsed.y} Liters`
        }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.04)' },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 11 } }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.04)' },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 11 } },
        beginAtZero: true
      }
    }
  };

  // Hourly Overnight Bar Chart Config (12 AM to 6 AM)
  const hourlyLabels = hourlyOvernightData.map(h => h.hour);
  const hourlyValues = hourlyOvernightData.map(h => h.volumeLiters);
  const isAnomalyPresent = hourlyValues.some((val, idx) => idx >= 2 && idx <= 5 && val > 3);

  const barChartData = {
    labels: hourlyLabels,
    datasets: [
      {
        label: 'Hourly Draw (L)',
        data: hourlyValues,
        backgroundColor: hourlyValues.map((val, idx) => {
          if (idx >= 2 && idx <= 5 && val > 3) {
            return 'rgba(243, 24, 66, 0.85)'; // Anomaly red highlight
          }
          return 'rgba(6, 182, 212, 0.65)';
        }),
        borderColor: hourlyValues.map((val, idx) => {
          if (idx >= 2 && idx <= 5 && val > 3) {
            return '#ef4444';
          }
          return '#06b6d4';
        }),
        borderWidth: 1,
        borderRadius: 8,
      }
    ]
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        padding: 10,
        callbacks: {
          label: (context) => ` Volume: ${context.parsed.y} Liters (${context.parsed.y > 3 ? 'Continuous Leak' : 'Normal'})`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 11 } }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.04)' },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 11 } },
        beginAtZero: true
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Main Consumption Trend Line Chart (Spans 2 columns) */}
      <div className="lg:col-span-2 glass-panel rounded-3xl p-6 flex flex-col justify-between">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-bold text-white">Daily Consumption vs 7-Day Baseline</h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Continuous monitoring comparing real-time smart meter volume against rolling average.
            </p>
          </div>

          {/* Range Selector Pills */}
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
            {['7', '14', '30'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1 text-xs font-mono font-semibold rounded-lg transition-all ${
                  timeRange === range
                    ? 'bg-emerald-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {range}D
              </button>
            ))}
          </div>
        </div>

        {/* Chart Canvas Container */}
        <div className="h-72 w-full">
          <Line data={lineChartData} options={lineChartOptions} />
        </div>

        {/* Footer Note */}
        <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1.5 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            Last updated: Just now
          </span>
          <span className="text-emerald-400/80 font-medium">
            AI Anomaly Engine Active
          </span>
        </div>

      </div>

      {/* Hourly Overnight Draw Bar Chart (1 Column) */}
      <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-bold text-white">Overnight Flow Signature</h3>
            </div>
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-slate-900 text-cyan-300 border border-slate-800">
              2 AM - 5 AM
            </span>
          </div>

          <p className="text-xs text-slate-400 mb-4">
            Hourly consumption breakdown while building occupants sleep. Red bars indicate unthrottled steady leak flow.
          </p>

          {/* Bar Chart Canvas Container */}
          <div className="h-56 w-full">
            <Bar data={barChartData} options={barChartOptions} />
          </div>
        </div>

        {/* Anomaly Insight Banner */}
        <div className={`mt-4 p-3 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 ${
          isAnomalyPresent
            ? 'bg-rose-950/40 border-rose-500/30 text-rose-200'
            : 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
        }`}>
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            {isAnomalyPresent ? (
              <span><strong>Hidden Leak Signature Detected:</strong> Steady 14 L/hr draw between 02:00 and 05:00 AM indicates active toilet flapper or line pressure drop.</span>
            ) : (
              <span><strong>Healthy Signature:</strong> Minimal to zero water draw detected between 02:00 AM and 05:00 AM.</span>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}

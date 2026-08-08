import React, { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import KpiCards from './components/KpiCards.jsx';
import VerdictBanner from './components/VerdictBanner.jsx';
import ChartsSection from './components/ChartsSection.jsx';
import DiagnosticsCard from './components/DiagnosticsCard.jsx';
import RecordModal from './components/RecordModal.jsx';
import ScenarioPresets from './components/ScenarioPresets.jsx';
import SdgImpact from './components/SdgImpact.jsx';
import AuditLog from './components/AuditLog.jsx';
import SdgModal from './components/SdgModal.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [isSdgModalOpen, setIsSdgModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPythonConnected, setIsPythonConnected] = useState(false);

  // Active Scenario State (Default: Prompt's 280L Daily / 42L Overnight Critical Leak)
  const [scenarioId, setScenarioId] = useState('critical');

  // KPI & Reading Data
  const [currentMetrics, setCurrentMetrics] = useState({
    currentDailyLiters: 280,
    baselineLiters: 100,
    overnightDrawLiters: 42,
    financialWasteWeekly: 1.55
  });

  // Verdict calculation function
  const computeVerdict = (overnight, daily, baseline) => {
    if (overnight > 15) {
      return {
        type: 'CRITICAL',
        title: 'CRITICAL ANOMALY: Continuous Overnight Leak Detected!',
        subtitle: `Overnight draw reached ${overnight} L between 02:00 AM and 05:00 AM (vs < 5 L normal target).`,
        details: 'Continuous 14 L/hr draw indicates toilet flapper failure or pipe fissure.',
        estimatedLeakRateLh: 14.0,
        confidence: 94,
        rootCauses: [
          {
            title: "Master Bath Toilet Flapper Valve Failure",
            confidence: 94,
            location: "Second Floor - Master Ensuite",
            description: "Continuous low-flow siphon effect causing steady 14 L/hr draw into overflow tube.",
            severity: "High"
          },
          {
            title: "Supply Line Fitting Micro-Fissure",
            confidence: 42,
            location: "Sub-meter Zone 2 (Wall Cavity)",
            description: "Intermittent pressure drop recorded during zero-demand window.",
            severity: "Medium"
          }
        ],
        correctiveActions: [
          { id: 1, title: "Isolate Shutoff Valve", desc: "Turn the localized chrome shutoff valve clockwise behind Master Bath toilet." },
          { id: 2, title: "Perform Tank Dye Test", desc: "Drop 3 food dye drops in upper tank; wait 15 minutes. Dye in bowl confirms flapper leak." },
          { id: 3, title: "Replace Silicone Flapper Seal", desc: "Swap 2-inch silicone flapper ($6.50 part cost, 10 min DIY install)." },
          { id: 4, title: "Re-check Smart Meter Baseline", desc: "Verify overnight 2 AM - 5 AM draw drops back below 3.0 Liters." }
        ]
      };
    } else if (overnight > 5) {
      return {
        type: 'WARNING',
        title: 'SYSTEM WARNING: Elevated Overnight Flow',
        subtitle: `Overnight draw reached ${overnight} L. Slight continuous seepage detected.`,
        details: 'Inspect faucet gaskets and outdoor hose bibs.',
        estimatedLeakRateLh: (overnight / 3).toFixed(1),
        confidence: 76,
        rootCauses: [
          {
            title: "Slow Faucet Drip or Outdoor Hose Bib Seep",
            confidence: 76,
            location: "Kitchen Sink / Rear Garden Bib",
            description: "Low pressure steady weeping detected during overnight sleep hours.",
            severity: "Medium"
          }
        ],
        correctiveActions: [
          { id: 1, title: "Inspect Fixtures", desc: "Check all faucets and outdoor hoses for visible slow dripping." },
          { id: 2, title: "Tighten Aerators", desc: "Ensure aerators and washers are firmly seated." }
        ]
      };
    } else {
      return {
        type: 'NORMAL',
        title: 'NORMAL: Plumbing System Operating Efficiently',
        subtitle: `Overnight draw is ${overnight} L (Optimal target < 5 L). Zero continuous leaks detected.`,
        details: 'Your water distribution network meets UN SDG 6 conservation guidelines.',
        estimatedLeakRateLh: 0.0,
        confidence: 99,
        rootCauses: [],
        correctiveActions: []
      };
    }
  };

  const [verdict, setVerdict] = useState(computeVerdict(42, 280, 100));

  // Historical 14-day line chart data
  const [historicalLogs, setHistoricalLogs] = useState([
    { date: 'Jul 26', actual: 98, overnight: 2, baseline: 100, notes: 'Normal' },
    { date: 'Jul 27', actual: 105, overnight: 3, baseline: 100, notes: 'Normal' },
    { date: 'Jul 28', actual: 92, overnight: 1, baseline: 100, notes: 'Normal' },
    { date: 'Jul 29', actual: 110, overnight: 2, baseline: 100, notes: 'Normal' },
    { date: 'Jul 30', actual: 95, overnight: 2, baseline: 100, notes: 'Normal' },
    { date: 'Jul 31', actual: 102, overnight: 4, baseline: 100, notes: 'Normal' },
    { date: 'Aug 01', actual: 115, overnight: 3, baseline: 100, notes: 'Normal' },
    { date: 'Aug 02', actual: 120, overnight: 6, baseline: 100, notes: 'Seep Starts' },
    { date: 'Aug 03', actual: 140, overnight: 12, baseline: 100, notes: 'Elevated Night Draw' },
    { date: 'Aug 04', actual: 180, overnight: 22, baseline: 100, notes: 'Leak Escalation' },
    { date: 'Aug 05', actual: 230, overnight: 34, baseline: 100, notes: 'Leak Escalation' },
    { date: 'Aug 06', actual: 260, overnight: 38, baseline: 100, notes: 'Flapper Leak' },
    { date: 'Aug 07', actual: 275, overnight: 40, baseline: 100, notes: 'Flapper Leak' },
    { date: 'Aug 08 (Today)', actual: 280, overnight: 42, baseline: 100, notes: 'Current Logged Reading' },
  ]);

  // Hourly Overnight Flow Breakdown (12 AM - 6 AM)
  const [hourlyOvernight, setHourlyOvernight] = useState([
    { hour: '12 AM', volumeLiters: 1.2 },
    { hour: '1 AM', volumeLiters: 0.8 },
    { hour: '2 AM', volumeLiters: 14.0 },
    { hour: '3 AM', volumeLiters: 14.1 },
    { hour: '4 AM', volumeLiters: 13.9 },
    { hour: '5 AM', volumeLiters: 14.0 },
    { hour: '6 AM', volumeLiters: 6.5 },
  ]);

  // Total Lifetime Saved Liters
  const [totalSavedLiters, setTotalSavedLiters] = useState(14250);

  // Poll Python API server to check status and sync data
  useEffect(() => {
    const checkPythonEngine = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/status', { method: 'GET' });
        if (res.ok) {
          const data = await res.json();
          if (data.status === 'online') {
            setIsPythonConnected(true);
          }
        } else {
          setIsPythonConnected(false);
        }
      } catch (e) {
        setIsPythonConnected(false);
      }
    };

    checkPythonEngine();
    const interval = setInterval(checkPythonEngine, 5000);
    return () => clearInterval(interval);
  }, []);

  // Play audio chime when critical anomaly is triggered
  useEffect(() => {
    if (verdict.type === 'CRITICAL' && !isMuted) {
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.5);
      } catch (e) {
        // AudioContext browser fallback
      }
    }
  }, [verdict, isMuted]);

  // Handle Scenario Preset Switch
  const handleSelectScenario = async (id) => {
    setScenarioId(id);

    // Sync preset with Python backend if connected
    if (isPythonConnected) {
      try {
        await fetch(`http://localhost:5000/api/preset/${id}`, { method: 'POST' });
      } catch (e) {
        console.warn('Python server sync skipped:', e);
      }
    }

    if (id === 'normal') {
      const daily = 85;
      const night = 2;
      setCurrentMetrics({
        currentDailyLiters: daily,
        baselineLiters: 100,
        overnightDrawLiters: night,
        financialWasteWeekly: 0.00
      });
      setVerdict(computeVerdict(night, daily, 100));
      setHourlyOvernight([
        { hour: '12 AM', volumeLiters: 0.5 },
        { hour: '1 AM', volumeLiters: 0.2 },
        { hour: '2 AM', volumeLiters: 0.4 },
        { hour: '3 AM', volumeLiters: 0.3 },
        { hour: '4 AM', volumeLiters: 0.2 },
        { hour: '5 AM', volumeLiters: 0.4 },
        { hour: '6 AM', volumeLiters: 4.2 },
      ]);
    } else if (id === 'minor') {
      const daily = 145;
      const night = 14;
      setCurrentMetrics({
        currentDailyLiters: daily,
        baselineLiters: 100,
        overnightDrawLiters: night,
        financialWasteWeekly: 0.45
      });
      setVerdict(computeVerdict(night, daily, 100));
      setHourlyOvernight([
        { hour: '12 AM', volumeLiters: 1.0 },
        { hour: '1 AM', volumeLiters: 0.5 },
        { hour: '2 AM', volumeLiters: 4.5 },
        { hour: '3 AM', volumeLiters: 4.8 },
        { hour: '4 AM', volumeLiters: 4.7 },
        { hour: '5 AM', volumeLiters: 4.6 },
        { hour: '6 AM', volumeLiters: 7.2 },
      ]);
    } else if (id === 'critical') {
      const daily = 280;
      const night = 42;
      setCurrentMetrics({
        currentDailyLiters: daily,
        baselineLiters: 100,
        overnightDrawLiters: night,
        financialWasteWeekly: 1.55
      });
      setVerdict(computeVerdict(night, daily, 100));
      setHourlyOvernight([
        { hour: '12 AM', volumeLiters: 1.2 },
        { hour: '1 AM', volumeLiters: 0.8 },
        { hour: '2 AM', volumeLiters: 14.0 },
        { hour: '3 AM', volumeLiters: 14.1 },
        { hour: '4 AM', volumeLiters: 13.9 },
        { hour: '5 AM', volumeLiters: 14.0 },
        { hour: '6 AM', volumeLiters: 6.5 },
      ]);
    } else if (id === 'burst') {
      const daily = 620;
      const night = 115;
      setCurrentMetrics({
        currentDailyLiters: daily,
        baselineLiters: 100,
        overnightDrawLiters: night,
        financialWasteWeekly: 6.80
      });
      setVerdict(computeVerdict(night, daily, 100));
      setHourlyOvernight([
        { hour: '12 AM', volumeLiters: 15.0 },
        { hour: '1 AM', volumeLiters: 35.0 },
        { hour: '2 AM', volumeLiters: 38.0 },
        { hour: '3 AM', volumeLiters: 39.0 },
        { hour: '4 AM', volumeLiters: 38.5 },
        { hour: '5 AM', volumeLiters: 37.5 },
        { hour: '6 AM', volumeLiters: 42.0 },
      ]);
    }
  };

  // Handle Save New Reading from Modal
  const handleSaveReading = async (newReading) => {
    const waste = newReading.overnight > 5 ? (newReading.overnight * 7 * 0.0052) : 0;
    setCurrentMetrics({
      currentDailyLiters: newReading.actual,
      baselineLiters: 100,
      overnightDrawLiters: newReading.overnight,
      financialWasteWeekly: waste
    });
    setVerdict(computeVerdict(newReading.overnight, newReading.actual, 100));

    // Send reading to Python backend if online
    if (isPythonConnected) {
      try {
        await fetch('http://localhost:5000/api/readings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            total_usage: newReading.actual,
            overnight_usage: newReading.overnight,
            notes: newReading.notes
          })
        });
      } catch (e) {
        console.warn('Python server post failed:', e);
      }
    }

    // Append to historical logs
    setHistoricalLogs(prev => [
      ...prev,
      {
        date: newReading.date,
        actual: newReading.actual,
        overnight: newReading.overnight,
        baseline: 100,
        notes: newReading.notes
      }
    ]);
  };

  // Handle Simulate Fix
  const handleSimulateFix = () => {
    handleSelectScenario('normal');
    setTotalSavedLiters(prev => prev + 280);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      
      {/* Top Fixed Header */}
      <Header
        onOpenRecordModal={() => setIsRecordModalOpen(true)}
        onOpenSdgModal={() => setIsSdgModalOpen(true)}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
        currentVerdict={verdict}
        isPythonConnected={isPythonConnected}
      />

      <div className="flex-1 flex w-full max-w-[1600px] mx-auto">
        
        {/* Left Collapsible Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isCollapsed={isSidebarCollapsed}
          setIsCollapsed={setIsSidebarCollapsed}
          totalSavedLiters={totalSavedLiters}
        />

        {/* Main Dashboard Display Area */}
        <main className="flex-1 p-4 lg:p-8 space-y-6 overflow-y-auto">
          
          {/* Quick Scenario Simulator Bar */}
          <ScenarioPresets
            currentScenarioId={scenarioId}
            onSelectScenario={handleSelectScenario}
          />

          {/* TAB 1: DASHBOARD OVERVIEW */}
          {activeTab === 'dashboard' && (
            <>
              {/* Status Alert Banner highlighting Anomaly Verdict */}
              <VerdictBanner
                verdict={verdict}
                onOpenDiagnostics={() => setActiveTab('diagnostics')}
                onSimulateFix={handleSimulateFix}
              />

              {/* Top Row KPI Summary Cards */}
              <KpiCards data={currentMetrics} />

              {/* Data Visualizations Section */}
              <ChartsSection
                historicalData={historicalLogs}
                hourlyOvernightData={hourlyOvernight}
              />

              {/* Diagnostic Findings Card */}
              <DiagnosticsCard
                verdict={verdict}
                onSimulateFix={handleSimulateFix}
              />
            </>
          )}

          {/* TAB 2: CONSUMPTION ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <ChartsSection
                historicalData={historicalLogs}
                hourlyOvernightData={hourlyOvernight}
              />
              <KpiCards data={currentMetrics} />
            </div>
          )}

          {/* TAB 3: LEAK DIAGNOSTICS */}
          {activeTab === 'diagnostics' && (
            <div className="space-y-6">
              <VerdictBanner
                verdict={verdict}
                onOpenDiagnostics={() => {}}
                onSimulateFix={handleSimulateFix}
              />
              <DiagnosticsCard
                verdict={verdict}
                onSimulateFix={handleSimulateFix}
              />
            </div>
          )}

          {/* TAB 4: AUDIT LOG & EXPORT */}
          {activeTab === 'history' && (
            <AuditLog logs={historicalLogs} />
          )}

          {/* TAB 5: SDG 6 & 7 IMPACT */}
          {activeTab === 'sdg' && (
            <SdgImpact totalSavedLiters={totalSavedLiters} />
          )}

        </main>
      </div>

      {/* Interactive Modals */}
      <RecordModal
        isOpen={isRecordModalOpen}
        onClose={() => setIsRecordModalOpen(false)}
        onSaveReading={handleSaveReading}
        initialData={historicalLogs[historicalLogs.length - 1]}
      />

      <SdgModal
        isOpen={isSdgModalOpen}
        onClose={() => setIsSdgModalOpen(false)}
      />

    </div>
  );
}

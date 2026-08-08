# LeakWatch Eco-Tech 💧⚡
## Smart Utility Anomaly & Hidden Leak Detector Dashboard

A sleek, modern, web-based dashboard interface for detecting smart utility anomalies and hidden water leaks aligned with **UN Sustainable Development Goals (SDG 6: Clean Water & Sanitation & SDG 7: Affordable & Clean Energy)**.

---

## 🌟 Key Features

1. **Modern Eco-Tech Aesthetic & Responsive Design**
   - Deep emerald green (`#064e3b`, `#10b981`), slate obsidian (`#0f172a`), cyan highlights (`#06b6d4`), warning orange (`#f97316`), and alert red (`#ef4444`).
   - Glassmorphism UI containers, ambient glowing micro-indicators, custom scrollbars, and `Plus Jakarta Sans` / `JetBrains Mono` typography.
   - Fully responsive layout featuring a collapsible Sidebar Navigation.

2. **Header & UN SDG Alignment**
   - **SDG 6 Badge (Target 6.4)**: Water-Use Efficiency & potable freshwater preservation.
   - **SDG 7 Badge (Target 7.3)**: Energy Efficiency & reduction of municipal pumping / water heating carbon footprints.
   - Live system status pill (`SYSTEM ACTIVE / MONITORING` or `CRITICAL LEAK ACTIVE`) with audio chime toggle.

3. **Top Row KPI Summary Cards**
   - **Current Daily Consumption**: Measured in Liters (e.g. `280 L` with vs. baseline % badge).
   - **7-Day Baseline Average**: Benchmark normal household consumption (e.g. `100 L`).
   - **Overnight Draw (2 AM - 5 AM)**: Crucial indicator for continuous hidden leaks (e.g. `42 L` - normal target is `< 5 L`).
   - **Financial Waste Alert**: Calculated weekly monetary loss plus domestic water heating energy penalty (e.g. `$1.55 / week`).

4. **3-Second Anomaly Verdict Banner**
   - Instant 3-second evaluation for property owners highlighting real-time leak status:
     - 🟢 **NORMAL VERDICT** (Optimal plumbing network efficiency)
     - 🟠 **WARNING VERDICT** (Elevated overnight draw detected)
     - 🔴 **CRITICAL ANOMALY VERDICT** (Unthrottled continuous leak active)

5. **Data Visualizations & Diagnostics Card**
   - **Line Chart**: 14-day tracking comparing Daily Consumption against the 7-Day Rolling Baseline (toggles for 7D, 14D, 30D).
   - **Hourly Overnight Bar Chart**: 12 AM to 6 AM flow signature highlighting continuous 14 L/hr draw during sleeping hours.
   - **Diagnostic Findings Card**: AI volumetric pattern matching isolating root causes (*Master Bath Toilet Flapper Valve Failure* at 94% confidence) with step-by-step corrective actions and plumber visit scheduler.

6. **Interactive Form Modal ("Record Daily Reading") & Preset Loader**
   - Modal form for logging smart meter readings with real-time continuous flow safety ratio validation.
   - Quick preset loader (*Normal*, *Minor Seep*, *Critical Flapper Leak*, *Pipe Burst*) for instant evaluation.

7. **Audit Log & CSV Exporter**
   - Immutable historical reading log table with search filtering and one-click `Export Audit Log (CSV)` functionality.

---

## 🛠️ Tech Stack

- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS v4 & Vanilla CSS custom HSL glass tokens
- **Icons**: Lucide React (`lucide-react`)
- **Charts**: Chart.js with `react-chartjs-2`
- **Effects**: Canvas Confetti & Web Audio API chime alerts

---

## 🚀 Quick Start Guide

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) installed on your system.

### Installation

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

4. Build for production:
   ```bash
   npm run build
   ```

---

## 📄 Standalone Single-File Version

For quick demonstration or offline presentation without Node dependencies, open `frontend/standalone.html` directly in any web browser.

---

## 📜 UN SDG Impact Metrics

- **Potable Water Conserved**: ~10,080 Liters saved per toilet leak cycle flagged early.
- **Grid Energy Processing Saved**: ~0.0027 kWh per liter of water pumping avoided.
- **CO₂ Footprint Avoided**: ~0.42 kg CO₂ avoided per kWh of water heating energy saved.

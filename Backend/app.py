"""
Smart Utility Anomaly & Hidden Leak Detector - Python REST API Server
Integrates Python backend modules (anomaly_engine, diagnostic, meter_data) with HTTP endpoints.
"""

from http.server import HTTPServer, BaseHTTPRequestHandler
import json
import urllib.parse
import sys
import os

# Add local directory to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from meter_data import MeterDataManager, MeterReading, validate_overnight_against_total
from anomaly_engine import calculate_rolling_average, detect_overnight_leak, evaluate_daily_anomaly
from diagnostic import run_root_cause_diagnostic, calculate_financial_and_environmental_impact

# Singleton instance of data manager
manager = MeterDataManager()

def initialize_default_data():
    manager.clear_history()
    sample_dataset = [
        (1, 98.0, 0.5, "Jul 26"),
        (2, 102.0, 0.0, "Jul 27"),
        (3, 95.0, 1.0, "Jul 28"),
        (4, 101.0, 0.5, "Jul 29"),
        (5, 99.0, 0.0, "Jul 30"),
        (6, 104.0, 1.2, "Jul 31"),
        (7, 280.0, 42.0, "Aug 08 (Today)")
    ]
    for day, total, overnight, note in sample_dataset:
        reading = MeterReading(day_number=day, total_usage=total, overnight_usage=overnight, utility_type="water")
        reading.notes = note
        manager.add_reading(reading)

# Initialize with sample data
initialize_default_data()


class LeakDetectorAPIHandler(BaseHTTPRequestHandler):

    def _set_cors_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')

    def do_OPTIONS(self):
        self.send_response(200, "OK")
        self._set_cors_headers()
        self.end_headers()

    def _respond_json(self, data, status_code=200):
        self.send_response(status_code)
        self.send_header('Content-Type', 'application/json')
        self._set_cors_headers()
        self.end_headers()
        self.wfile.write(json.dumps(data).encode('utf-8'))

    def do_GET(self):
        parsed_path = urllib.parse.urlparse(self.path)
        path = parsed_path.path

        if path == '/api/status' or path == '/api/health':
            self._respond_json({
                "status": "online",
                "engine": "Smart Utility Anomaly & Hidden Leak Detector Python Engine v2.4",
                "readings_count": len(manager.get_all_readings())
            })
            return

        if path == '/api/readings':
            readings = manager.get_all_readings()
            readings_data = []
            for r in readings:
                readings_data.append({
                    "day_number": r.day_number,
                    "total_usage": r.total_usage,
                    "overnight_usage": r.overnight_usage,
                    "utility_type": r.utility_type,
                    "notes": getattr(r, 'notes', f"Day {r.day_number}")
                })

            # Calculate diagnostic metrics
            latest = readings[-1] if readings else MeterReading(0, 0, 0)
            historical_totals = [r.total_usage for r in readings[:-1]] if len(readings) > 1 else [latest.total_usage]
            
            baseline = calculate_rolling_average(historical_totals, window_size=7)
            is_spike, dev_pct = evaluate_daily_anomaly(latest.total_usage, baseline, spike_multiplier=1.4)
            is_leak = detect_overnight_leak(latest.overnight_usage, threshold=5.0)

            diag = run_root_cause_diagnostic(is_spike, is_leak, dev_pct, utility_type="water")
            wasted_vol = max(0.0, latest.total_usage - baseline)
            impact = calculate_financial_and_environmental_impact(wasted_vol, utility_type="water")

            self._respond_json({
                "readings": readings_data,
                "latest": {
                    "day_number": latest.day_number,
                    "total_usage": latest.total_usage,
                    "overnight_usage": latest.overnight_usage,
                },
                "analysis": {
                    "baseline": round(baseline, 2),
                    "is_spike": is_spike,
                    "is_leak": is_leak,
                    "deviation_pct": round(dev_pct, 2),
                    "diagnostic": diag,
                    "impact": impact
                }
            })
            return

        if path == '/api/diagnostic':
            readings = manager.get_all_readings()
            if not readings:
                self._respond_json({"error": "No readings found"}, status_code=400)
                return
            latest = readings[-1]
            historical_totals = [r.total_usage for r in readings[:-1]] if len(readings) > 1 else [latest.total_usage]
            baseline = calculate_rolling_average(historical_totals, window_size=7)
            is_spike, dev_pct = evaluate_daily_anomaly(latest.total_usage, baseline)
            is_leak = detect_overnight_leak(latest.overnight_usage, threshold=5.0)
            diag = run_root_cause_diagnostic(is_spike, is_leak, dev_pct)
            wasted_vol = max(0.0, latest.total_usage - baseline)
            impact = calculate_financial_and_environmental_impact(wasted_vol)
            self._respond_json({
                "latest_day": latest.day_number,
                "diagnostic": diag,
                "impact": impact,
                "baseline": baseline
            })
            return

        self._respond_json({"error": "Endpoint not found"}, status_code=404)

    def do_POST(self):
        parsed_path = urllib.parse.urlparse(self.path)
        path = parsed_path.path

        content_length = int(self.headers.get('Content-Length', 0))
        post_data = self.rfile.read(content_length).decode('utf-8') if content_length > 0 else "{}"
        
        try:
            body = json.loads(post_data) if post_data else {}
        except Exception:
            body = {}

        if path == '/api/readings':
            total_usage = float(body.get('total_usage', 0))
            overnight_usage = float(body.get('overnight_usage', 0))
            notes = body.get('notes', 'Manual API Entry')

            if total_usage < 0 or overnight_usage < 0:
                self._respond_json({"error": "Usage values cannot be negative"}, status_code=400)
                return

            if overnight_usage > total_usage:
                self._respond_json({"error": "Overnight usage cannot exceed total daily usage"}, status_code=400)
                return

            readings = manager.get_all_readings()
            next_day = len(readings) + 1
            reading = MeterReading(next_day, total_usage, overnight_usage, "water")
            reading.notes = notes
            manager.add_reading(reading)

            self._respond_json({"success": True, "day_number": next_day, "reading": {
                "day_number": next_day,
                "total_usage": total_usage,
                "overnight_usage": overnight_usage,
                "notes": notes
            }})
            return

        if path.startswith('/api/preset/'):
            preset_name = path.replace('/api/preset/', '').lower()
            manager.clear_history()

            if preset_name == 'normal':
                dataset = [(1, 95.0, 1.0), (2, 98.0, 0.5), (3, 100.0, 1.5), (4, 90.0, 0.8), (5, 85.0, 2.0)]
            elif preset_name == 'minor':
                dataset = [(1, 95.0, 1.0), (2, 98.0, 0.5), (3, 110.0, 6.0), (4, 125.0, 9.0), (5, 145.0, 14.0)]
            elif preset_name == 'critical':
                dataset = [(1, 98.0, 0.5), (2, 102.0, 0.0), (3, 95.0, 1.0), (4, 101.0, 0.5), (5, 99.0, 0.0), (6, 104.0, 1.2), (7, 280.0, 42.0)]
            elif preset_name == 'burst':
                dataset = [(1, 100.0, 1.0), (2, 110.0, 2.0), (3, 300.0, 50.0), (4, 480.0, 85.0), (5, 620.0, 115.0)]
            else:
                initialize_default_data()
                dataset = []

            for idx, (day, tot, ov) in enumerate(dataset, 1):
                r = MeterReading(idx, tot, ov, "water")
                r.notes = f"Preset {preset_name.capitalize()} Day {idx}"
                manager.add_reading(r)

            self._respond_json({"success": True, "preset": preset_name, "count": len(manager.get_all_readings())})
            return

        self._respond_json({"error": "Endpoint not found"}, status_code=404)

    def do_DELETE(self):
        parsed_path = urllib.parse.urlparse(self.path)
        if parsed_path.path == '/api/readings':
            manager.clear_history()
            self._respond_json({"success": True, "message": "History cleared"})
            return
        self._respond_json({"error": "Endpoint not found"}, status_code=404)


def run_server(port=5000):
    server_address = ('', port)
    httpd = HTTPServer(server_address, LeakDetectorAPIHandler)
    print("=" * 60)
    print(f"  Python Anomaly & Leak Detection Engine API active on http://localhost:{port}")
    print("=" * 60)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Python API server.")
        httpd.server_close()

if __name__ == '__main__':
    port = 5000
    if len(sys.argv) > 1 and sys.argv[1].isdigit():
        port = int(sys.argv[1])
    run_server(port)

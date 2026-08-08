# Main execution script that runs the console menu.

import sys
from meter_data import MeterDataManager, MeterReading, validate_positive_float, validate_overnight_against_total
from anomaly_engine import calculate_rolling_average, detect_overnight_leak, evaluate_daily_anomaly
from diagnostic import run_root_cause_diagnostic, calculate_financial_and_environmental_impact


def display_header() -> None:
    # Prints application title
    print("\n" + "=" * 60)
    print("      SMART UTILITY ANOMALY & HIDDEN LEAK DETECTOR")
    print("=" * 60)


def display_menu() -> None:
    # Shows available menu options
    print("\n[ MAIN MENU ]")
    print("  1. Load Sample Preset Data (Quick Demo)")
    print("  2. Record Daily Meter Reading")
    print("  3. View Saved History Log")
    print("  4. Run Leak & Anomaly Diagnostic")
    print("  5. Display Cost & Waste Impact Report")
    print("  6. Clear Saved Data")
    print("  7. Exit")
    print("-" * 60)


def load_preset_demo_data(manager: MeterDataManager) -> None:
    # Loads 7 days of sample test data with a leak on Day 7
    manager.clear_history()
    
    # Sample format: (Day, Total Liters, Overnight Liters)
    sample_dataset = [
        (1, 98.0, 0.5),
        (2, 102.0, 0.0),
        (3, 95.0, 1.0),
        (4, 101.0, 0.5),
        (5, 99.0, 0.0),
        (6, 104.0, 1.2),
        (7, 280.0, 42.0)  # Day 7 has a major leak
    ]
    
    for day, total, overnight in sample_dataset:
        reading = MeterReading(day_number=day, total_usage=total, overnight_usage=overnight, utility_type="water")
        manager.add_reading(reading)
        
    print("\n   [✓] 7 Days of demo data loaded successfully!")


def handle_manual_entry(manager: MeterDataManager) -> None:
    # Asks user to enter today's usage numbers
    print("\n--- [ RECORD DAILY METER READING ] ---")
    readings = manager.get_all_readings()
    next_day = len(readings) + 1

    print(f"Entering Data for Day #{next_day}")
    total_val = validate_positive_float("   Enter Total Daily Usage (Liters): ")
    
    while True:
        overnight_val = validate_positive_float("   Enter Overnight Usage (2 AM - 5 AM) (Liters): ")
        if validate_overnight_against_total(overnight_val, total_val):
            break

    new_reading = MeterReading(
        day_number=next_day,
        total_usage=total_val,
        overnight_usage=overnight_val,
        utility_type="water"
    )
    manager.add_reading(new_reading)
    print(f"   [✓] Day #{next_day} saved!")


def display_history(manager: MeterDataManager) -> None:
    # Prints saved daily usage records in a neat table
    readings = manager.get_all_readings()
    
    if not readings:
        print("\n   [!] No saved records found. Please add data first.")
        return

    print("\n" + "=" * 50)
    print(f"{'Day':<6} | {'Total Usage':<15} | {'Overnight Usage':<15}")
    print("-" * 50)
    for r in readings:
        print(f"Day {r.day_number:<2} | {r.total_usage:<11.2f} L | {r.overnight_usage:<11.2f} L")
    print("=" * 50)


def run_diagnostic_workflow(manager: MeterDataManager) -> None:
    # Checks the latest day against past average and prints findings
    readings = manager.get_all_readings()
    
    if len(readings) < 2:
        print("\n   [!] Need at least 2 days of readings to run analysis.")
        return

    latest = readings[-1]
    historical_totals = [r.total_usage for r in readings[:-1]]
    
    # Run engine calculations
    baseline = calculate_rolling_average(historical_totals, window_size=7)
    is_spike, dev_pct = evaluate_daily_anomaly(latest.total_usage, baseline, spike_multiplier=1.4)
    is_leak = detect_overnight_leak(latest.overnight_usage, threshold=5.0)

    # Get causes and financial impact
    diag = run_root_cause_diagnostic(is_spike, is_leak, dev_pct, utility_type="water")
    wasted_vol = max(0.0, latest.total_usage - baseline)
    impact = calculate_financial_and_environmental_impact(wasted_vol, utility_type="water")

    # Print report
    print("\n" + "*" * 60)
    print("              DIAGNOSTIC & ANOMALY REPORT")
    print("*" * 60)
    print(f"  Day Analyzed              : Day #{latest.day_number}")
    print(f"  Today's Total Usage       : {latest.total_usage:.2f} Liters")
    print(f"  Past Average Baseline     : {baseline:.2f} Liters")
    print(f"  Overnight Usage (2-5 AM)  : {latest.overnight_usage:.2f} Liters")
    print(f"  Difference vs Average     : {diag['deviation_pct']:+.1f}%")
    print("-" * 60)
    print(f"  STATUS VERDICT            : [{diag['status']}]")
    print("-" * 60)
    
    if diag['causes']:
        print("  PROBABLE CAUSES:")
        for idx, cause in enumerate(diag['causes'], 1):
            print(f"    {idx}. {cause}")
        print(f"\n  RECOMMENDED ACTION       : {diag['action']}")
        print(f"  ESTIMATED WASTED WATER   : {wasted_vol:.2f} Liters")
        print(f"  PROJECTED MONEY LOSS     : ${impact['financial_loss_usd']} USD / week")
        print(f"  WASTED CARBON           : {impact['co2_emitted_kg']} kg CO2")
    else:
        print(f"  NOTE                     : {diag['action']}")
    print("*" * 60)


def main() -> None:
    # Main menu loop
    manager = MeterDataManager()
    display_header()
    
    while True:
        display_menu()
        try:
            choice = input("Select an option (1-7): ").strip()
            
            if choice == '1':
                load_preset_demo_data(manager)
            elif choice == '2':
                handle_manual_entry(manager)
            elif choice == '3':
                display_history(manager)
            elif choice == '4' or choice == '5':
                run_diagnostic_workflow(manager)
            elif choice == '6':
                manager.clear_history()
                print("\n   [✓] All saved data cleared.")
            elif choice == '7':
                print("\nGoodbye!")
                sys.exit(0)
            else:
                print("   [!] Invalid choice. Enter a number from 1 to 7.")
                
        except Exception as e:
            print(f"   [!] System error: {e}")


if __name__ == "__main__":
    main()
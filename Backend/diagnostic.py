# Figures out what caused a leak and calculates lost money and carbon.

from typing import Dict, Any


def run_root_cause_diagnostic(
    is_spike: bool, 
    is_overnight_leak: bool, 
    dev_pct: float, 
    utility_type: str = "water"
) -> Dict[str, Any]:
    # Decides the probable cause based on usage patterns
    status = "NORMAL"
    probable_causes = []
    recommended_action = "Everything looks normal. No action needed."

    # Both night leak AND huge day spike
    if is_overnight_leak and is_spike:
        status = "CRITICAL ANOMALY"
        probable_causes = [
            "Major pipe leak or burst valve",
            "Toilet flapper stuck completely open",
            "Irrigation system left running"
        ]
        recommended_action = "Turn off the main water valve immediately and check pipes!"

    # Night leak only (silent leak)
    elif is_overnight_leak:
        status = "WARNING: CONTINUOUS LEAK DETECTED"
        probable_causes = [
            "Silent running toilet leak",
            "Dripping outdoor hose or faucet",
            "Small pipe leak"
        ]
        recommended_action = "Put food coloring in toilet tanks to check for silent leaks."

    # Daytime spike only (appliance overuse)
    elif is_spike:
        status = "WARNING: ABNORMAL CONSUMPTION SPIKE"
        probable_causes = [
            "Heavy appliance use (washing machine, filling a pool)",
            "Faulty meter sensor"
        ]
        recommended_action = "Check if any big appliances were running longer than usual."

    return {
        "status": status,
        "causes": probable_causes,
        "action": recommended_action,
        "deviation_pct": round(dev_pct, 2)
    }


def calculate_financial_and_environmental_impact(
    wasted_units: float, 
    utility_type: str = "water", 
    unit_rate: float = 0.85
) -> Dict[str, float]:
    # Calculates wasted money ($) and wasted carbon (kg CO2)
    if utility_type == "water":
        # Water rate per 1000 Liters
        financial_loss = (wasted_units / 1000.0) * unit_rate
        co2_wasted = wasted_units * 0.0003
    else:
        financial_loss = wasted_units * unit_rate
        co2_wasted = wasted_units * 0.475

    return {
        "financial_loss_usd": round(max(0.0, financial_loss), 2),
        "co2_emitted_kg": round(max(0.0, co2_wasted), 2)
    }
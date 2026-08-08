# Contains math functions to calculate average usage and detect leaks.

from typing import List, Tuple


def calculate_rolling_average(values: List[float], window_size: int = 7) -> float:
    # Calculates the average usage over the last 7 days
    if not values:
        return 0.0
    
    # Take the most recent days (up to window_size)
    recent_subset = values[-window_size:]
    return sum(recent_subset) / len(recent_subset)


def detect_overnight_leak(overnight_usage: float, threshold: float = 5.0) -> bool:
    # Checks if water ran continuously at night above the limit
    return overnight_usage >= threshold


def evaluate_daily_anomaly(
    current_reading: float, 
    historical_baseline: float, 
    spike_multiplier: float = 1.4
) -> Tuple[bool, float]:
    # Checks if today's usage is 40% higher than normal (a spike)
    if historical_baseline <= 0:
        return False, 0.0

    # Calculate percentage difference from average
    percentage_deviation = ((current_reading - historical_baseline) / historical_baseline) * 100.0
    
    # Flag as spike if today is over the limit
    is_anomaly = current_reading >= (historical_baseline * spike_multiplier)
    
    return is_anomaly, percentage_deviation
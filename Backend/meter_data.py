# Handles reading entries, validating inputs, and storing historical data.

from typing import List, Dict, Optional


class MeterReading:
    # Stores a single day's meter entry
    def __init__(self, day_number: int, total_usage: float, overnight_usage: float, utility_type: str = "water"):
        self.day_number = day_number
        self.total_usage = total_usage
        self.overnight_usage = overnight_usage  # Usage between 2 AM and 5 AM
        self.utility_type = utility_type.lower()


def validate_positive_float(prompt_text: str) -> float:
    # Asks for a number and makes sure it is positive and not text
    while True:
        try:
            val = float(input(prompt_text))
            if val < 0:
                print("   [!] Error: Number cannot be negative. Try again.")
                continue
            return val
        except ValueError:
            print("   [!] Error: Please enter a valid number.")


def validate_overnight_against_total(overnight_val: float, total_val: float) -> bool:
    # Makes sure overnight usage is not larger than total daily usage
    if overnight_val > total_val:
        print("   [!] Logic Error: Overnight usage cannot be more than total daily usage!")
        return False
    return True


class MeterDataManager:
    # Holds a list of all daily readings in memory
    def __init__(self):
        self.readings: List[MeterReading] = []

    def add_reading(self, reading: MeterReading) -> None:
        # Adds a new reading to the list
        self.readings.append(reading)

    def get_all_readings(self) -> List[MeterReading]:
        # Returns all saved readings
        return self.readings

    def get_total_usage_series(self) -> List[float]:
        # Returns just the total daily usage numbers as a list
        return [r.total_usage for r in self.readings]

    def clear_history(self) -> None:
        # Erases all saved readings
        self.readings.clear()
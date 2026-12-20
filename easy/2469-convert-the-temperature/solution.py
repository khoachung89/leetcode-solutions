from typing import List


class Solution:
    def convertTemperature(self, celsius: float) -> List[float]:
        # Kelvin shifts the zero point; Fahrenheit also rescales the degree (1.8x).
        return [celsius + 273.15, celsius * 1.80 + 32.00]

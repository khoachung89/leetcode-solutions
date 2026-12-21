from typing import List


class Solution:
    def maxEnergyBoost(self, energyDrinkA: List[int], energyDrinkB: List[int]) -> int:
        # a, b = best total up to hour i when hour i drinks A / B
        # a2, b2 = the same values one hour earlier (0 before the start)
        a2 = b2 = 0
        a = b = 0
        for x, y in zip(energyDrinkA, energyDrinkB):
            # stay on the same drink, or switch: the previous hour is lost (cleansing)
            na = max(a, b2) + x
            nb = max(b, a2) + y
            a2, b2 = a, b
            a, b = na, nb
        return max(a, b)

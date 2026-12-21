from typing import List


class Solution:
    def countTestedDevices(self, batteryPercentages: List[int]) -> int:
        tested = 0  # every tested device lowered all later ones by 1
        for p in batteryPercentages:
            if p - tested > 0:
                tested += 1
        return tested

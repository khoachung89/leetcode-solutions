from typing import List


class Solution:
    def largestAltitude(self, gain: List[int]) -> int:
        altitude = 0
        highest = 0  # the starting point at altitude 0 counts
        for g in gain:
            altitude += g
            highest = max(highest, altitude)
        return highest

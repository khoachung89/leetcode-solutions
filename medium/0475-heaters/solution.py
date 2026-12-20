from typing import List


class Solution:
    def findRadius(self, houses: List[int], heaters: List[int]) -> int:
        houses = sorted(houses)
        heaters = sorted(heaters)
        radius = 0
        h = 0  # nearest heater for the current house; it never moves left
        for x in houses:
            while h + 1 < len(heaters) and abs(heaters[h + 1] - x) <= abs(heaters[h] - x):
                h += 1
            radius = max(radius, abs(heaters[h] - x))
        return radius

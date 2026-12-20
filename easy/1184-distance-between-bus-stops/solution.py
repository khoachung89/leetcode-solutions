from typing import List


class Solution:
    def distanceBetweenBusStops(self, distance: List[int], start: int, destination: int) -> int:
        lo, hi = min(start, destination), max(start, destination)
        clockwise = sum(distance[lo:hi])  # the stretch from lo forward to hi
        return min(clockwise, sum(distance) - clockwise)  # or the rest of the loop

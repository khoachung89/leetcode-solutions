from typing import List


class Solution:
    def nearestDrone(self, drones: List[List[int]], target: List[int]) -> int:
        tx, ty = target
        best, best_dist = -1, float("inf")
        for i, (x, y, reach) in enumerate(drones):
            dist = abs(x - tx) + abs(y - ty)
            if dist <= reach and dist < best_dist:  # strict: ties keep the smaller index
                best, best_dist = i, dist
        return best

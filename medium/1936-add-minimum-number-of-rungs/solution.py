from typing import List


class Solution:
    def addRungs(self, rungs: List[int], dist: int) -> int:
        added = 0
        prev = 0  # we start on the floor at height 0
        for h in rungs:
            gap = h - prev
            # A gap of g needs ceil(g / dist) - 1 = (g - 1) // dist extra rungs.
            added += (gap - 1) // dist
            prev = h
        return added

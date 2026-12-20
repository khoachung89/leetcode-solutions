from typing import List


class Solution:
    def maxConsecutive(self, bottom: int, top: int, special: List[int]) -> int:
        floors = sorted(special)
        # Gaps below the first special floor and above the last one.
        best = max(floors[0] - bottom, top - floors[-1])
        # Gaps strictly between two neighbouring special floors.
        for i in range(1, len(floors)):
            best = max(best, floors[i] - floors[i - 1] - 1)
        return best

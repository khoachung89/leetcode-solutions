from typing import List


class Solution:
    def minimumIndex(self, capacity: List[int], itemSize: int) -> int:
        best = -1
        for i, c in enumerate(capacity):
            # Strict < keeps the smallest index among equal capacities.
            if c >= itemSize and (best == -1 or c < capacity[best]):
                best = i
        return best

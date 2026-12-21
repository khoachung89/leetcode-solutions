from typing import List


class Solution:
    def maximumSumOfHeights(self, maxHeights: List[int]) -> int:
        n = len(maxHeights)
        best = 0
        for peak in range(n):
            # Walk away from the peak; each tower is capped by its neighbour closer to the peak.
            total = cap = maxHeights[peak]
            for i in range(peak - 1, -1, -1):
                cap = min(cap, maxHeights[i])
                total += cap
            cap = maxHeights[peak]
            for i in range(peak + 1, n):
                cap = min(cap, maxHeights[i])
                total += cap
            best = max(best, total)
        return best

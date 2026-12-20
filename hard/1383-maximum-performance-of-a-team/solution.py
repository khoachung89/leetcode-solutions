import heapq
from typing import List


class Solution:
    def maxPerformance(self, n: int, speed: List[int], efficiency: List[int], k: int) -> int:
        MOD = 10**9 + 7
        engineers = sorted(zip(efficiency, speed), reverse=True)
        heap: List[int] = []  # min-heap of the chosen speeds
        total = 0
        best = 0
        for eff, spd in engineers:
            # eff is the smallest efficiency among everyone considered so far.
            heapq.heappush(heap, spd)
            total += spd
            if len(heap) > k:
                total -= heapq.heappop(heap)
            best = max(best, total * eff)
        return best % MOD

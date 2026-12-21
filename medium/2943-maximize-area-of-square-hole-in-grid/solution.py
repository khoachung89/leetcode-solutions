from typing import List


class Solution:
    def maximizeSquareHoleArea(self, n: int, m: int, hBars: List[int], vBars: List[int]) -> int:
        def widest_gap(bars: List[int]) -> int:
            # Removing a run of k consecutive bars merges k + 1 unit cells.
            bars = sorted(bars)
            best = run = 1
            for i in range(1, len(bars)):
                run = run + 1 if bars[i] == bars[i - 1] + 1 else 1
                best = max(best, run)
            return best + 1

        side = min(widest_gap(hBars), widest_gap(vBars))
        return side * side

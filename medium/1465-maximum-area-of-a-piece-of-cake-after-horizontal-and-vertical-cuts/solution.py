from typing import List


class Solution:
    def maxArea(self, h: int, w: int, horizontalCuts: List[int], verticalCuts: List[int]) -> int:
        MOD = 1_000_000_007

        def widest_gap(length: int, cuts: List[int]) -> int:
            cuts = sorted(cuts)
            best = max(cuts[0], length - cuts[-1])
            for i in range(1, len(cuts)):
                best = max(best, cuts[i] - cuts[i - 1])
            return best

        return widest_gap(h, horizontalCuts) * widest_gap(w, verticalCuts) % MOD

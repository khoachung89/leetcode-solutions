from typing import List


class Solution:
    def minCost(self, colors: str, neededTime: List[int]) -> int:
        total = 0
        keep = 0  # largest time in the current run of equal colours (the balloon we keep)
        for i, t in enumerate(neededTime):
            if i > 0 and colors[i] != colors[i - 1]:
                keep = 0
            total += min(keep, t)  # remove the cheaper of the kept one and the new one
            keep = max(keep, t)
        return total

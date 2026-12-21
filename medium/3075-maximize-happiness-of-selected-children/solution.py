from typing import List


class Solution:
    def maximumHappinessSum(self, happiness: List[int], k: int) -> int:
        happiness = sorted(happiness, reverse=True)
        total = 0
        for i in range(k):
            # the i-th pick has waited i turns, so it lost i points (never below 0)
            gain = happiness[i] - i
            if gain <= 0:
                break
            total += gain
        return total

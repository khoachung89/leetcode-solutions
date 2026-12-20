from typing import List


class Solution:
    def maxScoreSightseeingPair(self, values: List[int]) -> int:
        best_left = values[0]  # max of values[i] + i over i < j
        best = 0
        for j in range(1, len(values)):
            best = max(best, best_left + values[j] - j)
            best_left = max(best_left, values[j] + j)
        return best

from typing import List


class Solution:
    def maxScore(self, nums: List[int]) -> int:
        # Largest values first keep every prefix sum as high as possible.
        total = 0
        score = 0
        for x in sorted(nums, reverse=True):
            total += x
            if total <= 0:
                break  # later values are no larger, so the sum never turns positive again
            score += 1
        return score

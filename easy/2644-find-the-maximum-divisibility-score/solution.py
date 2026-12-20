from typing import List


class Solution:
    def maxDivScore(self, nums: List[int], divisors: List[int]) -> int:
        best_div, best_score = 0, -1
        for d in divisors:
            score = sum(1 for x in nums if x % d == 0)
            # Higher score wins; on a tie the smaller divisor wins.
            if score > best_score or (score == best_score and d < best_div):
                best_div, best_score = d, score
        return best_div

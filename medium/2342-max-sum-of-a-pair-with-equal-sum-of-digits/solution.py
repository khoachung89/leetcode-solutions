from typing import List


class Solution:
    def maximumSum(self, nums: List[int]) -> int:
        best = {}  # digit sum -> largest value seen so far
        ans = -1
        for x in nums:
            s, y = 0, x
            while y:
                s += y % 10
                y //= 10
            if s in best:
                ans = max(ans, best[s] + x)
                best[s] = max(best[s], x)
            else:
                best[s] = x
        return ans

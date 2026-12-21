from typing import List


class Solution:
    def maximumStrongPairXor(self, nums: List[int]) -> int:
        best = 0
        n = len(nums)
        for i in range(n):
            for j in range(i, n):
                x, y = nums[i], nums[j]
                # Strong pair: the gap is at most the smaller value.
                if abs(x - y) <= min(x, y):
                    best = max(best, x ^ y)
        return best

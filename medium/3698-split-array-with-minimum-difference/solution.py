from typing import List


class Solution:
    def splitArray(self, nums: List[int]) -> int:
        n = len(nums)
        # inc[i]: nums[0..i] strictly increasing; dec[i]: nums[i..n-1] strictly decreasing
        inc = [True] * n
        for i in range(1, n):
            inc[i] = inc[i - 1] and nums[i - 1] < nums[i]
        dec = [True] * n
        for i in range(n - 2, -1, -1):
            dec[i] = dec[i + 1] and nums[i] > nums[i + 1]

        total = sum(nums)
        best = -1
        prefix = 0
        for i in range(n - 1):
            prefix += nums[i]
            if inc[i] and dec[i + 1]:
                diff = abs(prefix - (total - prefix))
                if best == -1 or diff < best:
                    best = diff
        return best

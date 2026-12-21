from typing import List


class Solution:
    def minRemoval(self, nums: List[int], k: int) -> int:
        nums = sorted(nums)
        n = len(nums)
        best = 0
        r = 0
        for l in range(n):
            if r < l:
                r = l
            while r < n and nums[r] <= nums[l] * k:
                r += 1
            best = max(best, r - l)
        return n - best

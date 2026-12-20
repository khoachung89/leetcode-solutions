from typing import List


class Solution:
    def maxNumOfMarkedIndices(self, nums: List[int]) -> int:
        nums = sorted(nums)
        n = len(nums)
        half = n // 2
        i = 0  # next small element waiting for a partner
        for j in range(n - half, n):
            if i < half and 2 * nums[i] <= nums[j]:
                i += 1
        return 2 * i

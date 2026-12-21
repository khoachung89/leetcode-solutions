from typing import List


class Solution:
    def minCost(self, nums: List[int]) -> int:
        n = len(nums)
        best = None
        i = 0
        while i < n:
            j = i
            while j + 1 < n and nums[j + 1] == nums[i]:
                j += 1
            length = j - i + 1
            # A single element at either end can never be the source of an operation.
            if not (length == 1 and (i == 0 or i == n - 1)):
                cost = nums[i] * (n - length)
                if best is None or cost < best:
                    best = cost
            i = j + 1
        return best

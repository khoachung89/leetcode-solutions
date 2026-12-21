from typing import List


class Solution:
    def firstStableIndex(self, nums: List[int], k: int) -> int:
        n = len(nums)
        suffix_min = [0] * n
        cur = nums[-1]
        for i in range(n - 1, -1, -1):
            cur = min(cur, nums[i])
            suffix_min[i] = cur
        prefix_max = nums[0]
        for i in range(n):
            prefix_max = max(prefix_max, nums[i])
            if prefix_max - suffix_min[i] <= k:
                return i
        return -1

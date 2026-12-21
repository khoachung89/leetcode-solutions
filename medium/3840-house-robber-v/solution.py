from typing import List


class Solution:
    def rob(self, nums: List[int], colors: List[int]) -> int:
        take, skip = nums[0], 0  # best with house i robbed / not robbed
        for i in range(1, len(nums)):
            if colors[i] != colors[i - 1]:
                new_take = nums[i] + max(take, skip)
            else:
                new_take = nums[i] + skip
            take, skip = new_take, max(take, skip)
        return max(take, skip)

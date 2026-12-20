from typing import List


class Solution:
    def sumOfBeauties(self, nums: List[int]) -> int:
        n = len(nums)
        suffix_min = [0] * n
        suffix_min[-1] = nums[-1]
        for i in range(n - 2, -1, -1):
            suffix_min[i] = min(nums[i], suffix_min[i + 1])
        total = 0
        prefix_max = nums[0]
        for i in range(1, n - 1):
            if prefix_max < nums[i] < suffix_min[i + 1]:
                total += 2  # bigger than everything left, smaller than everything right
            elif nums[i - 1] < nums[i] < nums[i + 1]:
                total += 1
            prefix_max = max(prefix_max, nums[i])
        return total

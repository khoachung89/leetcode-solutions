from typing import List


class Solution:
    def findValidElements(self, nums: List[int]) -> List[int]:
        n = len(nums)
        # right_max[i]: largest value strictly to the right of i (0 when none; values are >= 1)
        right_max = [0] * n
        for i in range(n - 2, -1, -1):
            right_max[i] = max(right_max[i + 1], nums[i + 1])
        result = []
        left_max = 0  # largest value strictly to the left
        for i, v in enumerate(nums):
            if i == 0 or i == n - 1 or v > left_max or v > right_max[i]:
                result.append(v)
            left_max = max(left_max, v)
        return result

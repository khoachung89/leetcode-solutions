from typing import List


class Solution:
    def countOperationsToEmptyArray(self, nums: List[int]) -> int:
        n = len(nums)
        pos = sorted(range(n), key=lambda i: nums[i])  # positions in removal order
        ops = n  # every element is removed once
        for i in range(1, n):
            # the next smallest sits before the previous one: one full lap over
            # the n - i elements still in the array
            if pos[i] < pos[i - 1]:
                ops += n - i
        return ops

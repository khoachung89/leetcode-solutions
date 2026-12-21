from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        n = len(nums)
        ops = 0
        for i in range(n - 2):
            if nums[i] == 0:
                # the leftmost 0 can only be fixed by the window starting here
                for k in range(i, i + 3):
                    nums[k] ^= 1
                ops += 1
        return ops if nums[n - 2] == 1 and nums[n - 1] == 1 else -1

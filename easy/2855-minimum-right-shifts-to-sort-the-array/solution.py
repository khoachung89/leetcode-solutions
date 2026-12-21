from typing import List


class Solution:
    def minimumRightShifts(self, nums: List[int]) -> int:
        n = len(nums)
        drop = -1  # index i where nums[i] > nums[i + 1]
        for i in range(n - 1):
            if nums[i] > nums[i + 1]:
                if drop != -1:
                    return -1  # two descents: not a rotation of a sorted array
                drop = i
        if drop == -1:
            return 0
        # The tail after the drop must fit before the head.
        if nums[-1] > nums[0]:
            return -1
        return n - 1 - drop

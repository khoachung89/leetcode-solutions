from typing import List


class Solution:
    def partitionDisjoint(self, nums: List[int]) -> int:
        left_max = nums[0]  # max of the current left part
        seen_max = nums[0]  # max of everything seen so far
        length = 1
        for i in range(1, len(nums)):
            x = nums[i]
            seen_max = max(seen_max, x)
            if x < left_max:
                # x must join the left part, and so must everything before it
                length = i + 1
                left_max = seen_max
        return length

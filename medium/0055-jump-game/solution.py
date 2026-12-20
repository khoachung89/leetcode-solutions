from typing import List


class Solution:
    def canJump(self, nums: List[int]) -> bool:
        reach = 0  # farthest index reachable so far
        for i, step in enumerate(nums):
            if i > reach:
                return False  # index i can never be reached
            reach = max(reach, i + step)
            if reach >= len(nums) - 1:
                return True
        return True

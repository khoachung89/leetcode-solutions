from typing import List


class Solution:
    def smallestAbsent(self, nums: List[int]) -> int:
        present = set(nums)
        # smallest integer strictly above sum / n (floor division rounds down, also for negatives)
        x = max(1, sum(nums) // len(nums) + 1)
        while x in present:
            x += 1
        return x

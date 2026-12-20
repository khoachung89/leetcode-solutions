from typing import List


class Solution:
    def minElements(self, nums: List[int], limit: int, goal: int) -> int:
        diff = abs(goal - sum(nums))
        # Each new element can cover at most `limit` of the gap.
        return (diff + limit - 1) // limit

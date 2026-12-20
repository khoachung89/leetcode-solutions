from typing import List


class Solution:
    def minimumReplacement(self, nums: List[int]) -> int:
        ops = 0
        limit = nums[-1]  # every piece to the left must stay <= limit
        for x in reversed(nums[:-1]):
            if x <= limit:
                limit = x
                continue
            parts = (x + limit - 1) // limit  # fewest pieces, each <= limit
            ops += parts - 1
            limit = x // parts  # the largest possible smallest piece
        return ops

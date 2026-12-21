from typing import List


class Solution:
    def returnToBoundaryCount(self, nums: List[int]) -> int:
        position = 0
        returns = 0
        for step in nums:
            position += step
            if position == 0:  # back on the boundary after this move
                returns += 1
        return returns

from typing import List


class Solution:
    def maximumPossibleSize(self, nums: List[int]) -> int:
        # keep every element that is at least the maximum before it;
        # each smaller element is merged into the block of the last kept one
        count, best = 0, 0
        for x in nums:
            if x >= best:
                count += 1
                best = x
        return count

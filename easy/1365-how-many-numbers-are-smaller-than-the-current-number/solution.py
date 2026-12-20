from typing import List


class Solution:
    def smallerNumbersThanCurrent(self, nums: List[int]) -> List[int]:
        # Values are 0..100: count each value, then prefix sums give
        # how many values are strictly smaller than v.
        count = [0] * 102
        for x in nums:
            count[x + 1] += 1
        for v in range(1, 102):
            count[v] += count[v - 1]
        return [count[x] for x in nums]

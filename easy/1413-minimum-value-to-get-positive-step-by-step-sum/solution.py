from typing import List


class Solution:
    def minStartValue(self, nums: List[int]) -> int:
        running = 0
        lowest = 0  # smallest prefix sum seen, counting the empty prefix
        for x in nums:
            running += x
            lowest = min(lowest, running)
        return 1 - lowest

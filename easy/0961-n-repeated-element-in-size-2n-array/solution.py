from typing import List


class Solution:
    def repeatedNTimes(self, nums: List[int]) -> int:
        # Every other value appears once, so the first value seen twice is the answer.
        seen = set()
        for x in nums:
            if x in seen:
                return x
            seen.add(x)
        return -1

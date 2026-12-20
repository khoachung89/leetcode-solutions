from typing import List


class Solution:
    def divideArray(self, nums: List[int]) -> bool:
        counts = [0] * 501
        for x in nums:
            counts[x] += 1
        return all(c % 2 == 0 for c in counts)

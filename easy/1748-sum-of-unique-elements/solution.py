from typing import List


class Solution:
    def sumOfUnique(self, nums: List[int]) -> int:
        count = {}
        for x in nums:
            count[x] = count.get(x, 0) + 1
        return sum(v for v, c in count.items() if c == 1)

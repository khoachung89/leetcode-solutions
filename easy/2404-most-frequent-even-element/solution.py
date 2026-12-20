from typing import List


class Solution:
    def mostFrequentEven(self, nums: List[int]) -> int:
        count = {}
        for x in nums:
            if x % 2 == 0:
                count[x] = count.get(x, 0) + 1
        best, best_count = -1, 0
        for x, c in count.items():
            if c > best_count or (c == best_count and x < best):
                best, best_count = x, c
        return best

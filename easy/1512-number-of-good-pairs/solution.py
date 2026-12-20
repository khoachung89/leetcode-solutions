from typing import List


class Solution:
    def numIdenticalPairs(self, nums: List[int]) -> int:
        seen = {}  # value -> how many times it appeared so far
        pairs = 0
        for x in nums:
            c = seen.get(x, 0)
            pairs += c  # x pairs with every earlier equal value
            seen[x] = c + 1
        return pairs

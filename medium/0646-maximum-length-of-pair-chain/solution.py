from typing import List


class Solution:
    def findLongestChain(self, pairs: List[List[int]]) -> int:
        count = 0
        last_end = float("-inf")  # right end of the last pair in the chain
        for left, right in sorted(pairs, key=lambda p: p[1]):  # earliest finish first
            if left > last_end:
                count += 1
                last_end = right
        return count

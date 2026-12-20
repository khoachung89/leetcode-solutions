from typing import List


class Solution:
    def longestSubsequence(self, arr: List[int], difference: int) -> int:
        best_end = {}  # value -> longest valid subsequence ending with that value
        best = 0
        for x in arr:
            length = best_end.get(x - difference, 0) + 1
            best_end[x] = length
            best = max(best, length)
        return best

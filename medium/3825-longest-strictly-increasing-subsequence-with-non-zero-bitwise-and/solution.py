from bisect import bisect_left
from typing import List


class Solution:
    def longestSubsequence(self, nums: List[int]) -> int:
        best = 0
        # A non-zero AND means some bit is set in every chosen element.
        for b in range(30):
            tails = []  # tails[L] = smallest last value of an increasing run of length L + 1
            for x in nums:
                if x >> b & 1:
                    i = bisect_left(tails, x)  # strict: replace the first tail >= x
                    if i == len(tails):
                        tails.append(x)
                    else:
                        tails[i] = x
            best = max(best, len(tails))
        return best

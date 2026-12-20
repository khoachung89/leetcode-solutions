from bisect import bisect_left
from typing import List


class Solution:
    def lengthOfLIS(self, nums: List[int]) -> int:
        # tails[k] = smallest possible last value of a strictly increasing
        # subsequence of length k + 1 seen so far. tails stays sorted.
        tails = []
        for x in nums:
            k = bisect_left(tails, x)  # first tail >= x
            if k == len(tails):
                tails.append(x)
            else:
                tails[k] = x
        return len(tails)

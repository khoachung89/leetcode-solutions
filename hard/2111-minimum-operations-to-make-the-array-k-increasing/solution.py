from bisect import bisect_right
from typing import List


class Solution:
    def kIncreasing(self, arr: List[int], k: int) -> int:
        ops = 0
        for start in range(k):
            # the chain start, start + k, start + 2k, ... must become non-decreasing
            tails: List[int] = []  # tails[L] = smallest tail of a non-decreasing subsequence of length L + 1
            length = 0
            for i in range(start, len(arr), k):
                x = arr[i]
                pos = bisect_right(tails, x)  # bisect_right: equal values may extend the subsequence
                if pos == len(tails):
                    tails.append(x)
                else:
                    tails[pos] = x
                length += 1
            ops += length - len(tails)  # keep the longest non-decreasing subsequence, change the rest
        return ops

from bisect import bisect_left
from typing import List


class Solution:
    def minOperations(self, target: List[int], arr: List[int]) -> int:
        pos = {v: i for i, v in enumerate(target)}  # target values are distinct
        tails = []  # tails[L] = smallest tail of an increasing run of length L + 1
        for v in arr:
            i = pos.get(v)
            if i is None:
                continue
            j = bisect_left(tails, i)
            if j == len(tails):
                tails.append(i)
            else:
                tails[j] = i
        return len(target) - len(tails)

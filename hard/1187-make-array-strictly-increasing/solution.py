from bisect import bisect_right
from typing import List


class Solution:
    def makeArrayIncreasing(self, arr1: List[int], arr2: List[int]) -> int:
        pool = sorted(set(arr2))
        # dp: value of the last element so far -> fewest replacements to get there
        dp = {-1: 0}
        for a in arr1:
            nxt = {}
            for last, cost in dp.items():
                if a > last and cost < nxt.get(a, float("inf")):
                    nxt[a] = cost  # keep a
                k = bisect_right(pool, last)
                if k < len(pool):  # replace a by the smallest usable value
                    b = pool[k]
                    if cost + 1 < nxt.get(b, float("inf")):
                        nxt[b] = cost + 1
            if not nxt:
                return -1
            dp = nxt
        return min(dp.values())

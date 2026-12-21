from typing import List


class Solution:
    def minimumValueSum(self, nums: List[int], andValues: List[int]) -> int:
        m = len(andValues)
        FRESH = -1  # all bits set: the open piece has no elements yet
        # cur[j]: AND of the open piece j -> smallest sum of the closed pieces' last values
        cur = [dict() for _ in range(m + 1)]
        cur[0][FRESH] = 0
        for x in nums:
            nxt = [dict() for _ in range(m + 1)]
            for j in range(m):
                t = andValues[j]
                for a, cost in cur[j].items():
                    na = a & x
                    if na & t != t:
                        continue  # a bit that piece j needs is gone for good
                    if cost < nxt[j].get(na, 1 << 60):
                        nxt[j][na] = cost  # keep piece j open
                    if na == t and cost + x < nxt[j + 1].get(FRESH, 1 << 60):
                        nxt[j + 1][FRESH] = cost + x  # close piece j at x
            cur = nxt
        return cur[m].get(FRESH, -1)

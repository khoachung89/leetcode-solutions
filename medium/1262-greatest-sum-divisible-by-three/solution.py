from typing import List


class Solution:
    def maxSumDivThree(self, nums: List[int]) -> int:
        # best[r] = largest sum seen so far whose remainder mod 3 is r (-1 if none; sums are never negative).
        best = [0, -1, -1]
        for x in nums:
            nxt = best[:]
            for r in range(3):
                if best[r] < 0:
                    continue
                cand = best[r] + x
                if cand > nxt[cand % 3]:
                    nxt[cand % 3] = cand
            best = nxt
        return best[0]

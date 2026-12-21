from typing import List


class Solution:
    def minimumDifference(self, nums: List[int], k: int) -> int:
        best = float("inf")
        ors = []  # distinct ORs of subarrays ending at the current index, increasing
        for x in nums:
            nxt = [x]
            for v in ors:
                w = v | x
                if w != nxt[-1]:
                    nxt.append(w)
            ors = nxt
            for v in ors:
                best = min(best, abs(k - v))
        return best

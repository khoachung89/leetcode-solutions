from typing import List


class Solution:
    def maxScore(self, nums: List[int], x: int) -> int:
        NEG = float("-inf")
        # best[p] = best score of a path that currently ends on a value of parity p
        best = [NEG, NEG]
        best[nums[0] & 1] = nums[0]
        for v in nums[1:]:
            p = v & 1
            cand = max(best[p], best[p ^ 1] - x) + v
            if cand > best[p]:
                best[p] = cand
        return max(best)

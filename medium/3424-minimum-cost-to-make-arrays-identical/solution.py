from typing import List


class Solution:
    def minCost(self, arr: List[int], brr: List[int], k: int) -> int:
        # Without rearranging: fix each position directly.
        direct = sum(abs(a - b) for a, b in zip(arr, brr))
        # One rearrangement (cost k) can produce any order, so pair sorted values.
        matched = sum(abs(a - b) for a, b in zip(sorted(arr), sorted(brr)))
        return min(direct, k + matched)

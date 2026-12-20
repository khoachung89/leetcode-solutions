from typing import List

MOD = 1_000_000_007


class Solution:
    def kConcatenationMaxSum(self, arr: List[int], k: int) -> int:
        def kadane(times: int) -> int:
            best = cur = 0  # the empty subarray is allowed
            for _ in range(times):
                for x in arr:
                    cur = max(cur + x, x)
                    best = max(best, cur)
            return best

        if k == 1:
            return kadane(1) % MOD
        best = kadane(2)  # covers any run crossing one seam
        total = sum(arr)
        if total > 0:
            best += (k - 2) * total  # whole middle copies only help when positive
        return best % MOD

from typing import List


class Solution:
    def minimumCost(self, nums: List[int], cost: List[int], k: int) -> int:
        n = len(nums)
        pn = [0] * (n + 1)  # prefix sums of nums
        pc = [0] * (n + 1)  # prefix sums of cost
        for i in range(n):
            pn[i + 1] = pn[i] + nums[i]
            pc[i + 1] = pc[i] + cost[i]

        # k * (index of a subarray) * (its cost) summed over all subarrays equals
        # k * (sum over each subarray start l of cost[l..n-1]), so the index disappears
        inf = float("inf")
        dp = [inf] * (n + 1)  # dp[r] = best cost to split the first r elements
        dp[0] = 0
        for r in range(1, n + 1):
            best = inf
            for l in range(r):
                cand = dp[l] + pn[r] * (pc[r] - pc[l]) + k * (pc[n] - pc[l])
                if cand < best:
                    best = cand
            dp[r] = best
        return dp[n]

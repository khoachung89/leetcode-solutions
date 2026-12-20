from typing import List


class Solution:
    def maximumANDSum(self, nums: List[int], numSlots: int) -> int:
        # Each slot has two seats: seat j belongs to slot j // 2 + 1.
        # dp[mask] = best sum after placing nums[0 .. popcount(mask) - 1] into the seats in mask.
        seats = 2 * numSlots
        n = len(nums)
        dp = [-1] * (1 << seats)
        dp[0] = 0
        best = 0
        for mask in range(1 << seats):
            if dp[mask] < 0:
                continue
            c = bin(mask).count("1")
            if c == n:
                best = max(best, dp[mask])
                continue
            for j in range(seats):
                if not mask & (1 << j):
                    nxt = mask | (1 << j)
                    val = dp[mask] + (nums[c] & (j // 2 + 1))
                    if val > dp[nxt]:
                        dp[nxt] = val
        return best

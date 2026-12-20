from typing import List


class Solution:
    def minimumXORSum(self, nums1: List[int], nums2: List[int]) -> int:
        n = len(nums1)
        full = 1 << n
        INF = float("inf")
        dp = [INF] * full  # dp[mask]: best sum pairing nums1[0..k-1] with the nums2 indexes in mask, k = popcount
        dp[0] = 0
        for mask in range(full):
            if dp[mask] == INF:
                continue
            i = bin(mask).count("1")  # next element of nums1 to pair
            if i == n:
                continue
            for j in range(n):
                if not mask & (1 << j):
                    nxt = mask | (1 << j)
                    cand = dp[mask] + (nums1[i] ^ nums2[j])
                    if cand < dp[nxt]:
                        dp[nxt] = cand
        return dp[full - 1]

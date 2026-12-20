from typing import List


class Solution:
    def minimumIncompatibility(self, nums: List[int], k: int) -> int:
        n = len(nums)
        size = n // k
        if size == 1:
            return 0
        # A value that appears more than k times cannot be spread over k groups.
        for v in set(nums):
            if nums.count(v) > k:
                return -1
        full = (1 << n) - 1
        INF = float("inf")

        # cost[mask] for every valid group: exactly `size` indexes, all values distinct.
        cost = {}
        by_low = [[] for _ in range(n)]  # valid groups, keyed by their lowest index
        for mask in range(1, full + 1):
            if bin(mask).count("1") != size:
                continue
            vals = [nums[i] for i in range(n) if mask >> i & 1]
            if len(set(vals)) != size:
                continue
            cost[mask] = max(vals) - min(vals)
            by_low[(mask & -mask).bit_length() - 1].append(mask)

        # dp[mask]: least total incompatibility for filling the indexes in mask
        # with whole groups. The next group always takes the lowest free index,
        # so each partition is built in exactly one order.
        dp = [INF] * (full + 1)
        dp[0] = 0
        for mask in range(full):
            if dp[mask] == INF:
                continue
            free = full ^ mask
            low = (free & -free).bit_length() - 1
            for g in by_low[low]:
                if g & mask == 0:
                    nxt = mask | g
                    val = dp[mask] + cost[g]
                    if val < dp[nxt]:
                        dp[nxt] = val
        return dp[full] if dp[full] != INF else -1

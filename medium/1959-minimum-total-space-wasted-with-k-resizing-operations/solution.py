from typing import List


class Solution:
    def minSpaceWastedKResizing(self, nums: List[int], k: int) -> int:
        n = len(nums)
        INF = float("inf")
        segs = k + 1  # k resizes split the timeline into at most k + 1 blocks
        # dp[i][s]: least waste for the first i moments using exactly s blocks
        dp = [[INF] * (segs + 1) for _ in range(n + 1)]
        dp[0][0] = 0
        for i in range(1, n + 1):
            mx = total = 0
            for l in range(i - 1, -1, -1):  # last block is nums[l..i-1]
                mx = max(mx, nums[l])
                total += nums[l]
                cost = mx * (i - l) - total
                prev = dp[l]
                row = dp[i]
                for s in range(1, segs + 1):
                    if prev[s - 1] + cost < row[s]:
                        row[s] = prev[s - 1] + cost
        return min(dp[n][1:])

from typing import List


class Solution:
    def countRoutes(self, locations: List[int], start: int, finish: int, fuel: int) -> int:
        MOD = 10**9 + 7
        n = len(locations)
        # dp[f][i] = routes that end at finish, starting at city i with f fuel left
        dp = [[0] * n for _ in range(fuel + 1)]
        for f in range(fuel + 1):
            for i in range(n):
                ways = 1 if i == finish else 0  # stopping here is one route
                for j in range(n):
                    if j == i:
                        continue
                    cost = abs(locations[i] - locations[j])
                    if cost <= f:
                        ways += dp[f - cost][j]
                dp[f][i] = ways % MOD
        return dp[fuel][start]

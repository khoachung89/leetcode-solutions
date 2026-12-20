from typing import List

MOD = 10**9 + 7


class Solution:
    def numberWays(self, hats: List[List[int]]) -> int:
        n = len(hats)
        # For each hat, the people who like it (as a list of person indexes).
        fans = [[] for _ in range(41)]
        for person, liked in enumerate(hats):
            for h in liked:
                fans[h].append(person)

        full = (1 << n) - 1
        # dp[mask] = ways to give distinct hats (among those processed so far) to exactly
        # the people in mask. Hats are processed one by one; each goes to nobody or to one fan.
        dp = [0] * (1 << n)
        dp[0] = 1
        for h in range(1, 41):
            if not fans[h]:
                continue
            # Go downward over masks so each hat is used at most once (like 0/1 knapsack).
            for mask in range(full, -1, -1):
                ways = dp[mask]
                if ways == 0:
                    continue
                for p in fans[h]:
                    bit = 1 << p
                    if not mask & bit:
                        dp[mask | bit] = (dp[mask | bit] + ways) % MOD
        return dp[full]

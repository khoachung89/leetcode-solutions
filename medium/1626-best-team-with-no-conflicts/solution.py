from typing import List


class Solution:
    def bestTeamScore(self, scores: List[int], ages: List[int]) -> int:
        players = sorted(zip(ages, scores))  # by age, then by score
        n = len(players)
        # dp[i]: best total of a team whose last (oldest, highest-scoring) member is player i
        dp = [0] * n
        for i in range(n):
            s = players[i][1]
            best = 0
            for j in range(i):
                if players[j][1] <= s and dp[j] > best:
                    best = dp[j]
            dp[i] = best + s
        return max(dp)

from typing import List


class Solution:
    def maxCompatibilitySum(self, students: List[List[int]], mentors: List[List[int]]) -> int:
        m = len(students)
        # score[i][j]: number of matching answers between student i and mentor j
        score = [[sum(a == b for a, b in zip(s, t)) for t in mentors] for s in students]
        # dp[mask]: best total when the first popcount(mask) students got the mentors in mask
        dp = [-1] * (1 << m)
        dp[0] = 0
        for mask in range(1 << m):
            if dp[mask] < 0:
                continue
            i = bin(mask).count("1")
            if i == m:
                continue
            for j in range(m):
                if not mask & (1 << j):
                    nxt = mask | (1 << j)
                    dp[nxt] = max(dp[nxt], dp[mask] + score[i][j])
        return dp[(1 << m) - 1]

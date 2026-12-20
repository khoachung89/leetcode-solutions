from typing import List


class Solution:
    def mostPoints(self, questions: List[List[int]]) -> int:
        n = len(questions)
        dp = [0] * (n + 1)  # dp[i] = best score using questions i..n-1
        for i in range(n - 1, -1, -1):
            points, power = questions[i]
            nxt = i + power + 1
            take = points + (dp[nxt] if nxt < n else 0)
            dp[i] = max(dp[i + 1], take)
        return dp[0]

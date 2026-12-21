from typing import List


class Solution:
    def minCost(self, source: str, target: str, rules: List[List[str]], costs: List[int]) -> int:
        n = len(source)
        INF = float("inf")
        # Each position is either left alone (it must already match) or covered by exactly one
        # application, which sees the original characters and writes its replacement.
        prepared = [(p, r, c + p.count("*")) for (p, r), c in zip(rules, costs)]
        dp = [INF] * (n + 1)  # dp[i] = cheapest way to finish the first i positions
        dp[0] = 0
        for i in range(n):
            if dp[i] == INF:
                continue
            if source[i] == target[i] and dp[i] < dp[i + 1]:
                dp[i + 1] = dp[i]
            for pattern, repl, cost in prepared:
                length = len(pattern)
                if i + length > n or dp[i] + cost >= dp[i + length]:
                    continue
                ok = True
                for j in range(length):
                    if repl[j] != target[i + j] or (pattern[j] != "*" and pattern[j] != source[i + j]):
                        ok = False
                        break
                if ok:
                    dp[i + length] = dp[i] + cost
        return -1 if dp[n] == INF else dp[n]

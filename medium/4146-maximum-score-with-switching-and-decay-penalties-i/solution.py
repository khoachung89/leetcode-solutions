from typing import List


class Solution:
    def maxScore(self, events: List[List[int]], transitionCost: List[List[int]], decay: List[int]) -> int:
        NEG = float("-inf")
        # dp[s][k] = best score so far, ending in state s with a run of length k (k >= 1)
        dp = [[NEG, events[0][s]] for s in range(3)]
        for i in range(1, len(events)):
            best = [max(row) for row in dp]
            new = []
            for cur in range(3):
                ev = events[i][cur]
                switch = max(best[prev] - transitionCost[prev][cur] for prev in range(3) if prev != cur)
                row = [NEG, switch + ev]
                d = decay[cur]
                old = dp[cur]
                # stay: a run of length k becomes k + 1 and pays decay * k
                row.extend(old[k] + ev - d * k for k in range(1, len(old)))
                new.append(row)
            dp = new
        return max(max(row) for row in dp)

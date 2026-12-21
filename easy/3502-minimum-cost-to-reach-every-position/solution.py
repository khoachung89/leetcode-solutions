from typing import List


class Solution:
    def minCosts(self, cost: List[int]) -> List[int]:
        # reaching position i means paying someone at or before i; the cheapest one wins
        answer = []
        best = cost[0]
        for c in cost:
            best = min(best, c)
            answer.append(best)
        return answer

from typing import List


class Solution:
    def largestNumber(self, cost: List[int], target: int) -> str:
        # best[t]: most digits whose costs add up to exactly t (-1 if impossible).
        best = [0] + [-1] * target
        for t in range(1, target + 1):
            for c in cost:
                if c <= t and best[t - c] >= 0:
                    best[t] = max(best[t], best[t - c] + 1)
        if best[target] < 0:
            return "0"
        # More digits always wins; then put the largest digit first whenever
        # the rest can still be filled with the right number of digits.
        out = []
        t = target
        while t > 0:
            for d in range(9, 0, -1):
                c = cost[d - 1]
                if c <= t and best[t - c] == best[t] - 1:
                    out.append(str(d))
                    t -= c
                    break
        return "".join(out)

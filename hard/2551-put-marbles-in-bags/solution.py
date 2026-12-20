from typing import List


class Solution:
    def putMarbles(self, weights: List[int], k: int) -> int:
        pairs = sorted(weights[i] + weights[i + 1] for i in range(len(weights) - 1))
        m = k - 1
        if m == 0:
            return 0
        return sum(pairs[-m:]) - sum(pairs[:m])

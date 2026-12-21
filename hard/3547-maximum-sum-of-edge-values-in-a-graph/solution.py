from typing import List


class Solution:
    def maxScore(self, n: int, edges: List[List[int]]) -> int:
        # The graph is connected with degrees <= 2: a path (n - 1 edges) or a cycle (n edges).
        # Best order: n in the middle, then n-1 and n-2 on its two sides, n-3 next to n-1, ...
        left, right = [], []
        for v in range(n - 1, 0, -1):
            (right if (n - 1 - v) % 2 == 0 else left).append(v)
        order = left[::-1] + [n] + right
        score = sum(order[i] * order[i + 1] for i in range(n - 1))
        if len(edges) == n:
            score += order[0] * order[-1]
        return score

from typing import List


class Solution:
    def minIncrements(self, n: int, cost: List[int]) -> int:
        c = [0] + cost[:]  # 1-indexed: children of node i are 2i and 2i + 1
        ops = 0
        for i in range(n // 2, 0, -1):
            left, right = c[2 * i], c[2 * i + 1]
            ops += abs(left - right)  # raise the cheaper subtree to match
            c[i] += max(left, right)  # c[i] now holds the path cost from i down to any leaf
        return ops

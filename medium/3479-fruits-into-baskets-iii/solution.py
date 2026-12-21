from typing import List


class Solution:
    def numOfUnplacedFruits(self, fruits: List[int], baskets: List[int]) -> int:
        n = len(baskets)
        size = 1
        while size < n:
            size *= 2
        tree = [0] * (2 * size)  # max segment tree; leaves hold capacities
        tree[size:size + n] = baskets
        for v in range(size - 1, 0, -1):
            tree[v] = max(tree[2 * v], tree[2 * v + 1])
        unplaced = 0
        for f in fruits:
            if tree[1] < f:
                unplaced += 1
                continue
            v = 1
            while v < size:  # descend to the leftmost leaf with capacity >= f
                v = 2 * v if tree[2 * v] >= f else 2 * v + 1
            tree[v] = 0  # basket used
            v //= 2
            while v:
                tree[v] = max(tree[2 * v], tree[2 * v + 1])
                v //= 2
        return unplaced

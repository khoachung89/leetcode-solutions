from collections import Counter, defaultdict
from typing import List


class Solution:
    def minimumHammingDistance(self, source: List[int], target: List[int], allowedSwaps: List[List[int]]) -> int:
        n = len(source)
        parent = list(range(n))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        for a, b in allowedSwaps:
            parent[find(a)] = find(b)

        # Inside one component any permutation is reachable, so only the multiset of values matters.
        pool = defaultdict(Counter)
        for i, v in enumerate(source):
            pool[find(i)][v] += 1

        mismatches = 0
        for i, v in enumerate(target):
            bag = pool[find(i)]
            if bag[v] > 0:
                bag[v] -= 1
            else:
                mismatches += 1
        return mismatches

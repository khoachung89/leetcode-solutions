from typing import List


class Solution:
    def numSimilarGroups(self, strs: List[str]) -> int:
        n = len(strs)
        parent = list(range(n))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        def similar(a: str, b: str) -> bool:
            # All words are anagrams, so equal or exactly two differing positions
            # means one swap turns a into b.
            diff = 0
            for x, y in zip(a, b):
                if x != y:
                    diff += 1
                    if diff > 2:
                        return False
            return diff == 0 or diff == 2

        groups = n
        for i in range(n):
            for j in range(i + 1, n):
                ri, rj = find(i), find(j)
                if ri != rj and similar(strs[i], strs[j]):
                    parent[ri] = rj
                    groups -= 1
        return groups

from collections import defaultdict
from typing import List


class Solution:
    def smallestStringWithSwaps(self, s: str, pairs: List[List[int]]) -> str:
        n = len(s)
        parent = list(range(n))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        for u, v in pairs:
            ru, rv = find(u), find(v)
            if ru != rv:
                parent[ru] = rv

        groups = defaultdict(list)  # root -> indices in increasing order
        for i in range(n):
            groups[find(i)].append(i)

        res = list(s)
        for idx in groups.values():
            letters = sorted(s[i] for i in idx)
            for i, ch in zip(idx, letters):
                res[i] = ch
        return "".join(res)

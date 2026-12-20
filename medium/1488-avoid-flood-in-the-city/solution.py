from typing import List


class Solution:
    def avoidFlood(self, rains: List[int]) -> List[int]:
        n = len(rains)
        # nxt[i]: union-find pointer to the first still unused dry day at index >= i
        # (n is a sentinel meaning "none"). Rain days are skipped from the start.
        nxt = [i if r == 0 else i + 1 for i, r in enumerate(rains)] + [n]

        def find(i: int) -> int:
            root = i
            while nxt[root] != root:
                root = nxt[root]
            while nxt[i] != root:  # path compression
                nxt[i], i = root, nxt[i]
            return root

        ans = [-1 if r > 0 else 1 for r in rains]  # unused dry days dry lake 1 (harmless)
        last = {}  # lake -> day it last filled
        for day, lake in enumerate(rains):
            if lake == 0:
                continue
            if lake in last:
                # Dry this lake on the earliest free dry day after it filled, before today.
                d = find(last[lake] + 1)
                if d >= day:
                    return []
                ans[d] = lake
                nxt[d] = d + 1  # used: point past it
            last[lake] = day
        return ans

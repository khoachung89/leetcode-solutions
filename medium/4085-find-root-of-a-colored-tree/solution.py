from typing import List


class Solution:
    def findColoredRoot(self, edges: List[List[int]], colors: str) -> int:
        n = len(colors)
        order = {"R": 0, "B": 1, "W": 2}  # the cycle R -> B -> W -> R
        indeg = [0] * n
        deg = [0] * n
        for u, v in edges:
            cu, cv = order[colors[u]], order[colors[v]]
            deg[u] += 1
            deg[v] += 1
            if cu == cv:
                return -1  # parent and child must differ
            # the edge points from parent to child: child colour is the next one
            if (cu + 1) % 3 == cv:
                indeg[v] += 1
            else:
                indeg[u] += 1
        roots = [i for i in range(n) if indeg[i] == 0]
        if len(roots) != 1 or any(d > 1 for d in indeg):
            return -1
        root = roots[0]
        # the root's children are all its neighbours; others lose one to the parent
        return root if deg[root] <= 2 else -1

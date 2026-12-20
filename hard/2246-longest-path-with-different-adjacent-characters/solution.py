from typing import List


class Solution:
    def longestPath(self, parent: List[int], s: str) -> int:
        n = len(parent)
        children = [[] for _ in range(n)]
        for v in range(1, n):
            children[parent[v]].append(v)

        # BFS order: every node comes after its parent, so the reverse visits children first
        order = [0]
        for u in order:
            order.extend(children[u])

        top1 = [0] * n  # longest valid downward chain hanging below u (in nodes)
        top2 = [0] * n  # second longest, from a different child
        best = 1
        for u in reversed(order):
            chain = 1 + top1[u]  # longest valid downward chain starting at u
            best = max(best, 1 + top1[u] + top2[u])
            p = parent[u]
            if p >= 0 and s[p] != s[u]:
                if chain > top1[p]:
                    top1[p], top2[p] = chain, top1[p]
                elif chain > top2[p]:
                    top2[p] = chain
        return best

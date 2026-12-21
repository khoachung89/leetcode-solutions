from typing import List


class Solution:
    def countVisitedNodes(self, edges: List[int]) -> List[int]:
        n = len(edges)
        indeg = [0] * n
        for v in edges:
            indeg[v] += 1
        # peel off the tree nodes (Kahn); what survives lies on cycles
        order = [u for u in range(n) if indeg[u] == 0]
        for u in order:
            v = edges[u]
            indeg[v] -= 1
            if indeg[v] == 0:
                order.append(v)
        ans = [0] * n
        # every cycle node sees exactly its cycle
        for u in range(n):
            if indeg[u] > 0 and ans[u] == 0:
                cycle = [u]
                v = edges[u]
                while v != u:
                    cycle.append(v)
                    v = edges[v]
                for c in cycle:
                    ans[c] = len(cycle)
        # a tree node sees itself plus everything its successor sees
        for u in reversed(order):
            ans[u] = ans[edges[u]] + 1
        return ans

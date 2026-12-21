from typing import List


class Solution:
    def maxScore(self, parent: List[int], op: List[int], score: List[int]) -> int:
        n = len(parent)
        children = [[] for _ in range(n)]
        for i in range(1, n):
            children[parent[i]].append(i)
        order = [0]
        for u in order:
            order.extend(children[u])
        best = [0] * n  # best[u]: max sum of u's subtree if u itself is kept
        for u in reversed(order):
            ch = children[u]
            if not ch:
                best[u] = score[u]
                continue
            total = 0
            low = None
            for v in ch:
                total += best[v]
                if low is None or best[v] < low:
                    low = best[v]
            if op[u] == 1:
                total -= low          # must zero one child: drop the worst
            elif low < 0:
                total -= low          # may zero one child: only if it helps
            best[u] = score[u] + total
        return best[0]

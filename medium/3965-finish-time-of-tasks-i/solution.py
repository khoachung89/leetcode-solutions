from typing import List


class Solution:
    def finishTime(self, n: int, edges: List[List[int]], baseTime: List[int]) -> int:
        children = [[] for _ in range(n)]
        for u, v in edges:
            children[u].append(v)
        order = [0]
        for u in order:               # BFS: parents before children
            order.extend(children[u])
        finish = [0] * n
        for u in reversed(order):     # children before parents
            if not children[u]:
                finish[u] = baseTime[u]
            else:
                lo = min(finish[c] for c in children[u])
                hi = max(finish[c] for c in children[u])
                finish[u] = hi + (hi - lo) + baseTime[u]
        return finish[0]

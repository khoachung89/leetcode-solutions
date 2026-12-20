from collections import deque
from typing import List


class Solution:
    def maximumInvitations(self, favorite: List[int]) -> int:
        n = len(favorite)
        indeg = [0] * n
        for f in favorite:
            indeg[f] += 1

        # Peel off the trees hanging on the cycles (Kahn's algorithm).
        # chain[v] = longest path of tree nodes that ends just before v.
        chain = [0] * n
        queue = deque(i for i in range(n) if indeg[i] == 0)
        while queue:
            u = queue.popleft()
            v = favorite[u]
            chain[v] = max(chain[v], chain[u] + 1)
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)

        # Whatever is left lies on cycles.
        biggest_cycle = 0
        pairs_total = 0  # all 2-cycles with their two longest tails can sit together
        for i in range(n):
            if indeg[i] == 0:
                continue
            length = 0
            j = i
            while indeg[j]:
                indeg[j] = 0  # mark visited
                length += 1
                j = favorite[j]
            if length == 2:
                pairs_total += 2 + chain[i] + chain[favorite[i]]
            else:
                biggest_cycle = max(biggest_cycle, length)
        return max(biggest_cycle, pairs_total)

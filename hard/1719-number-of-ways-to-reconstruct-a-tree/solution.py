from collections import defaultdict
from typing import List


class Solution:
    def checkWays(self, pairs: List[List[int]]) -> int:
        adj = defaultdict(set)  # node -> every node it is paired with (ancestor or descendant)
        for a, b in pairs:
            adj[a].add(b)
            adj[b].add(a)
        n = len(adj)
        # The root is related to every other node.
        root = next((v for v in adj if len(adj[v]) == n - 1), None)
        if root is None:
            return 0
        ways = 1
        for v, nbrs in adj.items():
            if v == root:
                continue
            deg = len(nbrs)
            # The parent is the closest ancestor: the related node with the smallest degree >= deg.
            parent, parent_deg = None, float("inf")
            for u in nbrs:
                if deg <= len(adj[u]) < parent_deg:
                    parent, parent_deg = u, len(adj[u])
            if parent is None:
                return 0
            # Everything related to v must also be related to its parent.
            for u in nbrs:
                if u != parent and u not in adj[parent]:
                    return 0
            if parent_deg == deg:
                ways = 2  # v and its parent could swap places
        return ways

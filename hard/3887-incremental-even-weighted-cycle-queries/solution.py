from typing import List


class Solution:
    def numberOfEdgesAdded(self, n: int, edges: List[List[int]]) -> int:
        parent = list(range(n))
        parity = [0] * n  # parity of the path weight from a node to its parent
        size = [1] * n

        def find(x):
            # returns (root, parity of x relative to the root), with path compression
            path = []
            while parent[x] != x:
                path.append(x)
                x = parent[x]
            root, acc = x, 0
            for node in reversed(path):  # nodes closest to the root first
                acc ^= parity[node]
                parity[node] = acc
                parent[node] = root
            return root

        added = 0
        for u, v, w in edges:
            ru, rv = find(u), find(v)
            pu, pv = parity[u] if u != ru else 0, parity[v] if v != rv else 0
            if ru == rv:
                if pu ^ pv == w:  # the new cycle has even weight
                    added += 1
                continue
            if size[ru] < size[rv]:
                ru, rv, pu, pv = rv, ru, pv, pu
            parent[rv] = ru
            parity[rv] = pu ^ pv ^ w
            size[ru] += size[rv]
            added += 1
        return added

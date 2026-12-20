from typing import List, Optional


class Solution:
    def sortItems(self, n: int, m: int, group: List[int], beforeItems: List[List[int]]) -> List[int]:
        # Give every ungrouped item a group of its own, so each item belongs to exactly one group.
        group = group[:]
        for i in range(n):
            if group[i] == -1:
                group[i] = m
                m += 1

        item_adj = [[] for _ in range(n)]
        item_in = [0] * n
        group_adj = [[] for _ in range(m)]
        group_in = [0] * m
        for i in range(n):
            for j in beforeItems[i]:  # j must come before i
                item_adj[j].append(i)
                item_in[i] += 1
                if group[j] != group[i]:  # the same rule between their groups
                    group_adj[group[j]].append(group[i])
                    group_in[group[i]] += 1

        item_order = self._topo(item_adj, item_in)
        group_order = self._topo(group_adj, group_in)
        if item_order is None or group_order is None:
            return []

        # Items keep their topological order inside each group's bucket.
        buckets = [[] for _ in range(m)]
        for i in item_order:
            buckets[group[i]].append(i)
        return [i for g in group_order for i in buckets[g]]

    @staticmethod
    def _topo(adj: List[List[int]], indeg: List[int]) -> Optional[List[int]]:
        """Kahn's algorithm; None when the graph has a cycle."""
        indeg = indeg[:]
        order = [v for v in range(len(adj)) if indeg[v] == 0]
        for v in order:  # order grows while we walk it, like a queue
            for w in adj[v]:
                indeg[w] -= 1
                if indeg[w] == 0:
                    order.append(w)
        return order if len(order) == len(adj) else None

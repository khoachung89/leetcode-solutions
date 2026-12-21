from typing import List


class Solution:
    def longestSpecialPath(self, edges: List[List[int]], nums: List[int]) -> List[int]:
        n = len(nums)
        adj = [[] for _ in range(n)]
        for u, v, w in edges:
            adj[u].append((v, w))
            adj[v].append((u, w))
        dist = []      # dist[d]: distance from the root to the path node at depth d
        last = {}      # value -> deepest depth where it occurs on the current path
        best_len, best_nodes = 0, 1
        # frame: (node, parent, distance, m1, m2, saved last value); m1 >= m2 are the
        # two largest "previous occurrence" depths on the path (-1 when none)
        stack = [(0, -1, 0, -1, -1, None, False)]
        while stack:
            node, parent, dd, m1, m2, saved, leaving = stack.pop()
            x = nums[node]
            if leaving:
                dist.pop()
                if saved is None:
                    del last[x]
                else:
                    last[x] = saved
                continue
            d = len(dist)
            dist.append(dd)
            prev = last.get(x, -1)
            if prev > m1:
                m1, m2 = prev, m1
            elif prev > m2:
                m2 = prev
            start = m2 + 1  # at most one repeated pair may stay inside the window
            length, nodes = dd - dist[start], d - start + 1
            if length > best_len or (length == best_len and nodes < best_nodes):
                best_len, best_nodes = length, nodes
            stack.append((node, parent, dd, m1, m2, last.get(x), True))
            last[x] = d
            for nxt, w in adj[node]:
                if nxt != parent:
                    stack.append((nxt, node, dd + w, m1, m2, None, False))
        return [best_len, best_nodes]

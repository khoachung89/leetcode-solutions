from typing import List


class Solution:
    def numberOfGoodPaths(self, vals: List[int], edges: List[List[int]]) -> int:
        n = len(vals)
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
        parent = list(range(n))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        order = sorted(range(n), key=lambda v: vals[v])
        answer = n  # every single node is a good path by itself
        i = 0
        while i < n:
            j = i
            while j < n and vals[order[j]] == vals[order[i]]:
                j += 1
            group = order[i:j]
            # Activate this value: join each node with neighbours whose value is not larger.
            for u in group:
                for w in adj[u]:
                    if vals[w] <= vals[u]:
                        ru, rw = find(u), find(w)
                        if ru != rw:
                            parent[ru] = rw
            # Nodes of this value in one component are pairwise connected through smaller-or-equal values.
            count = {}
            for u in group:
                r = find(u)
                count[r] = count.get(r, 0) + 1
            for c in count.values():
                answer += c * (c - 1) // 2
            i = j
        return answer

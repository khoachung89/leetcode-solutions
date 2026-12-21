from typing import List


class Solution:
    def interactionCosts(self, n: int, edges: List[List[int]], group: List[int]) -> int:
        # compress the group labels to 0..g-1
        ids = {}
        label = [ids.setdefault(x, len(ids)) for x in group]
        g = len(ids)
        total = [0] * g
        for x in label:
            total[x] += 1
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
        # iterative DFS order from node 0, then process children before parents
        parent = [-1] * n
        order = []
        seen = [False] * n
        stack = [0]
        seen[0] = True
        while stack:
            u = stack.pop()
            order.append(u)
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    stack.append(v)
        cnt = [None] * n  # cnt[u][x]: members of group x inside the subtree of u
        answer = 0
        for u in reversed(order):
            c = [0] * g
            c[label[u]] = 1
            for v in adj[u]:
                if v != parent[u]:
                    cv = cnt[v]
                    # the edge u-v lies on the path of every same-group pair split by it
                    for x in range(g):
                        if cv[x]:
                            answer += cv[x] * (total[x] - cv[x])
                            c[x] += cv[x]
                    cnt[v] = None
            cnt[u] = c
        return answer

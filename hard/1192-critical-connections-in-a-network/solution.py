from typing import List


class Solution:
    def criticalConnections(self, n: int, connections: List[List[int]]) -> List[List[int]]:
        adj = [[] for _ in range(n)]  # (neighbour, edge id)
        for e, (a, b) in enumerate(connections):
            adj[a].append((b, e))
            adj[b].append((a, e))
        disc = [-1] * n  # discovery time
        low = [0] * n  # earliest time reachable using one back edge
        bridges = []
        timer = 0
        for root in range(n):
            if disc[root] != -1:
                continue
            disc[root] = low[root] = timer
            timer += 1
            # iterative DFS frame: (node, edge id used to enter it, next adjacency index)
            stack = [[root, -1, 0]]
            while stack:
                frame = stack[-1]
                u, parent_edge, i = frame
                if i < len(adj[u]):
                    frame[2] += 1
                    v, e = adj[u][i]
                    if e == parent_edge:
                        continue
                    if disc[v] == -1:
                        disc[v] = low[v] = timer
                        timer += 1
                        stack.append([v, e, 0])
                    else:
                        low[u] = min(low[u], disc[v])  # back edge
                else:
                    stack.pop()
                    if stack:
                        p = stack[-1][0]
                        low[p] = min(low[p], low[u])
                        if low[u] > disc[p]:  # u's subtree cannot climb above p
                            bridges.append([p, u])
        return bridges

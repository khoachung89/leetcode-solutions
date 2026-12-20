from typing import List


class Solution:
    def rootCount(self, edges: List[List[int]], guesses: List[List[int]], k: int) -> int:
        n = len(edges) + 1
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
        guessed = {(u, v) for u, v in guesses}  # (parent, child) pairs Bob claims

        # Pass 1: root the tree at 0, get a parent array and a top-down order,
        # and count the guesses that are correct for root 0.
        parent = [-1] * n
        order = [0]
        seen = [False] * n
        seen[0] = True
        for u in order:  # the list grows while we iterate: a BFS
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    order.append(v)
        correct = [0] * n
        correct[0] = sum(1 for v in order[1:] if (parent[v], v) in guessed)

        # Pass 2 (rerooting): moving the root across edge u-v flips only that edge.
        answer = 0
        for v in order:
            if v != 0:
                u = parent[v]
                correct[v] = correct[u] - ((u, v) in guessed) + ((v, u) in guessed)
            if correct[v] >= k:
                answer += 1
        return answer

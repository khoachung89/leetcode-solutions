from typing import List


class Solution:
    def countPairsOfConnectableServers(self, edges: List[List[int]], signalSpeed: int) -> List[int]:
        n = len(edges) + 1
        adj = [[] for _ in range(n)]
        for a, b, w in edges:
            adj[a].append((b, w))
            adj[b].append((a, w))

        def count(start: int, parent: int, dist: int) -> int:
            # nodes of the branch rooted at start whose distance is divisible
            cnt = 0
            stack = [(start, parent, dist)]
            while stack:
                u, p, d = stack.pop()
                if d % signalSpeed == 0:
                    cnt += 1
                for v, w in adj[u]:
                    if v != p:
                        stack.append((v, u, d + w))
            return cnt

        ans = [0] * n
        for c in range(n):
            seen = 0  # good nodes in branches already processed
            for v, w in adj[c]:
                k = count(v, c, w)
                ans[c] += seen * k  # pair each with the earlier branches
                seen += k
        return ans

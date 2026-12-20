from typing import List


class Solution:
    def countSubTrees(self, n: int, edges: List[List[int]], labels: str) -> List[int]:
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
        lab = [ord(c) - 97 for c in labels]
        cnt = [0] * 26          # how many nodes of each label we have finished so far
        before = [0] * n        # cnt[label] when we entered the node
        ans = [0] * n
        visited = [False] * n
        stack = [0]             # v >= 0: enter v; ~v: leave v
        while stack:
            v = stack.pop()
            if v >= 0:
                visited[v] = True
                before[v] = cnt[lab[v]]
                stack.append(~v)
                for u in adj[v]:
                    if not visited[u]:
                        stack.append(u)
            else:
                v = ~v
                cnt[lab[v]] += 1
                ans[v] = cnt[lab[v]] - before[v]
        return ans

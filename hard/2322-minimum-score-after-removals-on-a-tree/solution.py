from typing import List


class Solution:
    def minimumScore(self, nums: List[int], edges: List[List[int]]) -> int:
        n = len(nums)
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)

        # iterative DFS from node 0: entry/exit times and subtree XOR
        tin = [0] * n
        tout = [0] * n
        sub = nums[:]
        parent = [-1] * n
        timer = 0
        stack = [(0, False)]
        seen = [False] * n
        while stack:
            v, done = stack.pop()
            if done:
                tout[v] = timer
                timer += 1
                if parent[v] >= 0:
                    sub[parent[v]] ^= sub[v]
                continue
            seen[v] = True
            tin[v] = timer
            timer += 1
            stack.append((v, True))
            for u in adj[v]:
                if not seen[u]:
                    parent[u] = v
                    stack.append((u, False))

        total = sub[0]

        def is_ancestor(a: int, b: int) -> bool:
            return tin[a] < tin[b] and tout[b] < tout[a]

        best = float("inf")
        # removing the edge above node i cuts off subtree i; try every pair of such cuts
        for i in range(1, n):
            for j in range(i + 1, n):
                if is_ancestor(i, j):
                    x, y, z = sub[j], sub[i] ^ sub[j], total ^ sub[i]
                elif is_ancestor(j, i):
                    x, y, z = sub[i], sub[j] ^ sub[i], total ^ sub[j]
                else:
                    x, y, z = sub[i], sub[j], total ^ sub[i] ^ sub[j]
                score = max(x, y, z) - min(x, y, z)
                if score < best:
                    best = score
        return best

from math import gcd
from typing import List


class Solution:
    def getCoprimes(self, nums: List[int], edges: List[List[int]]) -> List[int]:
        n = len(nums)
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
        coprime = [[w for w in range(1, 51) if gcd(v, w) == 1] for v in range(51)]
        stacks = [[] for _ in range(51)]  # value -> stack of (node, depth) on the current path
        ans = [-1] * n
        depth = [0] * n
        # iterative DFS: (node, parent, entering?)
        todo = [(0, -1, True)]
        while todo:
            u, parent, entering = todo.pop()
            if not entering:
                stacks[nums[u]].pop()
                continue
            best_depth = -1
            for w in coprime[nums[u]]:
                if stacks[w] and stacks[w][-1][1] > best_depth:
                    best_depth = stacks[w][-1][1]
                    ans[u] = stacks[w][-1][0]
            stacks[nums[u]].append((u, depth[u]))
            todo.append((u, parent, False))
            for v in adj[u]:
                if v != parent:
                    depth[v] = depth[u] + 1
                    todo.append((v, u, True))
        return ans

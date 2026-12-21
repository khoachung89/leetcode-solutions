from typing import List


class Solution:
    def maxTargetNodes(self, edges1: List[List[int]], edges2: List[List[int]]) -> List[int]:
        def colors(edges):
            n = len(edges) + 1
            adj = [[] for _ in range(n)]
            for a, b in edges:
                adj[a].append(b)
                adj[b].append(a)
            color = [-1] * n
            color[0] = 0
            stack = [0]
            while stack:
                u = stack.pop()
                for v in adj[u]:
                    if color[v] < 0:
                        color[v] = color[u] ^ 1
                        stack.append(v)
            return color

        c1 = colors(edges1)
        c2 = colors(edges2)
        ones1 = sum(c1)
        size1 = [len(c1) - ones1, ones1]
        ones2 = sum(c2)
        best2 = max(ones2, len(c2) - ones2)
        return [size1[c] + best2 for c in c1]

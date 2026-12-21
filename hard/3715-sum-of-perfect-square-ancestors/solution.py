from typing import List


class Solution:
    def sumOfAncestors(self, n: int, edges: List[List[int]], nums: List[int]) -> int:
        # smallest prime factor sieve, then the square-free kernel of each value:
        # a * b is a perfect square exactly when a and b have the same kernel
        m = max(nums)
        spf = list(range(m + 1))
        i = 2
        while i * i <= m:
            if spf[i] == i:
                for j in range(i * i, m + 1, i):
                    if spf[j] == j:
                        spf[j] = i
            i += 1

        def kernel(x: int) -> int:
            k = 1
            while x > 1:
                p, e = spf[x], 0
                while x % p == 0:
                    x //= p
                    e ^= 1
                if e:
                    k *= p
            return k

        key = [kernel(v) for v in nums]
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)

        count = {}  # kernel -> number of nodes with it on the current root path
        total = 0
        # iterative DFS: (node, parent, entering?)
        stack = [(0, -1, True)]
        while stack:
            u, parent, entering = stack.pop()
            k = key[u]
            if not entering:
                count[k] -= 1
                continue
            total += count.get(k, 0)  # ancestors with the same kernel
            count[k] = count.get(k, 0) + 1
            stack.append((u, parent, False))
            for v in adj[u]:
                if v != parent:
                    stack.append((v, u, True))
        return total

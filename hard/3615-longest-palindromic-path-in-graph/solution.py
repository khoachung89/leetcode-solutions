from typing import List


class Solution:
    def maxLen(self, n: int, edges: List[List[int]], label: str) -> int:
        adj = [[] for _ in range(n)]
        # nbr[v][c] = bitmask of neighbours of v whose label is letter c
        nbr = [[0] * 26 for _ in range(n)]
        lab = [ord(ch) - 97 for ch in label]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
            nbr[u][lab[v]] |= 1 << v
            nbr[v][lab[u]] |= 1 << u

        # State: (visited mask, end u, end v) with u <= v. The path read from u to v
        # is a palindrome; extend both ends at once with two equal labels.
        seen = bytearray((1 << n) * n * n)
        stack = []
        best = 1

        def add(mask: int, u: int, v: int) -> None:
            if u > v:
                u, v = v, u
            key = (mask * n + u) * n + v
            if not seen[key]:
                seen[key] = 1
                stack.append((mask, u, v))

        for u in range(n):
            add(1 << u, u, u)  # odd length: a single centre node
        for u, v in edges:
            if lab[u] == lab[v]:
                best = 2
                add((1 << u) | (1 << v), u, v)  # even length: a centre edge

        while stack and best < n:
            mask, u, v = stack.pop()
            length = bin(mask).count("1")
            if length > best:
                best = length
            for a in adj[u]:
                if mask >> a & 1:
                    continue
                cand = nbr[v][lab[a]] & ~mask & ~(1 << a)
                while cand:
                    low = cand & -cand
                    cand ^= low
                    add(mask | (1 << a) | low, a, low.bit_length() - 1)
        return best

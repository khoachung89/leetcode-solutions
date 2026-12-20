from typing import List


class Solution:
    def removeStones(self, stones: List[List[int]]) -> int:
        # Union-find over "line" nodes: row r is r, column c is ~c (a negative key),
        # so rows and columns never collide. Each stone joins its row and column.
        parent = {}

        def find(x: int) -> int:
            parent.setdefault(x, x)
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        components = 0
        for r, c in stones:
            for key in (r, ~c):
                if key not in parent:
                    parent[key] = key
                    components += 1
            a, b = find(r), find(~c)
            if a != b:
                parent[a] = b
                components -= 1
        # Each connected group of k stones can be reduced to a single stone.
        return len(stones) - components

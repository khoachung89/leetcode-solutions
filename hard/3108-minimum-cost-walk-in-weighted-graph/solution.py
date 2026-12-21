from typing import List


class Solution:
    def minimumCost(self, n: int, edges: List[List[int]], query: List[List[int]]) -> List[int]:
        parent = list(range(n))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        for u, v, _ in edges:
            parent[find(u)] = find(v)

        # AND of every edge weight in each component (-1 = all bits set)
        comp_and = [-1] * n
        for u, _, w in edges:
            r = find(u)
            comp_and[r] &= w

        ans = []
        for s, t in query:
            if s == t:
                ans.append(0)
            else:
                rs, rt = find(s), find(t)
                ans.append(comp_and[rs] if rs == rt else -1)
        return ans

from typing import List


class Solution:
    def distanceLimitedPathsExist(self, n: int, edgeList: List[List[int]], queries: List[List[int]]) -> List[bool]:
        parent = list(range(n))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        edges = sorted(edgeList, key=lambda e: e[2])
        order = sorted(range(len(queries)), key=lambda q: queries[q][2])
        answer = [False] * len(queries)
        e = 0
        for qi in order:
            p, q, limit = queries[qi]
            # Add every edge strictly shorter than this query's limit.
            while e < len(edges) and edges[e][2] < limit:
                u, v, _ = edges[e]
                ru, rv = find(u), find(v)
                if ru != rv:
                    parent[ru] = rv
                e += 1
            answer[qi] = find(p) == find(q)
        return answer

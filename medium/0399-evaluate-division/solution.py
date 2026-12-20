from typing import List


class Solution:
    def calcEquation(self, equations: List[List[str]], values: List[float],
                     queries: List[List[str]]) -> List[float]:
        parent = {}
        weight = {}  # weight[x] = x / parent[x]

        def find(x: str) -> str:
            # Returns the root of x and makes weight[x] = x / root.
            if parent[x] != x:
                p = parent[x]
                root = find(p)
                weight[x] *= weight[p]
                parent[x] = root
            return parent[x]

        for (a, b), v in zip(equations, values):
            for x in (a, b):
                if x not in parent:
                    parent[x] = x
                    weight[x] = 1.0
            ra, rb = find(a), find(b)
            if ra != rb:
                # a = v * b, a = weight[a] * ra, b = weight[b] * rb
                parent[ra] = rb
                weight[ra] = v * weight[b] / weight[a]

        answer = []
        for c, d in queries:
            if c not in parent or d not in parent or find(c) != find(d):
                answer.append(-1.0)
            else:
                answer.append(weight[c] / weight[d])
        return answer

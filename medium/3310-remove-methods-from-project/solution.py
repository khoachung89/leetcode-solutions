from typing import List


class Solution:
    def remainingMethods(self, n: int, k: int, invocations: List[List[int]]) -> List[int]:
        graph = [[] for _ in range(n)]
        for a, b in invocations:
            graph[a].append(b)
        # 1. Mark every method reachable from k: the suspicious group.
        suspicious = [False] * n
        suspicious[k] = True
        stack = [k]
        while stack:
            u = stack.pop()
            for v in graph[u]:
                if not suspicious[v]:
                    suspicious[v] = True
                    stack.append(v)
        # 2. If a method outside the group calls into it, nothing can be removed.
        for a, b in invocations:
            if not suspicious[a] and suspicious[b]:
                return list(range(n))
        return [i for i in range(n) if not suspicious[i]]

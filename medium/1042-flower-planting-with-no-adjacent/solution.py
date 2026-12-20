from typing import List


class Solution:
    def gardenNoAdj(self, n: int, paths: List[List[int]]) -> List[int]:
        graph = [[] for _ in range(n)]
        for x, y in paths:
            graph[x - 1].append(y - 1)
            graph[y - 1].append(x - 1)
        answer = [0] * n  # 0 = not planted yet
        for g in range(n):
            # at most 3 neighbours, so at least one of the 4 types is always free
            used = {answer[v] for v in graph[g]}
            answer[g] = next(t for t in range(1, 5) if t not in used)
        return answer

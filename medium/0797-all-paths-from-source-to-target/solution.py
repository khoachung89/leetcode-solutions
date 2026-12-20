from typing import List


class Solution:
    def allPathsSourceTarget(self, graph: List[List[int]]) -> List[List[int]]:
        target = len(graph) - 1
        paths, path = [], [0]

        def dfs(u: int) -> None:
            if u == target:
                paths.append(path[:])  # copy: path keeps changing
                return
            for v in graph[u]:
                path.append(v)
                dfs(v)
                path.pop()  # backtrack

        dfs(0)
        return paths

from collections import deque
from typing import List

DRAW, MOUSE, CAT = 0, 1, 2


class Solution:
    def catMouseGame(self, graph: List[List[int]]) -> int:
        n = len(graph)
        # state (m, c, t): mouse at m, cat at c, t = 0 if the mouse moves next, 1 if the cat does
        color = [[[DRAW] * 2 for _ in range(n)] for _ in range(n)]
        degree = [[[0] * 2 for _ in range(n)] for _ in range(n)]  # moves not yet known to lose
        for m in range(n):
            for c in range(n):
                degree[m][c][0] = len(graph[m])
                degree[m][c][1] = len(graph[c]) - (0 in graph[c])  # the cat may not enter the hole
        queue = deque()
        for c in range(1, n):
            for t in range(2):
                color[0][c][t] = MOUSE  # mouse reached the hole
                queue.append((0, c, t))
                color[c][c][t] = CAT  # cat caught the mouse
                queue.append((c, c, t))
        while queue:
            m, c, t = queue.popleft()
            result = color[m][c][t]
            # states one move earlier: the other player moved into (m, c, t)
            if t == 0:
                parents = [(m, pc, 1) for pc in graph[c] if pc != 0]
            else:
                parents = [(pm, c, 0) for pm in graph[m]]
            for pm, pc, pt in parents:
                if color[pm][pc][pt] != DRAW:
                    continue
                if (pt == 0 and result == MOUSE) or (pt == 1 and result == CAT):
                    color[pm][pc][pt] = result  # the mover can pick this winning move
                    queue.append((pm, pc, pt))
                else:
                    degree[pm][pc][pt] -= 1
                    if degree[pm][pc][pt] == 0:  # every move loses
                        color[pm][pc][pt] = result
                        queue.append((pm, pc, pt))
        return color[1][2][0]

from collections import deque
from typing import List


class Solution:
    def slidingPuzzle(self, board: List[List[int]]) -> int:
        # The 2x3 board flattened to a 6-char string; index -> indices the blank can swap with.
        moves = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]]
        start = "".join(str(v) for row in board for v in row)
        target = "123450"
        dist = {start: 0}
        queue = deque([start])
        while queue:
            state = queue.popleft()
            if state == target:
                return dist[state]
            z = state.index("0")
            for nb in moves[z]:
                chars = list(state)
                chars[z], chars[nb] = chars[nb], chars[z]
                nxt = "".join(chars)
                if nxt not in dist:
                    dist[nxt] = dist[state] + 1
                    queue.append(nxt)
        return -1

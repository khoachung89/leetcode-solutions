from collections import deque
from typing import List

SIZE = 10**6


class Solution:
    def isEscapePossible(self, blocked: List[List[int]], source: List[int], target: List[int]) -> bool:
        walls = {r * SIZE + c for r, c in blocked}
        # b blocked cells can wall off at most b * (b - 1) / 2 cells (a diagonal across a corner).
        limit = len(blocked) * (len(blocked) - 1) // 2

        def escapes(start: List[int], goal: List[int]) -> bool:
            # True if `start` reaches `goal` or more than `limit` cells, so no wall can hold it.
            goal_key = goal[0] * SIZE + goal[1]
            seen = {start[0] * SIZE + start[1]}
            queue = deque([(start[0], start[1])])
            while queue:
                r, c = queue.popleft()
                for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if not (0 <= nr < SIZE and 0 <= nc < SIZE):
                        continue
                    key = nr * SIZE + nc
                    if key in walls or key in seen:
                        continue
                    if key == goal_key:
                        return True
                    seen.add(key)
                    if len(seen) > limit:
                        return True
                    queue.append((nr, nc))
            return False

        # Both ends must be free: either could be the one that is trapped.
        return escapes(source, target) and escapes(target, source)

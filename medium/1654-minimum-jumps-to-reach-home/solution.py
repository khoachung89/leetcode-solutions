from collections import deque
from typing import List


class Solution:
    def minimumJumps(self, forbidden: List[int], a: int, b: int, x: int) -> int:
        bad = set(forbidden)
        # no shortest path needs to go past this point
        limit = max([x] + forbidden) + a + b
        # seen[p][back]: reached p, with back = 1 if the last jump went backward
        seen = [[False, False] for _ in range(limit + 1)]
        seen[0][0] = True
        q = deque([(0, 0)])
        steps = 0
        while q:
            for _ in range(len(q)):
                p, back = q.popleft()
                if p == x:
                    return steps
                nf = p + a
                if nf <= limit and nf not in bad and not seen[nf][0]:
                    seen[nf][0] = True
                    q.append((nf, 0))
                nb = p - b
                if back == 0 and nb >= 0 and nb not in bad and not seen[nb][1]:
                    seen[nb][1] = True
                    q.append((nb, 1))
            steps += 1
        return -1

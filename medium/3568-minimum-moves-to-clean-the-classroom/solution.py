from collections import deque
from typing import List


class Solution:
    def minMoves(self, classroom: List[str], energy: int) -> int:
        m, n = len(classroom), len(classroom[0])
        litter = {}  # (r, c) -> bit index
        sr = sc = 0
        for r in range(m):
            for c in range(n):
                ch = classroom[r][c]
                if ch == "L":
                    litter[(r, c)] = len(litter)
                elif ch == "S":
                    sr, sc = r, c
        full = (1 << len(litter)) - 1
        if full == 0:
            return 0
        size = 1 << len(litter)
        # best[(r * n + c) * size + mask] = most energy seen in that state so far
        best = [-1] * (m * n * size)
        best[(sr * n + sc) * size] = energy
        queue = deque([(sr, sc, 0, energy)])
        steps = 0
        while queue:
            steps += 1
            for _ in range(len(queue)):
                r, c, mask, e = queue.popleft()
                if e == 0:
                    continue  # out of energy away from a reset cell
                for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if not (0 <= nr < m and 0 <= nc < n):
                        continue
                    ch = classroom[nr][nc]
                    if ch == "X":
                        continue
                    ne = energy if ch == "R" else e - 1
                    nmask = mask
                    if ch == "L":
                        nmask |= 1 << litter[(nr, nc)]
                        if nmask == full:
                            return steps
                    key = (nr * n + nc) * size + nmask
                    if ne > best[key]:
                        best[key] = ne
                        queue.append((nr, nc, nmask, ne))
        return -1

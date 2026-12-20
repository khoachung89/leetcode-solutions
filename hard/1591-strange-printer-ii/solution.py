from typing import List


class Solution:
    def isPrintable(self, targetGrid: List[List[int]]) -> bool:
        m, n = len(targetGrid), len(targetGrid[0])
        # bounding rectangle of each colour: top, left, bottom, right
        box = {}
        for r in range(m):
            for c in range(n):
                col = targetGrid[r][c]
                if col not in box:
                    box[col] = [r, c, r, c]
                else:
                    b = box[col]
                    b[0] = min(b[0], r)
                    b[1] = min(b[1], c)
                    b[2] = max(b[2], r)
                    b[3] = max(b[3], c)
        # edge a -> b: a must be printed before b (b covers part of a's rectangle)
        after = {col: set() for col in box}
        indeg = {col: 0 for col in box}
        for a, (t, l, btm, rt) in box.items():
            for r in range(t, btm + 1):
                for c in range(l, rt + 1):
                    b = targetGrid[r][c]
                    if b != a and b not in after[a]:
                        after[a].add(b)
                        indeg[b] += 1
        # Kahn's algorithm: printable iff the dependency graph has no cycle
        queue = [col for col in box if indeg[col] == 0]
        done = 0
        while queue:
            a = queue.pop()
            done += 1
            for b in after[a]:
                indeg[b] -= 1
                if indeg[b] == 0:
                    queue.append(b)
        return done == len(box)

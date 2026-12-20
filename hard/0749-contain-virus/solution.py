from typing import List


class Solution:
    def containVirus(self, isInfected: List[List[int]]) -> int:
        g = isInfected
        m, n = len(g), len(g[0])
        dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))
        walls = 0
        while True:
            seen = [[False] * n for _ in range(m)]
            regions, threats, needs = [], [], []
            for r in range(m):
                for c in range(n):
                    if g[r][c] != 1 or seen[r][c]:
                        continue
                    cells, threat, need = [], set(), 0
                    seen[r][c] = True
                    stack = [(r, c)]
                    while stack:
                        x, y = stack.pop()
                        cells.append((x, y))
                        for dx, dy in dirs:
                            a, b = x + dx, y + dy
                            if 0 <= a < m and 0 <= b < n:
                                if g[a][b] == 1 and not seen[a][b]:
                                    seen[a][b] = True
                                    stack.append((a, b))
                                elif g[a][b] == 0:
                                    threat.add((a, b))
                                    need += 1  # one wall per infected-healthy edge
                    regions.append(cells)
                    threats.append(threat)
                    needs.append(need)
            if not regions:
                break
            worst = max(range(len(regions)), key=lambda i: len(threats[i]))
            if not threats[worst]:
                break
            walls += needs[worst]
            for x, y in regions[worst]:
                g[x][y] = 2  # quarantined for good
            for i, threat in enumerate(threats):
                if i != worst:
                    for x, y in threat:
                        g[x][y] = 1
        return walls

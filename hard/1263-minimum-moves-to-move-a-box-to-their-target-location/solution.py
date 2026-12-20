from typing import List


class Solution:
    def minPushBox(self, grid: List[List[str]]) -> int:
        m, n = len(grid), len(grid[0])
        cells = m * n
        for r in range(m):
            for c in range(n):
                if grid[r][c] == "S":
                    player = r * n + c
                elif grid[r][c] == "B":
                    box = r * n + c
                elif grid[r][c] == "T":
                    target = r * n + c

        def free(r: int, c: int) -> bool:
            return 0 <= r < m and 0 <= c < n and grid[r][c] != "#"

        # A state is (box cell, player cell), encoded as box * cells + player.
        # Walking costs 0 pushes and pushing costs 1, so we run a BFS layer by layer:
        # `layer` holds the states reachable with `pushes` pushes and grows while the
        # player walks; pushes go into the next layer.
        seen = bytearray(cells * cells)
        layer = [box * cells + player]
        pushes = 0
        while layer:
            next_layer = []
            i = 0
            while i < len(layer):
                state = layer[i]
                i += 1
                if seen[state]:
                    continue
                seen[state] = 1
                b, p = divmod(state, cells)
                if b == target:
                    return pushes
                pr, pc = divmod(p, n)
                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    r, c = pr + dr, pc + dc
                    if not free(r, c):
                        continue
                    q = r * n + c
                    if q == b:
                        # The player walks into the box: push it one cell further.
                        if free(r + dr, c + dc):
                            nb = (r + dr) * n + (c + dc)
                            if not seen[nb * cells + q]:
                                next_layer.append(nb * cells + q)
                    elif not seen[b * cells + q]:
                        layer.append(b * cells + q)
            layer = next_layer
            pushes += 1
        return -1

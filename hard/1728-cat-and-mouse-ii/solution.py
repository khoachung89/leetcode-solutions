from collections import deque
from typing import List


class Solution:
    def canMouseWin(self, grid: List[str], catJump: int, mouseJump: int) -> bool:
        rows, cols = len(grid), len(grid[0])
        total = rows * cols
        DIRS = ((1, 0), (-1, 0), (0, 1), (0, -1))
        mouse = cat = food = 0
        for r in range(rows):
            for c in range(cols):
                ch = grid[r][c]
                if ch == "M":
                    mouse = r * cols + c
                elif ch == "C":
                    cat = r * cols + c
                elif ch == "F":
                    food = r * cols + c

        def moves(pos: int, jump: int) -> List[int]:
            r, c = divmod(pos, cols)
            out = [pos]  # staying put is allowed
            for dr, dc in DIRS:
                for step in range(1, jump + 1):
                    nr, nc = r + dr * step, c + dc * step
                    if not (0 <= nr < rows and 0 <= nc < cols) or grid[nr][nc] == "#":
                        break
                    out.append(nr * cols + nc)
            return out

        open_cells = [p for p in range(total) if grid[p // cols][p % cols] != "#"]
        mouse_moves = {p: moves(p, mouseJump) for p in open_cells}
        cat_moves = {p: moves(p, catJump) for p in open_cells}

        UNKNOWN, MOUSE_WIN, CAT_WIN = 0, 1, 2
        # result[m][c][t], t = 0 mouse to move, t = 1 cat to move
        result = [[[UNKNOWN, UNKNOWN] for _ in range(total)] for _ in range(total)]
        degree = [[[0, 0] for _ in range(total)] for _ in range(total)]
        for m in open_cells:
            for c in open_cells:
                degree[m][c][0] = len(mouse_moves[m])
                degree[m][c][1] = len(cat_moves[c])

        queue = deque()
        for m in open_cells:
            for c in open_cells:
                if m == c or c == food:
                    winner = CAT_WIN
                elif m == food:
                    winner = MOUSE_WIN
                else:
                    continue
                for t in (0, 1):
                    result[m][c][t] = winner
                    queue.append((m, c, t))

        while queue:
            m, c, t = queue.popleft()
            win = result[m][c][t]
            if t == 0:
                # previous move was the cat's, from some cell pc that can reach c
                for pc in cat_moves[c]:
                    if result[m][pc][1] != UNKNOWN:
                        continue
                    if win == CAT_WIN:
                        result[m][pc][1] = CAT_WIN
                        queue.append((m, pc, 1))
                    else:
                        degree[m][pc][1] -= 1
                        if degree[m][pc][1] == 0:
                            result[m][pc][1] = MOUSE_WIN
                            queue.append((m, pc, 1))
            else:
                for pm in mouse_moves[m]:
                    if result[pm][c][0] != UNKNOWN:
                        continue
                    if win == MOUSE_WIN:
                        result[pm][c][0] = MOUSE_WIN
                        queue.append((pm, c, 0))
                    else:
                        degree[pm][c][0] -= 1
                        if degree[pm][c][0] == 0:
                            result[pm][c][0] = CAT_WIN
                            queue.append((pm, c, 0))

        return result[mouse][cat][0] == MOUSE_WIN

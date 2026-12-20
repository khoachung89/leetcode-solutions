from typing import List


class Solution:
    def checkMove(self, board: List[List[str]], rMove: int, cMove: int, color: str) -> bool:
        n = 8
        for dr in (-1, 0, 1):
            for dc in (-1, 0, 1):
                if dr == 0 and dc == 0:
                    continue
                r, c = rMove + dr, cMove + dc
                steps = 1
                # walk over opposite-colored cells
                while 0 <= r < n and 0 <= c < n and board[r][c] not in (".", color):
                    r += dr
                    c += dc
                    steps += 1
                # need at least one opposite cell, closed by our own color
                if steps >= 2 and 0 <= r < n and 0 <= c < n and board[r][c] == color:
                    return True
        return False

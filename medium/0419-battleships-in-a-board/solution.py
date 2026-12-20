from typing import List


class Solution:
    def countBattleships(self, board: List[List[str]]) -> int:
        count = 0
        for r, row in enumerate(board):
            for c, cell in enumerate(row):
                # Count only the top-left cell of each ship.
                if cell == "X" and (r == 0 or board[r - 1][c] != "X") \
                        and (c == 0 or row[c - 1] != "X"):
                    count += 1
        return count

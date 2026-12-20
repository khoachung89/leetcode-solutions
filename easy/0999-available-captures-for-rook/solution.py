from typing import List


class Solution:
    def numRookCaptures(self, board: List[List[str]]) -> int:
        n = len(board)
        rr, rc = next((r, c) for r in range(n) for c in range(n) if board[r][c] == "R")
        captures = 0
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            r, c = rr + dr, rc + dc
            # Slide until the edge or the first piece; only a pawn there counts.
            while 0 <= r < n and 0 <= c < n:
                if board[r][c] != ".":
                    captures += board[r][c] == "p"
                    break
                r, c = r + dr, c + dc
        return captures

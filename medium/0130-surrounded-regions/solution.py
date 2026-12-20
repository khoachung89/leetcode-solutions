from typing import List


class Solution:
    def solve(self, board: List[List[str]]) -> None:
        m, n = len(board), len(board[0])
        # 1. Every 'O' on the border, and every 'O' connected to it, can escape: mark it '#'.
        stack = [(r, c) for r in range(m) for c in (0, n - 1)]
        stack += [(r, c) for c in range(n) for r in (0, m - 1)]
        while stack:
            r, c = stack.pop()
            if 0 <= r < m and 0 <= c < n and board[r][c] == "O":
                board[r][c] = "#"
                stack += [(r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)]
        # 2. Remaining 'O's are enclosed: capture them. Restore the escaped ones.
        for r in range(m):
            for c in range(n):
                if board[r][c] == "O":
                    board[r][c] = "X"
                elif board[r][c] == "#":
                    board[r][c] = "O"

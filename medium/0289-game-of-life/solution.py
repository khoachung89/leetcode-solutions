from typing import List


class Solution:
    def gameOfLife(self, board: List[List[int]]) -> None:
        """
        Do not return anything, modify board in-place instead.
        """
        # Bit 0 = current state, bit 1 = next state. Reading `cell & 1` always gives
        # the old state, so the first pass can write next states without a copy.
        m, n = len(board), len(board[0])
        for i in range(m):
            for j in range(n):
                live = 0
                for r in range(max(0, i - 1), min(m, i + 2)):
                    for c in range(max(0, j - 1), min(n, j + 2)):
                        if (r, c) != (i, j):
                            live += board[r][c] & 1
                if live == 3 or (live == 2 and board[i][j] & 1):
                    board[i][j] |= 2
        for i in range(m):
            for j in range(n):
                board[i][j] >>= 1

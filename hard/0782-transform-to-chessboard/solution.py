from typing import List


class Solution:
    def movesToChessboard(self, board: List[List[int]]) -> int:
        n = len(board)
        # Swaps never change which rows equal each other (or are complements), so a
        # solvable board has every cell equal to board[0][0] ^ board[i][0] ^ board[0][j].
        for i in range(n):
            for j in range(n):
                if board[0][0] ^ board[i][0] ^ board[0][j] ^ board[i][j]:
                    return -1
        row_ones = sum(board[0])
        col_ones = sum(board[i][0] for i in range(n))
        if not n // 2 <= row_ones <= (n + 1) // 2:
            return -1
        if not n // 2 <= col_ones <= (n + 1) // 2:
            return -1
        # Count positions that differ from the pattern 1010...; each swap fixes two.
        col_miss = sum(1 for j in range(n) if board[0][j] == j % 2)
        row_miss = sum(1 for i in range(n) if board[i][0] == i % 2)
        if n % 2:
            # Only one of the two patterns is reachable: the one with an even mismatch.
            if col_miss % 2:
                col_miss = n - col_miss
            if row_miss % 2:
                row_miss = n - row_miss
        else:
            col_miss = min(col_miss, n - col_miss)
            row_miss = min(row_miss, n - row_miss)
        return (col_miss + row_miss) // 2

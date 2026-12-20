from typing import List


class Solution:
    def validTicTacToe(self, board: List[str]) -> bool:
        x = sum(row.count("X") for row in board)
        o = sum(row.count("O") for row in board)

        def wins(p: str) -> bool:
            lines = [row for row in board]
            lines += ["".join(board[r][c] for r in range(3)) for c in range(3)]
            lines.append(board[0][0] + board[1][1] + board[2][2])
            lines.append(board[0][2] + board[1][1] + board[2][0])
            return p * 3 in lines

        if o > x or x > o + 1:
            return False  # X moves first, players alternate
        if wins("X") and x != o + 1:
            return False  # after X's winning move X is one ahead
        if wins("O") and x != o:
            return False  # after O's winning move the counts are equal
        return True

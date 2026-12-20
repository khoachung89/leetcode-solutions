from collections import deque
from typing import List


class Solution:
    def snakesAndLadders(self, board: List[List[int]]) -> int:
        n = len(board)
        target = n * n

        def cell(sq):  # square number (1-based) -> board value
            r, c = divmod(sq - 1, n)
            row = n - 1 - r  # rows are counted from the bottom
            col = c if r % 2 == 0 else n - 1 - c  # every other row runs right to left
            return board[row][col]

        moves = [-1] * (target + 1)
        moves[1] = 0
        queue = deque([1])
        while queue:
            sq = queue.popleft()
            if sq == target:
                return moves[sq]
            for nxt in range(sq + 1, min(sq + 6, target) + 1):
                dest = cell(nxt)
                dest_sq = dest if dest != -1 else nxt  # one snake or ladder, never chained
                if moves[dest_sq] == -1:
                    moves[dest_sq] = moves[sq] + 1
                    queue.append(dest_sq)
        return -1

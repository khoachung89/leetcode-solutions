from collections import deque
from typing import List


class Solution:
    def updateBoard(self, board: List[List[str]], click: List[int]) -> List[List[str]]:
        r, c = click
        if board[r][c] == "M":
            board[r][c] = "X"  # stepped on a mine
            return board
        m, n = len(board), len(board[0])
        dirs = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]
        board[r][c] = "B"  # mark as revealed so it is never queued twice
        queue = deque([(r, c)])
        while queue:
            i, j = queue.popleft()
            nbrs = [(i + di, j + dj) for di, dj in dirs if 0 <= i + di < m and 0 <= j + dj < n]
            mines = sum(1 for x, y in nbrs if board[x][y] == "M")
            if mines:
                board[i][j] = str(mines)  # a number stops the spread
                continue
            for x, y in nbrs:  # blank square: reveal every hidden neighbour
                if board[x][y] == "E":
                    board[x][y] = "B"
                    queue.append((x, y))
        return board

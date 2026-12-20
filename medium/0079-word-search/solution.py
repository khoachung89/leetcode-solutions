from collections import Counter
from typing import List


class Solution:
    def exist(self, board: List[List[str]], word: str) -> bool:
        rows, cols = len(board), len(board[0])
        # quick reject: the board must hold enough of every letter
        have = Counter(c for row in board for c in row)
        need = Counter(word)
        if any(have[c] < cnt for c, cnt in need.items()):
            return False
        # start from the rarer end so the search branches less
        if have[word[0]] > have[word[-1]]:
            word = word[::-1]

        def dfs(r: int, c: int, i: int) -> bool:
            if i == len(word):
                return True
            if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[i]:
                return False
            board[r][c] = "#"  # mark as used on the current path
            found = dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1) or dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1)
            board[r][c] = word[i]  # restore
            return found

        return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))

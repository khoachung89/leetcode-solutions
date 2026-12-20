from typing import List


class Solution:
    def placeWordInCrossword(self, board: List[List[str]], word: str) -> bool:
        rows, cols = len(board), len(board[0])
        lines = [list(r) for r in board]
        lines += [[board[r][c] for r in range(rows)] for c in range(cols)]
        rev = word[::-1]

        def fits(seg: List[str], w: str) -> bool:
            return all(cell == " " or cell == ch for cell, ch in zip(seg, w))

        for line in lines:
            # split each row / column into maximal runs between '#' cells
            for seg in "".join(line).split("#"):
                if len(seg) == len(word) and (fits(list(seg), word) or fits(list(seg), rev)):
                    return True
        return False

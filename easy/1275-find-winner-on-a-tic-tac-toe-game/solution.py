from typing import List


class Solution:
    def tictactoe(self, moves: List[List[int]]) -> str:
        # Player A adds +1 to each line it touches, player B adds -1.
        # A line whose total reaches +3 or -3 is three in a row.
        rows = [0] * 3
        cols = [0] * 3
        diag = anti = 0
        for k, (r, c) in enumerate(moves):
            d = 1 if k % 2 == 0 else -1
            rows[r] += d
            cols[c] += d
            if r == c:
                diag += d
            if r + c == 2:
                anti += d
            if 3 in (abs(rows[r]), abs(cols[c]), abs(diag), abs(anti)):
                return "A" if d == 1 else "B"
        return "Draw" if len(moves) == 9 else "Pending"

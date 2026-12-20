class Solution:
    def alphabetBoardPath(self, target: str) -> str:
        moves = []
        r = c = 0
        for ch in target:
            nr, nc = divmod(ord(ch) - ord("a"), 5)
            # Up and left first, down and right after: this never steps off the short last row,
            # whether we are heading to 'z' (left, then down) or leaving it (up, then right).
            if nr < r:
                moves.append("U" * (r - nr))
            if nc < c:
                moves.append("L" * (c - nc))
            if nr > r:
                moves.append("D" * (nr - r))
            if nc > c:
                moves.append("R" * (nc - c))
            moves.append("!")
            r, c = nr, nc
        return "".join(moves)

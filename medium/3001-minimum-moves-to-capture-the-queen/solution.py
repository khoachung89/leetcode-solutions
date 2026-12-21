class Solution:
    def minMovesToCaptureTheQueen(self, a: int, b: int, c: int, d: int, e: int, f: int) -> int:
        def between(lo: int, mid: int, hi: int) -> bool:
            # mid lies strictly between lo and hi
            return min(lo, hi) < mid < max(lo, hi)

        # Rook along the row or the column, unless the bishop stands in the way
        if a == e and not (c == a and between(b, d, f)):
            return 1
        if b == f and not (d == b and between(a, c, e)):
            return 1
        # Bishop along a diagonal, unless the rook stands in the way
        if c - d == e - f and not (a - b == e - f and between(c, a, e)):
            return 1
        if c + d == e + f and not (a + b == e + f and between(c, a, e)):
            return 1
        # The rook can always do it in two moves
        return 2

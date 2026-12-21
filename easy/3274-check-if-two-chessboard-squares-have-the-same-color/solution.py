class Solution:
    def checkTwoChessboards(self, coordinate1: str, coordinate2: str) -> bool:
        # a square's color is the parity of (column + row)
        def parity(c: str) -> int:
            return (ord(c[0]) - ord("a") + ord(c[1]) - ord("1")) % 2

        return parity(coordinate1) == parity(coordinate2)

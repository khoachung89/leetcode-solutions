class Solution:
    def totalNQueens(self, n: int) -> int:
        full = (1 << n) - 1  # n ones: every column of a row

        def count(cols: int, diag: int, anti: int) -> int:
            # cols/diag/anti are bitmasks of columns attacked in the current row.
            if cols == full:
                return 1
            total = 0
            free = full & ~(cols | diag | anti)
            while free:
                bit = free & -free  # lowest free column
                free ^= bit
                total += count(cols | bit, ((diag | bit) << 1) & full, (anti | bit) >> 1)
            return total

        return count(0, 0, 0)

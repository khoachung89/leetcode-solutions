from typing import List


class Solution:
    def maxNumberOfFamilies(self, n: int, reservedSeats: List[List[int]]) -> int:
        # Only seats 2..9 matter; keep them per row as bits 2..9 of a mask.
        rows = {}
        for r, c in reservedSeats:
            bit = (1 << c) if 2 <= c <= 9 else 0
            rows[r] = rows.get(r, 0) | bit
        left = 0b1111 << 2     # seats 2-5
        middle = 0b1111 << 4   # seats 4-7
        right = 0b1111 << 6    # seats 6-9
        total = 2 * (n - len(rows))  # untouched rows hold two families
        for mask in rows.values():
            if mask & left == 0 and mask & right == 0:
                total += 2
            elif mask & left == 0 or mask & middle == 0 or mask & right == 0:
                total += 1
        return total

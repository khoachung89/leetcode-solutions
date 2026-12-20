class Solution:
    def countCollisions(self, directions: str) -> int:
        lo, hi = 0, len(directions) - 1
        while lo <= hi and directions[lo] == "L":
            lo += 1  # cars escaping to the left never hit anything
        while hi >= lo and directions[hi] == "R":
            hi -= 1  # cars escaping to the right never hit anything
        # Every other moving car eventually stops, scoring 1 point each.
        return sum(1 for i in range(lo, hi + 1) if directions[i] != "S")

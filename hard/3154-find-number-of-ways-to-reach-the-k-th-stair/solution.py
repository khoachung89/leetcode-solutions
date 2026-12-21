from math import comb


class Solution:
    def waysToReachStair(self, k: int) -> int:
        # After j up-jumps Alice stands at 2^j minus the number of down-steps d.
        # The d down-steps fill d of the j + 1 gaps around the up-jumps, at most one per gap.
        total = 0
        for j in range(32):
            d = (1 << j) - k
            if 0 <= d <= j + 1:
                total += comb(j + 1, d)
        return total

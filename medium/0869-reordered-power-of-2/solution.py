class Solution:
    def reorderedPowerOf2(self, n: int) -> bool:
        # Two numbers are digit rearrangements of each other exactly when their sorted digits match.
        target = sorted(str(n))
        # n <= 10^9 has at most 10 digits, and 2^30 is the last power of two with that many.
        return any(sorted(str(1 << e)) == target for e in range(31))

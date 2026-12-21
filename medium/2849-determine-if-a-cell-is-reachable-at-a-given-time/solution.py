class Solution:
    def isReachableAtTime(self, sx: int, sy: int, fx: int, fy: int, t: int) -> bool:
        # With diagonal moves the shortest walk takes the Chebyshev distance.
        d = max(abs(fx - sx), abs(fy - sy))
        if d == 0:
            # we must move every second; after exactly 1 second we cannot be back
            return t != 1
        return t >= d

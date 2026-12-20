class Solution:
    def minFlips(self, s: str) -> int:
        # Moving the front to the back is a rotation, so every reachable string is a
        # window of length n in s + s. Slide that window and count mismatches against
        # the pattern "0101..." (aligned to absolute positions in s + s).
        n = len(s)
        t = s + s
        best = n
        mismatch = 0
        for i, ch in enumerate(t):
            if int(ch) != i % 2:
                mismatch += 1
            if i >= n:  # drop the character that left the window
                if int(t[i - n]) != (i - n) % 2:
                    mismatch -= 1
            if i >= n - 1:
                # The window matches one of the two alternating strings; the other
                # one disagrees exactly where this one agrees.
                best = min(best, mismatch, n - mismatch)
        return best

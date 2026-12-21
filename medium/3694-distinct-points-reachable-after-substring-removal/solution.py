class Solution:
    def distinctPoints(self, s: str, k: int) -> int:
        step = {"U": (0, 1), "D": (0, -1), "L": (-1, 0), "R": (1, 0)}
        # The end point is (total move) - (move of the removed window),
        # so count the distinct moves of all windows of length k.
        dx = dy = 0
        for ch in s[:k]:
            ax, ay = step[ch]
            dx += ax
            dy += ay
        seen = {(dx, dy)}
        for i in range(k, len(s)):
            ax, ay = step[s[i]]
            bx, by = step[s[i - k]]
            dx += ax - bx
            dy += ay - by
            seen.add((dx, dy))
        return len(seen)

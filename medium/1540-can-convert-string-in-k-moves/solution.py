class Solution:
    def canConvertString(self, s: str, t: str, k: int) -> bool:
        if len(s) != len(t):
            return False
        used = [0] * 26  # how many positions already need each shift amount
        for a, b in zip(s, t):
            shift = (ord(b) - ord(a)) % 26
            if shift == 0:
                continue
            # The m-th position with this shift needs move number shift + 26 * (m - 1).
            if shift + 26 * used[shift] > k:
                return False
            used[shift] += 1
        return True

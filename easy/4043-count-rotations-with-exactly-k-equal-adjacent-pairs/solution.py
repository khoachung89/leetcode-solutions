class Solution:
    def countRotations(self, s: str, k: int) -> int:
        n = len(s)
        # equal neighbours around the circle; a rotation starting at r cuts only the pair (r-1, r)
        same = [s[i] == s[(i + 1) % n] for i in range(n)]
        total = sum(same)
        return sum(1 for r in range(n) if total - same[r - 1] == k)

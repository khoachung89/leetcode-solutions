class Solution:
    def nearestPalindromic(self, n: str) -> str:
        length = len(n)
        num = int(n)
        # Palindromes with one digit fewer (99...9) or one digit more (100...001).
        candidates = {10 ** (length - 1) - 1, 10**length + 1}
        # Mirror the left half, after changing it by -1, 0 or +1.
        half = int(n[: (length + 1) // 2])
        for h in (half - 1, half, half + 1):
            left = str(h)
            right = left[::-1] if length % 2 == 0 else left[:-1][::-1]
            pal = left + right
            if len(pal) == length:  # other lengths are covered by the two candidates above
                candidates.add(int(pal))
        candidates.discard(num)  # the answer may not be n itself
        # Closest first; on a tie the smaller one.
        best = min(candidates, key=lambda p: (abs(p - num), p))
        return str(best)

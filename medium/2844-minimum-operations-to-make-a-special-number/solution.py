class Solution:
    def minimumOperations(self, num: str) -> int:
        n = len(num)
        # Fallback: delete everything (n) or keep a single '0' (n - 1).
        best = n - 1 if "0" in num else n
        for a, b in ("00", "25", "50", "75"):
            j = num.rfind(b)
            if j <= 0:
                continue
            i = num.rfind(a, 0, j)
            if i >= 0:
                # keep num[:i+1] and num[j]; delete the rest
                best = min(best, n - i - 2)
        return best

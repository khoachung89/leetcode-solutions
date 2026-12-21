class Solution:
    def minRotations(self, n: int, s: str) -> int:
        def dist(a: int, b: int) -> int:
            d = abs(a - b)
            return min(d, 10 - d)

        digits = [int(c) for c in s]
        total = 0
        prev = 0
        for d in digits:
            total += dist(prev, d)
            prev = d

        # Reversing s[k..] only changes the step into the suffix:
        # prev -> s[k] becomes prev -> s[n-1]; steps inside the suffix are symmetric.
        best_change = 0
        last = digits[-1]
        prev = 0
        for k in range(n):
            best_change = min(best_change, dist(prev, last) - dist(prev, digits[k]))
            prev = digits[k]
        return total + best_change

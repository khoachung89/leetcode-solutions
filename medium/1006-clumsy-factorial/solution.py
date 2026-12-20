class Solution:
    def clumsy(self, n: int) -> int:
        # The operators repeat * / + -, so the expression splits into groups of four
        # numbers k, k-1, k-2, k-3 read as  (k * (k-1) / (k-2)) + (k-3).
        # The first group is added, every later product-quotient is subtracted.
        def head(k: int) -> int:
            v = k
            if k >= 2:
                v *= k - 1
            if k >= 3:
                v //= k - 2  # all values positive, so floor division truncates correctly
            return v

        result = head(n) + (n - 3 if n >= 4 else 0)
        k = n - 4
        while k >= 1:
            result -= head(k)
            if k >= 4:
                result += k - 3
            k -= 4
        return result
